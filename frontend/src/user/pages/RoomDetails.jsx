import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star, Users, BedDouble, Maximize, Eye, Check, CalendarDays, ArrowLeft,
  Wifi, Wind, Tv, Utensils, Car, Coffee, ShieldCheck
} from 'lucide-react';
import { roomService } from '../../services/roomService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency, nightsBetween } from '../../utils/formatters';
import Loader from '../../components/Loader';
import ErrorState from '../../components/ErrorState';
import Button from '../../components/Button';

/**
 * Helper to dynamically assign icons to different room amenities.
 */
const getAmenityIcon = (name) => {
  const norm = name.toLowerCase();
  if (norm.includes('wifi') || norm.includes('wi-fi') || norm.includes('internet')) {
    return Wifi;
  }
  if (norm.includes('ac') || norm.includes('air conditioning') || norm.includes('cooling')) {
    return Wind;
  }
  if (norm.includes('tv') || norm.includes('television') || norm.includes('screen')) {
    return Tv;
  }
  if (norm.includes('room service') || norm.includes('din') || norm.includes('dining')) {
    return Utensils;
  }
  if (norm.includes('park')) {
    return Car;
  }
  if (norm.includes('breakfast') || norm.includes('coffee') || norm.includes('tea')) {
    return Coffee;
  }
  return Check;
};

/**
 * Redesigned Room Details Page.
 * Implements a premium, card-free, luxury split layout:
 * - Left side (65-70% width): Unified featured image, About Room details, features grid, policy check-ins.
 * - Right side (30-35% width): Fixed, clean checkout panel with availability status, pricing, date selectors, amenity icons, and Booking action.
 */
export default function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ checkIn: '', checkOut: '', guests: 1 });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.checkIn) next.checkIn = 'Check-in date is required.';
    else if (form.checkIn < todayString) next.checkIn = 'Check-in date cannot be in the past.';

    if (!form.checkOut) next.checkOut = 'Check-out date is required.';
    else if (form.checkOut <= form.checkIn) next.checkOut = 'Check-out date must be after the check-in date.';

    if (!form.guests) next.guests = 'Number of guests is required.';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleFormChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  useEffect(() => {
    setLoading(true);
    roomService.getById(id).then((data) => {
      setRoom(data);
      if (data) {
        setForm((f) => ({ ...f, guests: Math.min(f.guests, data.capacity) }));
      }
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loader label="Loading Room Details" fullScreen />;
  if (!room) {
    return (
      <div className="pt-32">
        <ErrorState title="Room not found" message="This room may have been removed." onRetry={() => navigate('/rooms')} />
      </div>
    );
  }

  const todayString = new Date().toISOString().split('T')[0];
  const nights = nightsBetween(form.checkIn, form.checkOut);
  const total = nights * room.price;

  const handleBook = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!isAuthenticated) {
      showToast('Please sign in to continue your booking.', 'info');
      navigate('/login', { state: { from: `/rooms/${id}` } });
      return;
    }
    const query = new URLSearchParams({
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      guests: String(form.guests),
    }).toString();
    navigate(`/rooms/${id}/book?${query}`);
  };

  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Navigation Breadcrumb */}
        <Link to="/rooms" className="inline-flex items-center gap-2 text-sm text-ink-700 hover:text-ink-950 mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Rooms
        </Link>

        {/* Main Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column (65–70% width) */}
          <div className="lg:col-span-8 space-y-10">
            {/* Featured Image */}
            <div className="relative h-[320px] sm:h-[480px] w-full rounded-2xl overflow-hidden shadow-soft">
              <img src={room.image} alt={room.name} className="h-full w-full object-cover" />
            </div>

            {/* About This Room */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl text-ink-950 pb-2 border-b border-ivory-300/60">
                About This Room
              </h2>
              <p className="text-ink-700/80 leading-relaxed text-[15px]">{room.description}</p>
            </div>

            {/* Room Features */}
            <div className="space-y-4 pt-2">
              <h3 className="font-display text-lg text-ink-950 pb-2 border-b border-ivory-300/60">
                Room Features
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-ivory-50/60 border border-ivory-300/40 text-center">
                  <Users className="text-gold-600 mx-auto mb-2" size={20} />
                  <p className="text-[10px] uppercase font-bold text-ink-700 tracking-wider">Capacity</p>
                  <p className="text-xs font-semibold text-ink-950 mt-1">{room.capacity} Guests</p>
                </div>
                <div className="p-4 rounded-xl bg-ivory-50/60 border border-ivory-300/40 text-center">
                  <BedDouble className="text-gold-600 mx-auto mb-2" size={20} />
                  <p className="text-[10px] uppercase font-bold text-ink-700 tracking-wider">Bed Type</p>
                  <p className="text-xs font-semibold text-ink-950 mt-1">1 King Bed</p>
                </div>
                <div className="p-4 rounded-xl bg-ivory-50/60 border border-ivory-300/40 text-center">
                  <Maximize className="text-gold-600 mx-auto mb-2" size={20} />
                  <p className="text-[10px] uppercase font-bold text-ink-700 tracking-wider">Room Size</p>
                  <p className="text-xs font-semibold text-ink-950 mt-1">45 m² / 484 ft²</p>
                </div>
                <div className="p-4 rounded-xl bg-ivory-50/60 border border-ivory-300/40 text-center">
                  <Eye className="text-gold-600 mx-auto mb-2" size={20} />
                  <p className="text-[10px] uppercase font-bold text-ink-700 tracking-wider">View</p>
                  <p className="text-xs font-semibold text-ink-950 mt-1 truncate">{room.view || 'Resort View'}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (30–35% width): Booking Panel Card */}
          <form onSubmit={handleBook} noValidate className="lg:col-span-4 bg-white border border-ivory-300/60 rounded-2xl p-6 sm:p-8 space-y-6 shadow-soft lg:sticky lg:top-28">
            {/* Category & Badge */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 bg-gold-500/5 px-2.5 py-1 rounded-md">
                {room.type}
              </span>
              <span className="text-[10px] font-semibold uppercase px-2.5 py-1 rounded-full border bg-ink-800/10 text-ink-800 border-ink-800/20">
                Available
              </span>
            </div>

            {/* Room Name & Rating */}
            <div>
              <h1 className="font-display text-2xl sm:text-3xl text-ink-950 leading-tight">{room.name}</h1>
              <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-ink-950">
                <Star size={14} className="fill-gold-500 text-gold-500" /> {room.rating}
                <span className="text-ink-700 font-normal">(0 reviews)</span>
              </div>
            </div>

            {/* Flat Specs */}
            <div className="flex items-center justify-between text-xs py-3 border-y border-ivory-300/60 text-ink-700">
              <span>{room.capacity} Guests</span>
              <span>·</span>
              <span>1 King Bed</span>
              <span>·</span>
              <span>{room.view || 'Resort View'}</span>
            </div>

            {/* Price section */}
            <div>
              <div className="flex items-baseline gap-2">
                <p className="font-display text-3xl font-semibold text-ink-950">{formatCurrency(room.price)}</p>
                <span className="text-xs text-ink-700">/ night</span>
              </div>
            </div>

            {/* Date Pickers */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-ink-700">Check-in</label>
                  <input
                    type="date"
                    min={todayString}
                    value={form.checkIn}
                    onChange={(e) => handleFormChange('checkIn', e.target.value)}
                    className={`w-full mt-1.5 rounded-xl border bg-transparent px-3 py-2.5 text-xs outline-none focus:border-gold-500 text-ink-950 font-medium cursor-pointer ${errors.checkIn ? 'border-clay-500' : 'border-ivory-300'
                      }`}
                  />
                  {errors.checkIn && <p className="mt-1 text-[10px] text-clay-600">{errors.checkIn}</p>}
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-ink-700">Check-out</label>
                  <input
                    type="date"
                    min={form.checkIn || todayString}
                    value={form.checkOut}
                    onChange={(e) => handleFormChange('checkOut', e.target.value)}
                    className={`w-full mt-1.5 rounded-xl border bg-transparent px-3 py-2.5 text-xs outline-none focus:border-gold-500 text-ink-950 font-medium cursor-pointer ${errors.checkOut ? 'border-clay-500' : 'border-ivory-300'
                      }`}
                  />
                  {errors.checkOut && <p className="mt-1 text-[10px] text-clay-600">{errors.checkOut}</p>}
                </div>
              </div>

              {/* Guest Selector */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-ink-700">Guests</label>
                <div className="relative">
                  <select
                    value={form.guests}
                    onChange={(e) => handleFormChange('guests', Number(e.target.value))}
                    className={`w-full mt-1.5 rounded-xl border bg-transparent px-3 py-2.5 text-xs outline-none focus:border-gold-500 text-ink-950 appearance-none cursor-pointer h-[42px] font-medium ${errors.guests ? 'border-clay-500' : 'border-ivory-300'
                      }`}
                  >
                    {Array.from({ length: room.capacity }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-[56%] -translate-y-1/2 border-l border-t border-ink-700/60 w-1.5 h-1.5 rotate-[135deg]" />
                </div>
                {errors.guests && <p className="mt-1 text-[10px] text-clay-600">{errors.guests}</p>}
              </div>
            </div>

            {/* Dynamic Calculations subtotal */}
            <AnimatePresence>
              {nights > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden bg-ivory-50/50 p-4 rounded-xl border border-ivory-300/40 text-xs space-y-2"
                >
                  <div className="flex justify-between text-ink-700">
                    <span className="flex items-center gap-1"><CalendarDays size={13} /> {nights} stays</span>
                    <span>{formatCurrency(room.price)} × {nights}</span>
                  </div>
                  <div className="flex justify-between font-display text-sm font-semibold text-ink-950 border-t border-ivory-300/40 pt-2">
                    <span>Subtotal</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Amenities with icons list */}
            <div className="space-y-3 pt-2">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-ink-950">Room Amenities</h4>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {(room.amenities || ['Free WiFi', 'Air Conditioning', 'TV', 'Room Service']).map((a) => {
                  const IconComponent = getAmenityIcon(a);
                  return (
                    <div key={a} className="flex items-center gap-2 text-ink-800">
                      <IconComponent size={14} className="text-gold-600 shrink-0" />
                      <span>{a}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Submit button */}
            <div className="pt-2">
              <Button type="submit" fullWidth size="lg">
                Book Now
              </Button>
            </div>

            <div className="flex items-center justify-center gap-2 text-[10px] text-ink-700">
              <ShieldCheck size={14} className="text-gold-600" />
              <span>Secured Booking system</span>
            </div>
          </form>

        </div>

      </div>
    </div>
  );
}
