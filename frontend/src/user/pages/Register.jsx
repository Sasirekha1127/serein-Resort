import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, Camera } from 'lucide-react';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

// Compress a File to a base64 JPEG string ≤ maxKB (default 120 KB)
function compressImage(file, maxKB = 120, maxDim = 400) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);

        // Reduce quality until under maxKB
        let quality = 0.85;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while (dataUrl.length > maxKB * 1024 * 1.37 && quality > 0.2) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        resolve(dataUrl);
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function Register() {
  const { register, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState(null);   // compressed base64
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
    }
  };

  // ── Photo selection ────────────────────────────────────────────────────────
  const handlePhotoSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file.', 'error');
      return;
    }
    try {
      const compressed = await compressImage(file);
      setAvatar(compressed);
    } catch {
      showToast('Could not process the image. Please try another.', 'error');
    }
  };

  // ── Validation ─────────────────────────────────────────────────────────────
  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!form.email) next.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.password) next.password = 'Password is required.';
    else if (form.password.length < 6) next.password = 'Password must be at least 6 characters.';
    if (form.confirm !== form.password) next.confirm = 'Passwords do not match.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      // 1. Register the user — sends name, email, password AND avatar to MongoDB
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        avatar: avatar || '',   // base64 string saved directly in DB
      });

      // 2. Auto-login; this also fetches the fresh profile (with avatar) from DB
      await login({ email: form.email, password: form.password });

      showToast('Welcome to Serein! Your account has been created.', 'success');
      navigate('/');
    } catch (err) {
      showToast(err.response?.data?.message || err.message || 'Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden grid grid-cols-1 lg:grid-cols-2 bg-ivory-50">
      {/* ── Left image panel ─────────────────────────────────────────────── */}
      <div className="hidden lg:block relative h-full">
        <img
          src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80"
          alt="Serein Resort suite"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-950/40" />
        <div className="absolute bottom-12 left-12 right-12 text-ivory-50">
          <p className="text-xs tracking-[0.25em] uppercase text-gold-400 font-semibold mb-3">Join Serein</p>
          <h2 className="font-display text-3xl leading-snug">
            Create an account to manage your stays with ease.
          </h2>
        </div>
      </div>

      {/* ── Right form panel ─────────────────────────────────────────────── */}
      <div className="flex items-center justify-center px-6 py-12 lg:py-6 h-full lg:overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md my-auto"
        >
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2 font-display text-xl text-ink-950 mb-6 lg:mb-5">
            <span className="h-8 w-8 rounded-full bg-ink-900 text-gold-400 flex items-center justify-center text-sm">S</span>
            Serein
          </Link>
          <h1 className="font-display text-3xl text-ink-950">Create your account</h1>
          <p className="text-sm text-ink-800 mt-2 mb-6 lg:mb-5">
            Join Serein to book rooms and track your stays.
          </p>

          {/* ── Profile photo uploader ─────────────────────────────────────── */}
          <div className="flex flex-col items-center mb-6">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoSelect}
              className="hidden"
              id="avatar-upload"
            />
            <label htmlFor="avatar-upload" className="cursor-pointer group relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="h-24 w-24 rounded-full border-2 border-dashed border-ivory-300 group-hover:border-gold-500 overflow-hidden bg-ivory-200 flex items-center justify-center transition-colors relative"
              >
                <AnimatePresence mode="wait">
                  {avatar ? (
                    <motion.img
                      key="photo"
                      src={avatar}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  ) : (
                    <motion.div
                      key="placeholder"
                      className="flex flex-col items-center justify-center gap-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <User size={28} className="text-ink-700/30" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Camera overlay badge */}
                <div className="absolute inset-0 bg-ink-950/0 group-hover:bg-ink-950/30 transition-colors flex items-center justify-center">
                  <Camera
                    size={20}
                    className="text-ivory-50 opacity-0 group-hover:opacity-100 transition-opacity drop-shadow"
                  />
                </div>
              </motion.div>

              {/* Label below circle */}
              <p className="text-center text-xs text-ink-700 mt-2 group-hover:text-gold-600 transition-colors">
                {avatar ? 'Change photo' : 'Upload photo'}
              </p>
            </label>

            {/* Remove photo link */}
            <AnimatePresence>
              {avatar && (
                <motion.button
                  type="button"
                  onClick={() => setAvatar(null)}
                  className="text-xs text-clay-600 hover:underline mt-1"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                >
                  Remove
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* ── Form fields ───────────────────────────────────────────────── */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4 lg:space-y-3">
            <Input label="Full Name" name="name" icon={User} placeholder="Ananya Rao" value={form.name} onChange={handleChange} error={errors.name} />
            <Input label="Email Address" name="email" icon={Mail} placeholder="you@example.com" value={form.email} onChange={handleChange} error={errors.email} type="email" />
            <Input label="Password" name="password" icon={Lock} placeholder="••••••••" value={form.password} onChange={handleChange} error={errors.password} type="password" />
            <Input label="Confirm Password" name="confirm" icon={Lock} placeholder="••••••••" value={form.confirm} onChange={handleChange} error={errors.confirm} type="password" />

            <Button type="submit" fullWidth size="lg" icon={ArrowRight} className="mt-2" disabled={loading}>
              {loading ? 'Creating Account…' : 'Create Account'}
            </Button>
          </form>

          <p className="text-sm text-ink-800 text-center mt-6 lg:mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-ink-950 font-semibold hover:text-gold-600">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
