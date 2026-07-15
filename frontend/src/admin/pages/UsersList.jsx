import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Search, Users } from 'lucide-react';
import adminUserService from '../../services/adminUserService';
import { formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

export default function UsersList() {
  const { showToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  // ── Fetch all users ────────────────────────────────────────────────────────
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await adminUserService.getAll();
      setUsers(data);
    } catch (error) {
      const message =
        error?.response?.data?.message || 'Failed to load users. Please refresh.';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // ── Client-side search filter (name or email) ──────────────────────────────
  const filtered = users.filter((u) => {
    const q = query.toLowerCase();
    return (
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q)
    );
  });

  // ── Role badge styles ──────────────────────────────────────────────────────
  const roleBadge = (role) =>
    role === 'admin'
      ? 'bg-gold-500/12 text-gold-700 border-gold-500/30'
      : 'bg-ink-800/8 text-ink-700 border-ink-800/15';

  return (
    <div>
      {/* ── Search bar ──────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <div className="relative max-w-sm w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-700/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guests…"
            className="w-full rounded-full border border-ink-900/12 bg-ivory-50 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-gold-500"
          />
        </div>
        {!loading && (
          <span className="text-xs text-ink-700">
            {filtered.length} user{filtered.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* ── Loading skeleton ─────────────────────────────────────────────── */}
      {loading ? (
        <div className="rounded-3xl border border-ink-900/8 bg-ivory-50 shadow-card p-8 text-center text-sm text-ink-700">
          Loading users…
        </div>

      ) : filtered.length === 0 ? (
        /* ── Empty state ─────────────────────────────────────────────────── */
        <div className="rounded-3xl border border-ink-900/8 bg-ivory-50 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-ink-700 border-b border-ink-900/8">
                  <th className="px-6 py-4 font-medium">Guest</th>
                  <th className="px-6 py-4 font-medium">Joined</th>
                  <th className="px-6 py-4 font-medium">Role</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan="5" className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-ink-900/10 rounded-xl p-8 max-w-md mx-auto">
                      <p className="text-ink-950 font-display text-lg mb-2">No users found</p>
                      <p className="text-ink-700 text-sm">
                        {query ? 'No users match your search.' : 'No registered users yet.'}
                      </p>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      ) : (
        /* ── Users table ─────────────────────────────────────────────────── */
        <div className="rounded-3xl border border-ink-900/8 bg-ivory-50 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-ink-700 border-b border-ink-900/8">
                  <th className="px-6 py-4 font-medium">Guest</th>
                  <th className="px-6 py-4 font-medium">Joined</th>
                  <th className="px-6 py-4 font-medium">Role</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user, i) => (
                  <motion.tr
                    key={user._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.04 }}
                    className="border-b border-ink-900/6 last:border-0 hover:bg-ivory-100/60"
                  >
                    {/* Name + Email */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {/* Avatar initials */}
                        <div className="h-9 w-9 rounded-full bg-gold-500/15 flex items-center justify-center shrink-0">
                          <span className="text-xs font-semibold text-gold-700">
                            {user.name?.charAt(0).toUpperCase() ?? '?'}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-ink-950">{user.name}</p>
                          <p className="text-xs text-ink-700">{user.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Joined date */}
                    <td className="px-6 py-4 text-ink-700">
                      {formatDate(user.createdAt)}
                    </td>

                    {/* Role badge */}
                    <td className="px-6 py-4">
                      <span
                        className={`text-[11px] font-semibold uppercase px-2.5 py-1 rounded-full border ${roleBadge(user.role)}`}
                      >
                        {user.role}
                      </span>
                    </td>

                    {/* Status — always Active (no backend field) */}
                    <td className="px-6 py-4">
                      <span className="text-[11px] font-semibold uppercase px-2.5 py-1 rounded-full border bg-ink-800/8 text-ink-700 border-ink-800/15">
                        Active
                      </span>
                    </td>

                    {/* Actions placeholder */}
                    <td className="px-6 py-4 text-right">
                      <span className="text-xs text-ink-700">—</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
