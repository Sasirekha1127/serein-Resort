import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import UserLayout from '../user/layouts/UserLayout';
import AdminLayout from '../admin/layouts/AdminLayout';
import PageTransition from '../components/PageTransition';
import ProtectedRoute from './ProtectedRoute';
import AdminProtectedRoute from './AdminProtectedRoute';

import { userPublicRoutes, userProtectedRoutes } from '../user/routes/userRoutes';
import { adminProtectedRoutes } from '../admin/routes/adminRoutes';
import AdminLogin from '../admin/pages/AdminLogin';
import NotFound from '../user/pages/NotFound';

/**
 * Central router. Wraps every routed page in <PageTransition /> and
 * <AnimatePresence mode="wait"> so navigating between routes animates
 * smoothly instead of hard-cutting.
 */
export default function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* User-facing site */}
        <Route element={<UserLayout />}>
          {userPublicRoutes.map(({ path, element }) => (
            <Route key={path} path={path} element={<PageTransition>{element}</PageTransition>} />
          ))}
          <Route element={<ProtectedRoute />}>
            {userProtectedRoutes.map(({ path, element }) => (
              <Route key={path} path={path} element={<PageTransition>{element}</PageTransition>} />
            ))}
          </Route>
        </Route>

        {/* Admin auth (no sidebar layout) */}
        <Route path="/admin/login" element={<PageTransition><AdminLogin /></PageTransition>} />

        {/* Admin dashboard */}
        <Route element={<AdminProtectedRoute />}>
          <Route element={<AdminLayout />}>
            {adminProtectedRoutes.map(({ path, element }) => (
              <Route key={path} path={path} element={<PageTransition>{element}</PageTransition>} />
            ))}
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}
