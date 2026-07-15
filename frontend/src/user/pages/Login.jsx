import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  // Always start completely empty — never read from storage
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.email) next.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.password) next.password = 'Password is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await login({ email: form.email, password: form.password });
      showToast('Welcome back!', 'success');
      navigate(location.state?.from || '/');
    } catch (err) {
      showToast(err.response?.data?.message || err.message || 'Login failed', 'error');
    }
  };

  const PasswordToggle = (
    <button
      type="button"
      onClick={() => setShowPassword((v) => !v)}
      className="text-ink-700 hover:text-gold-600 transition-colors focus:outline-none"
      aria-label={showPassword ? 'Hide password' : 'Show password'}
    >
      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
    </button>
  );

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden grid grid-cols-1 lg:grid-cols-2 bg-ivory-50">
      <div className="flex items-center justify-center px-6 py-12 lg:py-8 order-2 lg:order-1 h-full lg:overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md my-auto"
        >
          <Link to="/" className="flex items-center gap-2 font-display text-xl text-ink-950 mb-8 lg:mb-6">
            <span className="h-8 w-8 rounded-full bg-ink-900 text-gold-400 flex items-center justify-center text-sm">S</span>
            Serein
          </Link>
          <h1 className="font-display text-3xl text-ink-950">Welcome back</h1>
          <p className="text-sm text-ink-800 mt-2 mb-8 lg:mb-6">
            Sign in to view your bookings and manage your profile.
          </p>

          {/*
            autoComplete="off" on the <form> combined with autoComplete="new-password"
            on each input is the most reliable cross-browser way to suppress autofill.
          */}
          <form onSubmit={handleSubmit} noValidate autoComplete="off" className="space-y-4 lg:space-y-3">
            <Input
              label="Email Address"
              name="email"
              type="email"
              icon={Mail}
              placeholder="Enter your email address"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
              autoComplete="new-password"
            />
            <Input
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              icon={Lock}
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
              autoComplete="new-password"
              rightElement={PasswordToggle}
            />

            <div className="flex justify-end">
              <a href="#" className="text-xs text-ink-700 hover:text-gold-600">Forgot password?</a>
            </div>

            <Button type="submit" fullWidth size="lg" icon={ArrowRight} className="mt-2">
              Sign In
            </Button>
          </form>

          <p className="text-sm text-ink-800 text-center mt-8 lg:mt-6">
            New to Serein?{' '}
            <Link to="/register" className="text-ink-950 font-semibold hover:text-gold-600">Create an account</Link>
          </p>

          <p className="text-xs text-ink-700 text-center mt-6 lg:mt-4">
            Looking for admin access?{' '}
            <Link to="/admin/login" className="underline hover:text-gold-600">Admin sign in</Link>
          </p>
        </motion.div>
      </div>

      <div className="hidden lg:block relative order-1 lg:order-2 h-full">
        <img
          src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80"
          alt="Serein Resort suite"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-950/40" />
        <div className="absolute bottom-12 left-12 right-12 text-ivory-50">
          <p className="text-xs tracking-[0.25em] uppercase text-gold-400 font-semibold mb-3">Serein Resort &amp; Spa</p>
          <h2 className="font-display text-3xl leading-snug">
            "Arrive tired, leave rested."
          </h2>
        </div>
      </div>
    </div>
  );
}
