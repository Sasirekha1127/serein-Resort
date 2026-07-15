import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, MapPin, Save, Edit2, History, Camera, ShieldCheck, MailOpen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBooking } from '../../context/BookingContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import BookingCard from '../../components/BookingCard';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { bookings, cancelBooking } = useBooking();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState('details'); // 'details' or 'bookings'
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '+91 98765 43210',
    address: user?.address || 'Chennai, Tamil Nadu, India',
    avatar: user?.avatar || '',  // raw DB value — empty string means no avatar
  });
  const [errors, setErrors] = useState({});

  const stats = [
    { label: 'Total Bookings', value: bookings.length },
    { label: 'Confirmed', value: bookings.filter((b) => b.status === 'Confirmed').length },
    { label: 'Member Since', value: user?.joined || '—' },
  ];

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((err) => ({ ...err, [e.target.name]: '' }));
    }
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
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_SIZE = 300;
          let { width, height } = img;

          if (width > height && width > MAX_SIZE) {
            height *= MAX_SIZE / width;
            width = MAX_SIZE;
          } else if (height > MAX_SIZE) {
            width *= MAX_SIZE / height;
            height = MAX_SIZE;
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Compress as JPEG to ensure small storage footprint
          const compressedData = canvas.toDataURL('image/jpeg', 0.8);
          setForm((f) => ({ ...f, avatar: compressedData }));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.phone.trim()) next.phone = 'Please enter a valid phone number.';
    if (!form.address.trim()) next.address = 'This field is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!validate()) return;
    updateProfile({
      name: form.name,
      email: form.email,
      phone: form.phone,
      address: form.address,
      avatar: form.avatar
    });
    setIsEditing(false);
    showToast('Profile updated successfully.', 'success');
  };

  const handleCancelEdit = () => {
    setForm({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '+91 98765 43210',
      address: user?.address || 'Chennai, Tamil Nadu, India',
      avatar: user?.avatar || '',  // revert to DB value
    });
    setErrors({});
    setIsEditing(false);
  };

  const handleCancelBooking = (id) => {
    cancelBooking(id);
    showToast('Booking cancelled successfully', 'info');
  };

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-5 sm:px-8">

      {/* Premium Profile Header Section (Non-card, beautiful integrated layout) */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative pb-8 mb-12 border-b border-ivory-300/80"
      >
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-8">
          {/* User Basic Info */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
            <div
              className={`relative shrink-0 ${isEditing ? 'cursor-pointer group' : ''}`}
              onClick={handleImageClick}
            >
              {/* Show image if avatar exists, otherwise show an icon placeholder */}
              {(isEditing ? form.avatar : user?.avatar) ? (
                <img
                  src={isEditing ? form.avatar : user.avatar}
                  alt={user?.name}
                  className={`h-28 w-28 rounded-full object-cover border-2 border-gold-400 shadow-soft transition-all duration-300 ${isEditing ? 'hover:brightness-75 group-hover:brightness-75' : ''}`}
                />
              ) : (
                <div className={`h-28 w-28 rounded-full border-2 border-gold-400 shadow-soft bg-ivory-200 flex items-center justify-center transition-all duration-300 ${isEditing ? 'hover:brightness-75 group-hover:brightness-75' : ''}`}>
                  <User size={48} className="text-ink-700/40" />
                </div>
              )}
              {isEditing && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-ink-950/60 p-2 rounded-full text-white">
                    <Camera size={20} />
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

            <div className="flex flex-col justify-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-600 mb-1">
                Resort Member
              </span>
              <h1 className="font-display text-3xl sm:text-4xl text-ink-950 mb-1.5">{user?.name}</h1>
              <p className="text-sm font-medium text-ink-700 flex items-center gap-1.5 justify-center sm:justify-start">
                <Mail size={14} className="text-gold-500" />
                {user?.email}
              </p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="flex items-center gap-6 sm:gap-12 bg-ivory-100/50 backdrop-blur-sm border border-ivory-300/40 rounded-2xl px-6 py-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="text-center px-2 border-r border-ivory-300/60 last:border-r-0 sm:pr-8 last:pr-2"
              >
                <p className="font-display text-xl sm:text-2xl text-ink-950 leading-none mb-1">{s.value}</p>
                <p className="text-[10px] sm:text-xs text-ink-700 uppercase tracking-wider font-semibold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-ivory-300 mb-10 gap-8">
        <button
          onClick={() => { setActiveTab('details'); setIsEditing(false); }}
          className={`pb-4 text-sm font-semibold tracking-wider uppercase transition-all cursor-pointer relative ${activeTab === 'details' ? 'text-gold-600 font-bold' : 'text-ink-700 hover:text-ink-950'
            }`}
        >
          Profile Information
          {activeTab === 'details' && (
            <motion.div
              layoutId="activeTabUnderline"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500"
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            />
          )}
        </button>

        <button
          onClick={() => { setActiveTab('bookings'); setIsEditing(false); }}
          className={`pb-4 text-sm font-semibold tracking-wider uppercase transition-all cursor-pointer relative ${activeTab === 'bookings' ? 'text-gold-600 font-bold' : 'text-ink-700 hover:text-ink-950'
            }`}
        >
          My Booking History
          {activeTab === 'bookings' && (
            <motion.div
              layoutId="activeTabUnderline"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500"
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            />
          )}
        </button>
      </div>

      {/* Tab Panels */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          {activeTab === 'details' ? (
            <motion.div
              key="details-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Introduction Details */}
              <div className="lg:col-span-4 space-y-4 pr-0 lg:pr-8">
                <h3 className="font-display text-xl text-ink-950">Personal Guest Details</h3>
                <p className="text-sm text-ink-700 leading-relaxed">
                  Keep your guest details updated to ensure a smooth check-in experience and tailored services during your stays at Serein Resort.
                </p>
                <div className="pt-4 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-ink-800">
                    <ShieldCheck size={18} className="text-gold-600 shrink-0" />
                    <span>Your account is verified and secured.</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-ink-800">
                    <MailOpen size={18} className="text-gold-600 shrink-0" />
                    <span>Invoices and itineraries sent automatically.</span>
                  </div>
                </div>
              </div>

              {/* Form / Details Panel */}
              <div className="lg:col-span-8 bg-white border border-ivory-300/60 rounded-3xl p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {isEditing ? (
                    <motion.form
                      key="edit-form-tab"
                      onSubmit={handleSave}
                      noValidate
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      <h4 className="font-display text-lg text-ink-900 border-b border-ivory-300/60 pb-3 mb-6">
                        Edit Member Profile
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <Input label="Full Name" name="name" icon={User} value={form.name} onChange={handleChange} error={errors.name} />
                        <Input label="Email Address" name="email" type="email" icon={Mail} value={form.email} onChange={handleChange} error={errors.email} />
                        <Input label="Phone Number" name="phone" icon={Phone} value={form.phone} onChange={handleChange} error={errors.phone} />
                        <Input label="Contact Address" name="address" icon={MapPin} value={form.address} onChange={handleChange} error={errors.address} />
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-3 pt-6 border-t border-ivory-300/60">
                        <Button type="submit" icon={Save} className="w-full sm:w-auto px-6">
                          Save Changes
                        </Button>
                        <Button type="button" variant="outline" onClick={handleCancelEdit} className="w-full sm:w-auto px-6 border-ivory-300 text-ink-700 hover:bg-ivory-200">
                          Cancel
                        </Button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="info-display-tab"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center justify-between border-b border-ivory-300/60 pb-3 mb-6">
                        <h4 className="font-display text-lg text-ink-900">
                          Account Profile
                        </h4>
                        <Button onClick={() => setIsEditing(true)} variant="outline" icon={Edit2} size="sm" className="border-gold-400 text-gold-600 hover:bg-gold-500 hover:text-white hover:border-gold-500 px-4 py-1.5 focus:outline-none">
                          Edit Profile
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-ivory-100/50 border border-ivory-300/40">
                          <User size={20} className="text-gold-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[10px] uppercase tracking-wider font-semibold text-ink-700 mb-0.5">Name</p>
                            <span className="text-sm font-medium text-ink-950">{user?.name}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-ivory-100/50 border border-ivory-300/40">
                          <Mail size={20} className="text-gold-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[10px] uppercase tracking-wider font-semibold text-ink-700 mb-0.5">Email Address</p>
                            <span className="text-sm font-medium text-ink-950">{user?.email}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-ivory-100/50 border border-ivory-300/40">
                          <Phone size={20} className="text-gold-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[10px] uppercase tracking-wider font-semibold text-ink-700 mb-0.5">Phone Number</p>
                            <span className="text-sm font-medium text-ink-950">{user?.phone || form.phone}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-ivory-100/50 border border-ivory-300/40">
                          <MapPin size={20} className="text-gold-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[10px] uppercase tracking-wider font-semibold text-ink-700 mb-0.5">Contact Address</p>
                            <span className="text-sm font-medium text-ink-950">{user?.address || form.address}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="bookings-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ivory-300/60 pb-4 mb-6">
                <div>
                  <h3 className="font-display text-xl text-ink-950">Active & Past Stays</h3>
                  <p className="text-sm text-ink-700 mt-1">Review or manage details of your reservations at Serein Resort.</p>
                </div>
              </div>

              {bookings && bookings.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {bookings.map((booking, index) => (
                    <BookingCard key={booking._id || booking.id} booking={booking} index={index} onCancel={handleCancelBooking} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white rounded-3xl border border-ivory-300/60 border-dashed">
                  <p className="text-ink-700 mb-4 font-medium">You do not have any active or past reservations.</p>
                  <Button onClick={() => window.location.href = '/rooms'} variant="outline" size="sm" className="px-6">
                    Explore Our Accommodations
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
