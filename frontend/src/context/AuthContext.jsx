import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import adminAuthService from '../services/adminAuthService';

/**
 * AuthContext
 * ─────────────────────────────────────────────────────────────────────────────
 * Avatar policy: the avatar field always mirrors the raw value from MongoDB.
 * We never generate a URL (no pravatar.cc).
 * If avatar is empty the UI renders a placeholder icon instead.
 * ─────────────────────────────────────────────────────────────────────────────
 */
const AuthContext = createContext(null);

const GUEST_STORAGE_KEY = 'serein_guest_session';
const ADMIN_DATA_KEY = 'admin';
const ADMIN_TOKEN_KEY = 'admin_token';

// ── Build a clean, consistent user object from a backend user shape ──────────
const buildUser = (data, token) => ({
  id: data._id,
  name: data.name,
  email: data.email,
  role: data.role,
  token,
  avatar: data.avatar || '',   // empty string = no avatar (never generate a URL)
  phone: data.phone || '',
  address: data.address || '',
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // ── Rehydrate session from localStorage on mount ─────────────────────────
  useEffect(() => {
    const storedGuest = localStorage.getItem(GUEST_STORAGE_KEY);
    const storedAdmin = localStorage.getItem(ADMIN_DATA_KEY);
    if (storedGuest) setUser(JSON.parse(storedGuest));
    if (storedAdmin) setAdmin(JSON.parse(storedAdmin));
    setLoading(false);
  }, []);

  // ── Persist user to localStorage ─────────────────────────────────────────
  const persistUser = (u) => {
    try {
      localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(u));
    } catch (err) {
      console.error('localStorage write failed:', err);
    }
  };

  // ── register ──────────────────────────────────────────────────────────────
  // Sends name, email, password AND avatar (base64) to the backend so the
  // avatar is saved to MongoDB immediately on account creation.
  const register = async ({ name, email, password, avatar = '' }) => {
    try {
      const { data } = await api.post('/auth/register', {
        name,
        email,
        password,
        avatar,   // send base64 image (or empty string) to be stored in DB
      });
      return data;
    } catch (error) {
      throw error;
    }
  };

  // ── login ─────────────────────────────────────────────────────────────────
  // 1. POST /api/auth/login  → get token + user snapshot
  // 2. GET  /api/auth/profile → fetch the latest user data from DB
  //    (guarantees the avatar saved at registration time is always shown)
  const login = async ({ email, password }) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      const token = data.token;

      // Fetch the latest profile from DB to guarantee data freshness
      let freshUser = data.user;
      try {
        const profileRes = await api.get('/auth/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        freshUser = profileRes.data.user;
      } catch {
        // Non-fatal — fall back to login response data
      }

      const loggedUser = buildUser(freshUser, token);
      setUser(loggedUser);
      persistUser(loggedUser);
      return loggedUser;
    } catch (error) {
      throw error;
    }
  };

  // ── logout ────────────────────────────────────────────────────────────────
  const logout = () => {
    setUser(null);
    localStorage.removeItem(GUEST_STORAGE_KEY);
  };

  // ── adminLogin ────────────────────────────────────────────────────────────
  const adminLogin = async ({ email, password }) => {
    try {
      const { data } = await adminAuthService.adminLogin({ email, password });

      const adminData = {
        id: data.admin._id,
        name: data.admin.name,
        email: data.admin.email,
        role: data.admin.role,
        avatar: data.admin.avatar || '',  // never generate a URL
      };

      localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
      localStorage.setItem(ADMIN_DATA_KEY, JSON.stringify(adminData));
      setAdmin(adminData);
      return adminData;
    } catch (error) {
      throw error;
    }
  };

  // ── adminLogout ───────────────────────────────────────────────────────────
  const adminLogout = () => {
    setAdmin(null);
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_DATA_KEY);
  };

  /**
   * updateProfile
   * ─────────────────────────────────────────────────────────────────────────
   * 1. Optimistically updates local state + localStorage immediately.
   * 2. Sends the update (including avatar base64) to PUT /api/auth/profile.
   * 3. On success, merges the server-confirmed data back (keeps token intact).
   */
  const updateProfile = async (updates) => {
    // 1. Optimistic local update
    setUser((prev) => {
      const next = { ...prev, ...updates };
      persistUser(next);
      return next;
    });

    // 2. Persist to MongoDB
    try {
      const token = user?.token;
      if (!token) return;

      const { data } = await api.put(
        '/auth/profile',
        {
          name: updates.name,
          email: updates.email,
          phone: updates.phone,
          address: updates.address,
          avatar: updates.avatar,   // send base64 — saved directly in DB
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // 3. Merge server-confirmed data back (avatar is what DB actually stored)
      setUser((prev) => {
        const confirmed = buildUser(data.user, prev.token);
        persistUser(confirmed);
        return confirmed;
      });
    } catch (err) {
      // Non-fatal — the optimistic update keeps the UI consistent
      console.error('Profile sync to server failed:', err);
    }
  };

  // ── updateAdminProfile (local only — admin avatar editing) ────────────────
  const updateAdminProfile = (updates) => {
    setAdmin((prev) => {
      const next = { ...prev, ...updates };
      localStorage.setItem(ADMIN_DATA_KEY, JSON.stringify(next));
      return next;
    });
  };

  const value = {
    user,
    admin,
    loading,
    isAuthenticated: !!user,
    isAdminAuthenticated: !!admin,
    login,
    register,
    logout,
    adminLogin,
    adminLogout,
    updateProfile,
    updateAdminProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
