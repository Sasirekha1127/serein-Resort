import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ShieldCheck, Sparkles, Eye, EyeOff } from 'lucide-react';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function AdminLogin() {
  const { adminLogin } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  // Always start completely empty — never read from storage
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.email) next.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.password) next.password = 'Password is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) {
      setErrors((err) => ({ ...err, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await adminLogin({ email: form.email, password: form.password });
      showToast('Welcome back, Admin.', 'success');
      navigate('/admin/dashboard');
    } catch (error) {
      const message =
        error?.response?.data?.message || 'Login failed. Please try again.';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex">

      {/* ─── LEFT PANEL — form ──────────────────────────────────────────────── */}
      <div className="relative flex flex-col justify-center w-full lg:w-[440px] px-10 py-8 bg-ivory-200 shrink-0 z-10">

        {/* subtle background texture */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(212,175,55,0.04)_0%,_transparent_60%)] pointer-events-none" />

        {/* brand */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="h-8 w-8 rounded-lg bg-gold-500 text-ink-950 flex items-center justify-center shadow-lg">
              <ShieldCheck size={16} />
            </span>
            <span className="font-display text-gold-400 tracking-widest text-[10px] uppercase">
              Serein Resort
            </span>
          </div>
        </motion.div>

        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          <h1 className="font-display text-2xl text-ink-950 leading-tight mb-1">
            Admin Portal
          </h1>
        </motion.div>

        {/* divider */}
        <div className="my-6 h-px bg-ivory-300" />

        {/*
          autoComplete="off" on <form> + autoComplete="new-password" on inputs
          is the most reliable cross-browser way to suppress browser autofill.
        */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          autoComplete="off"
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
        >
          {/* email */}
          <div>
            <label className="block text-[11px] font-semibold tracking-wide uppercase text-ink-700 mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500"
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="Enter your email address"
                autoComplete="new-password"
                className={`w-full rounded-xl border bg-ivory-50 pl-10 pr-4 py-2.5 text-ink-950 placeholder:text-ink-700/50 outline-none focus:border-gold-500/70 focus:bg-ivory-200 transition-colors text-sm shadow-sm ${errors.email ? 'border-clay-500' : 'border-ivory-300'
                  }`}
              />
            </div>
            {errors.email && <p className="mt-1.5 text-xs text-clay-600">{errors.email}</p>}
          </div>

          {/* password */}
          <div>
            <label className="block text-[11px] font-semibold tracking-wide uppercase text-ink-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500"
              />
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="Enter your password"
                autoComplete="new-password"
                className={`w-full rounded-xl border bg-ivory-50 pl-10 pr-10 py-2.5 text-ink-950 placeholder:text-ink-700/50 outline-none focus:border-gold-500/70 focus:bg-ivory-200 transition-colors text-sm shadow-sm ${errors.password ? 'border-clay-500' : 'border-ivory-300'
                  }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-500 hover:text-gold-600 transition-colors focus:outline-none"
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
            {errors.password && <p className="mt-1.5 text-xs text-clay-600">{errors.password}</p>}
          </div>

          {/* submit */}
          <Button
            type="submit"
            variant="gold"
            fullWidth
            className="mt-4"
            disabled={loading}
          >
            {loading ? 'Signing in…' : 'Sign In to Dashboard'}
          </Button>
        </motion.form>

        {/* footer link */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-[11px] text-ink-700 mt-6"
        >
          Not an admin?{' '}
          <Link to="/login" className="text-gold-600 hover:text-gold-500 underline underline-offset-2 transition-colors">
            Guest sign in
          </Link>
        </motion.p>
      </div>

      {/* ─── RIGHT PANEL — image ────────────────────────────────────────────── */}
      <motion.div
        className="hidden lg:flex flex-1 relative overflow-hidden"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* full-bleed photo */}
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1800&q=80"
          alt="Serein Resort"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* light overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-ivory-200/95 via-ivory-200/30 to-transparent" />

        {/* floating quote card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="absolute bottom-12 left-10 right-10 max-w-sm"
        >
        </motion.div>
      </motion.div>

    </div>
  );
}
