import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/** Guards admin-only routes. Redirects to /admin/login if not signed in as admin. */
export default function AdminProtectedRoute() {
  const { isAdminAuthenticated, loading } = useAuth();
  if (loading) return null;
  return isAdminAuthenticated ? <Outlet /> : <Navigate to="/admin/login" replace />;
}
