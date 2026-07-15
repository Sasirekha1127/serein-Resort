import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarX2 } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import BookingCard from '../../components/BookingCard';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import Button from '../../components/Button';

const TABS = ['All', 'Confirmed', 'Cancelled'];

export default function MyBookings() {
  const { user } = useAuth();
  const { bookings, cancelBooking, loading } = useBooking();
  const { showToast } = useToast();
  const [tab, setTab] = useState('All');
  const [target, setTarget] = useState(null);

  const myBookings = bookings;
  const filtered = tab === 'All' ? myBookings : myBookings.filter((b) => b.status === tab);

  const confirmCancel = async () => {
    try {
      await cancelBooking(target);
      showToast('Booking cancelled.', 'success');
    } catch {
      showToast('Failed to cancel booking.', 'error');
    } finally {
      setTarget(null);
    }
  };

  return (
    <div className="pt-28 pb-24 max-w-5xl mx-auto px-5 sm:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="text-xs tracking-[0.25em] uppercase text-gold-600 font-semibold mb-3">
          {user ? `Welcome back, ${user.name.split(' ')[0]}` : 'Your Stays'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl text-ink-950">My Bookings</h1>
      </motion.div>

      <div className="flex gap-2 mt-8 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border transition-colors ${tab === t ? 'bg-ink-900 text-white border-ink-900' : 'border-ivory-300 text-ink-700 hover:bg-ink-900/5'
              }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-5">
        {loading ? (
          <p className="text-center text-ink-700 py-10">Loading your bookings…</p>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={CalendarX2}
            title="No Bookings Found"
            message="You have no bookings under this category."
          />
        ) : (
          filtered.map((b, i) => (
            <BookingCard key={b.id || b._id} booking={b} index={i} onCancel={(id) => setTarget(id)} />
          ))
        )}
      </div>

      <Modal
        open={!!target}
        onClose={() => setTarget(null)}
        title="Cancel this booking?"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setTarget(null)}>Keep Booking</Button>
            <Button variant="danger" size="sm" onClick={confirmCancel}>Yes, Cancel</Button>
          </>
        }
      >
        This action cannot be undone. Your room will be released for other guests.
      </Modal>
    </div>
  );
}
