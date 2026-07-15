import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Lock, Save, Edit2, Camera, Shield, Bell, Building2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input';
import Button from '../../components/Button';

export default function Settings() {
  const { admin, updateAdminProfile } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: admin?.name || '',
    email: admin?.email || '',
    phone: admin?.phone || '+91 98765 43210',
    avatar: admin?.avatar || '',
    password: '',
  });

  const [resort, setResort] = useState({ name: 'Serein Resort & Spa', email: 'stay@sereinresort.com', phone: '+91 98765 43210' });
  const [notify, setNotify] = useState({ newBookings: true, cancellations: true, newUsers: false });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((err) => ({ ...err, [e.target.name]: '' }));
  };

  const handleResortChange = (field, value) => {
    setResort((r) => ({ ...r, [field]: value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: '' }));
  };

  const handleImageClick = () => {
    if (isEditing) {
      fileInputRef.current?.click();
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm((f) => ({ ...f, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateProfile = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'This field is required.';
    if (!form.email.trim()) next.email = 'This field is required.';
    if (!form.phone.trim()) next.phone = 'This field is required.';
    setErrors((prev) => ({ ...prev, ...next, name: next.name, email: next.email, phone: next.phone }));
    return !next.name && !next.email && !next.phone;
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!validateProfile()) return;
    updateAdminProfile({
      name: form.name,
      email: form.email,
      phone: form.phone,
      avatar: form.avatar,
    });
    setIsEditing(false);
    showToast('Admin profile updated successfully.', 'success');
  };

  const handleCancelEdit = () => {
    setForm({
      name: admin?.name || '',
      email: admin?.email || '',
      phone: admin?.phone || '+91 98765 43210',
      avatar: admin?.avatar || '',
      password: '',
    });
    setErrors({});
    setIsEditing(false);
  };

  const validateResort = () => {
    const next = {};
    if (!resort.name.trim()) next.resortName = 'This field is required.';
    if (!resort.email.trim()) next.resortEmail = 'This field is required.';
    if (!resort.phone.trim()) next.resortPhone = 'This field is required.';
    setErrors((prev) => ({ ...prev, resortName: next.resortName, resortEmail: next.resortEmail, resortPhone: next.resortPhone }));
    return !next.resortName && !next.resortEmail && !next.resortPhone;
  };

  const handleSaveResort = (e) => {
    e.preventDefault();
    if (!validateResort()) return;
    showToast('Resort settings saved successfully.', 'success');
  };

  const toggleNotify = (key) => setNotify((n) => ({ ...n, [key]: !n[key] }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
      {/* Left Column: Admin Profile / Edit */}
      <div className="lg:col-span-1 space-y-6 sm:space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-ivory-50 rounded-3xl p-6 sm:p-8 shadow-card border border-ink-900/8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/10 rounded-bl-full -z-0" />

          <div className="flex flex-col items-center text-center relative z-10 mb-6">
            <div
              className={`relative mb-4 flex items-center justify-center ${isEditing ? 'cursor-pointer group' : ''}`}
              onClick={handleImageClick}
            >
              {(isEditing ? form.avatar : admin?.avatar) ? (
                <img
                  src={isEditing ? form.avatar : admin.avatar}
                  alt={admin?.name}
                  className={`h-32 w-32 rounded-full object-cover border-4 border-white shadow-soft transition-all ${isEditing ? 'group-hover:brightness-75' : ''}`}
                />
              ) : (
                <div className={`h-32 w-32 rounded-full border-4 border-white shadow-soft bg-ink-900 flex items-center justify-center transition-all ${isEditing ? 'group-hover:brightness-75' : ''}`}>
                  <span className="text-3xl font-display text-gold-400">
                    {admin?.name?.charAt(0).toUpperCase() ?? 'A'}
                  </span>
                </div>
              )}
              {isEditing && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-ink-950/60 p-2 rounded-full text-white">
                    <Camera size={24} />
                  </div>
                </div>
              )}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                className="hidden"
              />
            </div>

            {!isEditing && (
              <>
                <h1 className="font-display text-2xl text-ink-950 mb-1">{admin?.name}</h1>
                <p className="text-sm font-medium tracking-wide text-gold-600 mb-6 uppercase">{admin?.role || 'Administrator'}</p>
                <Button onClick={() => setIsEditing(true)} variant="outline" icon={Edit2} className="w-full border-gold-400 text-gold-600 hover:bg-gold-500 hover:text-white hover:border-gold-500" size="sm">
                  Edit Profile
                </Button>
              </>
            )}
          </div>

          <AnimatePresence mode="wait">
            {isEditing ? (
              <motion.form
                key="edit-form"
                onSubmit={handleSaveProfile}
                noValidate
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4 relative z-10"
              >
                <Input label="Full Name" name="name" icon={User} value={form.name} onChange={handleChange} error={errors.name} />
                <Input label="Email Address" name="email" type="email" icon={Mail} value={form.email} onChange={handleChange} error={errors.email} />
                <Input label="Phone Number" name="phone" icon={Phone} value={form.phone} onChange={handleChange} error={errors.phone} />

                <div className="relative pointer-events-none opacity-70">
                  <Input label="Role" name="role" icon={Shield} value={admin?.role || 'Administrator'} readOnly />
                </div>

                <Input label="New Password (optional)" name="password" type="password" icon={Lock} placeholder="••••••••" value={form.password} onChange={handleChange} />

                <div className="flex flex-col gap-3 pt-4 border-t border-ink-900/10">
                  <Button type="submit" icon={Save} className="w-full">Save Changes</Button>
                  <Button type="button" variant="outline" onClick={handleCancelEdit} className="w-full">Cancel</Button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="info-display"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 relative z-10 pt-4 border-t border-ink-900/10"
              >
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-gold-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-ink-800">{admin?.email || form.email}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-gold-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-ink-800">{admin?.phone || form.phone}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Right Column: System Settings */}
      <div className="lg:col-span-2 space-y-6 sm:space-y-8">
        <motion.form
          onSubmit={handleSaveResort}
          noValidate
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-3xl border border-ink-900/8 bg-ivory-50 p-6 sm:p-8 shadow-card space-y-5"
        >
          <div className="flex items-center gap-2 text-ink-950 font-display text-lg">
            <Building2 size={18} className="text-gold-600" /> Resort Information
          </div>
          <Input label="Resort Name" value={resort.name} onChange={(e) => handleResortChange('name', e.target.value)} error={errors.resortName} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Contact Email" value={resort.email} onChange={(e) => handleResortChange('email', e.target.value)} error={errors.resortEmail} />
            <Input label="Contact Phone" value={resort.phone} onChange={(e) => handleResortChange('phone', e.target.value)} error={errors.resortPhone} />
          </div>
          <Button type="submit" icon={Save} size="sm">Save Configuration</Button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-3xl border border-ink-900/8 bg-ivory-50 p-6 sm:p-8 shadow-card space-y-4"
        >
          <div className="flex items-center gap-2 text-ink-950 font-display text-lg mb-2">
            <Bell size={18} className="text-gold-600" /> Notification Preferences
          </div>
          {[
            { key: 'newBookings', label: 'Email me for every new booking' },
            { key: 'cancellations', label: 'Email me when a guest cancels' },
            { key: 'newUsers', label: 'Email me when a new guest registers' },
          ].map((opt) => (
            <label key={opt.key} className="flex items-center justify-between py-2 cursor-pointer">
              <span className="text-sm font-medium text-ink-800">{opt.label}</span>
              <button
                type="button"
                onClick={() => toggleNotify(opt.key)}
                className={`h-6 w-11 rounded-full relative transition-colors ${notify[opt.key] ? 'bg-ink-900' : 'bg-ink-900/15'}`}
              >
                <motion.span
                  layout
                  className="absolute top-1 h-4 w-4 rounded-full bg-ivory-50"
                  animate={{ left: notify[opt.key] ? 22 : 4 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </label>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
