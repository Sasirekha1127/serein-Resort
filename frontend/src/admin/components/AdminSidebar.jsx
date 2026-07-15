import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, BedDouble, PlusCircle, CalendarCheck2,
  Users, Settings, LogOut, X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const LINKS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/rooms', label: 'Manage Rooms', icon: BedDouble },
  { to: '/admin/rooms/add', label: 'Add Room', icon: PlusCircle },
  { to: '/admin/bookings', label: 'All Bookings', icon: CalendarCheck2 },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar({ open, onClose }) {
  const { adminLogout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  const content = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2 font-display text-xl text-ink-950">
          <span className="h-8 w-8 rounded-full bg-gold-500 text-ink-950 flex items-center justify-center text-sm">S</span>
          Serein Admin
        </div>
        <button onClick={onClose} className="lg:hidden text-ink-950">
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${isActive
                ? 'bg-gold-500 text-ink-950 shadow-sm'
                : 'text-ink-700 hover:bg-ink-900/5 hover:text-ink-950'
              }`
            }
          >
            <link.icon size={18} /> {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 pb-6 pt-4 border-t border-ivory-300">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-clay-500 hover:bg-clay-500/10 transition-colors"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-72 shrink-0 bg-ivory-200 border-r border-ivory-300 h-screen sticky top-0">
        {content}
      </aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-ink-950/60 z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 left-0 h-screen w-72 bg-ivory-200 border-r border-ivory-300 z-50 lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
