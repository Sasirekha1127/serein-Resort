import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Users, Search } from 'lucide-react';

/**
 * SearchBar — used on the Home hero (floating glass card) and atop the
 * Rooms listing page. Purely client-side filtering (no API calls).
 */
export default function SearchBar({ onSearch, className = '' }) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [errors, setErrors] = useState({});

  const today = new Date().toISOString().split('T')[0];

  // Calculate minimum checkout date (day after checkin, or today if no checkin)
  const minCheckOutDelay = checkIn ? new Date(new Date(checkIn).getTime() + 86400000) : new Date();
  const minCheckOut = minCheckOutDelay.toISOString().split('T')[0];

  const validate = () => {
    const next = {};
    if (checkIn && checkIn < today) next.checkIn = 'Invalid date.';
    if (checkOut) {
      if (!checkIn) next.checkIn = 'Required if check-out given.';
      else if (checkOut <= checkIn) next.checkOut = 'Must be after check-in.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSearch?.({ checkIn, checkOut, guests });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`glass rounded-3xl lg:rounded-full shadow-soft p-2 sm:p-2 flex flex-col lg:flex-row items-center border border-ivory-100/20 ${className}`}
    >
      <div className="flex flex-1 w-full lg:w-auto flex-col sm:flex-row items-center divide-y sm:divide-y-0 sm:divide-x divide-ink-900/10">
        <div className="flex flex-col gap-0.5 px-4 lg:px-6 py-2.5 w-full">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-ink-950/70 flex items-center gap-1.5">
            <CalendarDays size={12} /> Check-in
          </label>
          <input
            type="date"
            value={checkIn}
            min={today}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (errors.checkIn) setErrors(err => ({ ...err, checkIn: '' }));
              if (checkOut && new Date(checkOut) <= new Date(e.target.value)) {
                setCheckOut('');
              }
            }}
            className={`bg-transparent outline-none text-ink-950 text-sm font-medium w-full ${errors.checkIn ? 'border-b border-clay-500' : ''}`}
          />
          {errors.checkIn && <span className="text-[9px] text-clay-600 block mt-0.5">{errors.checkIn}</span>}
        </div>
        <div className="flex flex-col gap-0.5 px-4 lg:px-6 py-2.5 w-full">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-ink-950/70 flex items-center gap-1.5">
            <CalendarDays size={12} /> Check-out
          </label>
          <input
            type="date"
            value={checkOut}
            min={minCheckOut}
            onChange={(e) => {
              setCheckOut(e.target.value);
              if (errors.checkOut) setErrors(err => ({ ...err, checkOut: '' }));
            }}
            className={`bg-transparent outline-none text-ink-950 text-sm font-medium w-full ${errors.checkOut ? 'border-b border-clay-500' : ''}`}
          />
          {errors.checkOut && <span className="text-[9px] text-clay-600 block mt-0.5">{errors.checkOut}</span>}
        </div>
        <div className="flex flex-col gap-0.5 px-4 lg:px-6 py-2.5 w-full">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-ink-950/70 flex items-center gap-1.5">
            <Users size={12} /> Guests
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="bg-transparent outline-none text-ink-950 text-sm font-medium w-full cursor-pointer"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n} className="text-black">{n} Guest{n > 1 ? 's' : ''}</option>
            ))}
          </select>
        </div>
      </div>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="flex items-center justify-center gap-2 rounded-2xl lg:rounded-full bg-ink-900 text-white font-medium text-sm px-6 py-3 hover:bg-ink-800 transition-colors w-full lg:w-auto mx-2 lg:mx-0 lg:mr-1 mb-2 lg:mb-0 lg:ml-2 shadow-sm"
      >
        <Search size={15} /> Search
      </motion.button>
    </motion.form>
  );
}
