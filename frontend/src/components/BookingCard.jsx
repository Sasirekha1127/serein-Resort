import { motion } from 'framer-motion';
import { CalendarDays, Users } from 'lucide-react';
import { formatDate, nightsBetween, STATUS_STYLES } from '../utils/formatters';
import Button from './Button';

export default function BookingCard({ booking, onCancel, index = 0 }) {
  // Support both populated (roomId.name) and flat (roomName) shapes
  const roomName = booking.roomId?.name || booking.roomName || '—';
  const roomImage = booking.roomId?.image || booking.image;

  // Support both backend date fields and legacy flat fields
  const checkIn = booking.checkInDate || booking.checkIn;
  const checkOut = booking.checkOutDate || booking.checkOut;
  const nights = nightsBetween(checkIn, checkOut);

  const bookingId = booking._id || booking.id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="flex flex-col sm:flex-row gap-5 rounded-3xl border border-ivory-300 bg-ivory-200 p-4 sm:p-5 shadow-card hover:shadow-soft hover:-translate-y-0.5 transition-all duration-300"
    >
      <img
        src={roomImage}
        alt={roomName}
        className="h-40 sm:h-auto sm:w-44 w-full rounded-2xl object-cover shrink-0"
      />
      <div className="flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg text-ink-950">{roomName}</h3>
            <p className="text-xs text-ink-700 mt-0.5">Booking #{bookingId}</p>
          </div>
          <span className={`text-[11px] font-semibold uppercase tracking-wide px-3 py-1 rounded-full border ${STATUS_STYLES[booking.status] || ''}`}>
            {booking.status}
          </span>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-ink-800">
          <span className="flex items-center gap-2">
            <CalendarDays size={16} className="text-gold-600" />
            {formatDate(checkIn)} – {formatDate(checkOut)} · {nights} nights
          </span>
        </div>

        <div className="mt-auto pt-4 flex items-center justify-between">
          <p className="font-display text-lg text-ink-950">&nbsp;</p>
          {booking.status !== 'cancelled' && booking.status !== 'Cancelled' && onCancel && (
            <Button variant="outline" size="sm" onClick={() => onCancel(bookingId)}>
              Cancel Booking
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
