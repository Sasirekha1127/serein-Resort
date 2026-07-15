import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, LogOut, CalendarCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/about', label: 'About' },
];

/**
 * Pages whose top-section background is dark/image — use white text when NOT scrolled.
 * All other pages (Rooms, About) have a white background — use dark text at all times.
 */
const DARK_HERO_PAGES = ['/'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Whether the current page starts with a dark/image hero section
  const isDarkPage = DARK_HERO_PAGES.includes(pathname);

  // "light" mode = text should be dark, regardless of scroll
  // This is true on pages like /rooms and /about
  const useLightText = !isDarkPage || scrolled;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handler);
    // Re-evaluate immediately when pathname changes (route switch resets scroll context)
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, [pathname]);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  // ── Derived colour tokens ──────────────────────────────────────────────────
  // Logo
  const logoText = useLightText ? 'text-ink-950' : 'text-white';
  const logoBadge = useLightText ? 'bg-ink-900 text-gold-400' : 'bg-white text-ink-900';

  // Nav links
  const linkActive = useLightText ? 'text-ink-950' : 'text-white';
  const linkInactive = useLightText
    ? 'text-ink-800/70 hover:text-ink-950'
    : 'text-white/80 hover:text-white';

  // User pill
  const pillBorder = useLightText ? 'border-ink-900/12 hover:bg-ink-900/5' : 'border-white/20 hover:bg-white/10';
  const pillAvatar = useLightText ? 'bg-ink-900 text-gold-400' : 'bg-white/20 text-white';
  const pillName = useLightText ? 'text-ink-950' : 'text-white';

  // Auth buttons
  const signInLink = useLightText ? 'text-ink-800 hover:text-ink-950' : 'text-white/80 hover:text-white';
  const registerBtn = useLightText ? 'bg-ink-900 text-white hover:bg-ink-800' : 'bg-white text-ink-900 hover:bg-ivory-100';

  // Mobile menu icon
  const menuIcon = useLightText ? 'text-ink-950' : 'text-white';

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'py-3 glass shadow-card' : 'py-5 bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className={`flex items-center gap-2 font-display text-xl tracking-wide transition-colors ${logoText}`}>
          <span className={`h-8 w-8 rounded-full flex items-center justify-center text-sm transition-colors ${logoBadge}`}>S</span>
          Serein Resort
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative text-sm font-medium transition-colors ${isActive ? linkActive : linkInactive
                }`
              }
            >
              {({ isActive }) => (
                <span className="relative pb-1">
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-gold-500 rounded-full"
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop auth / profile */}
        <div className="hidden md:flex items-center gap-3 relative">
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className={`flex items-center gap-2 rounded-full pl-1.5 pr-4 py-1.5 border transition-colors ${pillBorder}`}
              >
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="h-7 w-7 rounded-full object-cover" />
                ) : (
                  <span className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-semibold ${pillAvatar}`}>
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                )}
                <span className={`text-sm font-medium transition-colors ${pillName}`}>
                  {user.name.split(' ')[0]}
                </span>
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-52 rounded-2xl bg-ivory-200 border border-ivory-300 shadow-soft p-2"
                  >
                    <Link onClick={() => setMenuOpen(false)} to="/profile" className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-ink-800 hover:bg-ink-900/5">
                      <User size={16} /> Profile
                    </Link>
                    <Link onClick={() => setMenuOpen(false)} to="/my-bookings" className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-ink-800 hover:bg-ink-900/5">
                      <CalendarCheck size={16} /> My Bookings
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-clay-600 hover:bg-clay-500/5">
                      <LogOut size={16} /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link to="/login" className={`text-sm font-medium px-4 py-2 transition-colors ${signInLink}`}>
                Sign In
              </Link>
              <Link to="/register" className={`text-sm font-medium px-5 py-2.5 rounded-full transition-colors ${registerBtn}`}>
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className={`md:hidden transition-colors ${menuIcon}`} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu — always uses dark text since it has a white/glass bg */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden glass mt-3 bg-white/95"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className="px-2 py-3 text-sm font-medium text-ink-800 border-b border-ink-900/5"
                >
                  {link.label}
                </NavLink>
              ))}
              {isAuthenticated ? (
                <>
                  <Link to="/profile" onClick={() => setOpen(false)} className="px-2 py-3 text-sm font-medium text-ink-800 border-b border-ink-900/5">Profile</Link>
                  <Link to="/my-bookings" onClick={() => setOpen(false)} className="px-2 py-3 text-sm font-medium text-ink-800 border-b border-ink-900/5">My Bookings</Link>
                  <button onClick={handleLogout} className="text-left px-2 py-3 text-sm font-medium text-clay-600">Logout</button>
                </>
              ) : (
                <div className="flex gap-3 pt-3">
                  <Link to="/login" onClick={() => setOpen(false)} className="flex-1 text-center text-sm font-medium border border-ink-900/15 py-2.5 rounded-full text-ink-950">Sign In</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="flex-1 text-center text-sm font-medium bg-ink-900 text-white py-2.5 rounded-full">Register</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
