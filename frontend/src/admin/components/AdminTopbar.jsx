import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Bell, Settings, LogOut, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const NOTIFICATIONS = [
  { id: 1, text: 'New booking #1024 confirmed', time: '10m ago', unread: true },
  { id: 2, text: 'Room 305 requires housekeeping', time: '2h ago', unread: true },
  { id: 3, text: 'Payment of $450 received', time: '5h ago', unread: false },
];

export default function AdminTopbar({ onMenuClick, title }) {
  const { admin, adminLogout } = useAuth();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 bg-ivory-50/90 backdrop-blur border-b border-ink-900/8 px-5 sm:px-8 py-4">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden text-ink-900">
          <Menu size={22} />
        </button>
        <h1 className="font-display text-xl sm:text-2xl text-ink-950">{title}</h1>
      </div>

      <div className="flex items-center gap-1 sm:gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
            className="relative h-9 w-9 rounded-full border border-ink-900/10 flex items-center justify-center text-ink-800 hover:bg-ink-900/5 transition-colors"
          >
            <Bell size={17} />
            <span className="absolute top-1.5 right-2 h-1.5 w-1.5 rounded-full bg-clay-500" />
          </button>

          <AnimatePresence>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-72 sm:w-80 bg-ivory-200 border border-ivory-300 rounded-2xl shadow-card z-50 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-ivory-300 flex items-center justify-between bg-white text-ink-950">
                    <h3 className="font-semibold text-sm">Notifications</h3>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gold-600 bg-gold-400/10 px-2 py-0.5 rounded-full">2 New</span>
                  </div>
                  <div className="max-h-80 overflow-y-auto bg-white">
                    {NOTIFICATIONS.map((n) => (
                      <div key={n.id} className={`px-4 py-3 border-b border-ivory-300/50 last:border-0 hover:bg-ivory-50/50 transition-colors cursor-pointer ${n.unread ? 'bg-ivory-50/30' : ''}`}>
                        <div className="flex justify-between items-start mb-1">
                          <p className={`text-sm ${n.unread ? 'font-medium text-ink-950' : 'text-ink-700'}`}>{n.text}</p>
                          {n.unread && <span className="h-2 w-2 rounded-full bg-clay-500 shrink-0 mt-1.5" />}
                        </div>
                        <p className="text-xs text-ink-600">{n.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-2 border-t border-ivory-300 text-center bg-ivory-50 hover:bg-ivory-100 transition-colors cursor-pointer text-xs font-semibold text-gold-600 uppercase tracking-widest leading-loose">
                    View All
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative">
          <div
            onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
            className="flex items-center gap-2 cursor-pointer hover:bg-ink-900/5 p-1.5 rounded-full sm:pr-3 transition-colors"
          >
            {admin?.avatar ? (
              <img src={admin.avatar} alt={admin?.name} className="h-9 w-9 rounded-full object-cover" />
            ) : (
              <div className="h-9 w-9 rounded-full bg-ink-900 flex items-center justify-center shrink-0">
                <span className="text-sm font-semibold text-gold-400">
                  {admin?.name?.charAt(0).toUpperCase() ?? 'A'}
                </span>
              </div>
            )}
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-ink-950 leading-tight">{admin?.name}</p>
              <p className="text-xs text-ink-700 leading-tight">{admin?.role}</p>
            </div>
          </div>

          <AnimatePresence>
            {profileOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-56 bg-ivory-200 border border-ivory-300 rounded-2xl shadow-card z-50 overflow-hidden py-1"
                >
                  <div className="px-4 py-3 border-b border-ivory-300 sm:hidden">
                    <p className="text-sm font-medium text-ink-950">{admin?.name}</p>
                    <p className="text-xs text-ink-700">{admin?.email}</p>
                  </div>

                  <Link
                    to="/admin/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-ink-700 hover:text-ink-950 hover:bg-ivory-50/80 transition-colors"
                  >
                    <User size={16} /> View Profile
                  </Link>
                  <Link
                    to="/admin/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-ink-700 hover:text-ink-950 hover:bg-ivory-50/80 transition-colors"
                  >
                    <Settings size={16} /> Settings
                  </Link>

                  <div className="h-px bg-ivory-300 my-1" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-clay-600 hover:bg-clay-500/10 transition-colors"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
