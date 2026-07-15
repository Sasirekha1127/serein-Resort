import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { CalendarX2 } from 'lucide-react';
import adminBookingService from '../../services/adminBookingService';
import { formatCurrency, formatDate, STATUS_STYLES } from '../../utils/formatters';
import EmptyState from '../../components/EmptyState';
import Pagination from '../../components/Pagination';
import { useToast } from '../../context/ToastContext';

const TABS = ['All', 'booked', 'cancelled'];
const PAGE_SIZE = 8;

// Map backend lowercase status → STATUS_STYLES key (which uses capitalised keys)
const STATUS_MAP = {
  booked: 'Confirmed',
  cancelled: 'Cancelled',
};

// Calculate total nights between two ISO date strings
const nightsBetween = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const diff = new Date(checkOut) - new Date(checkIn);
  return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)));
};

export default function AllBookings() {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('All');
  const [page, setPage] = useState(1);

  // ── Fetch all bookings ─────────────────────────────────────────────────────
  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await adminBookingService.getAll();
      setBookings(data);
    } catch (error) {
      const message =
        error?.response?.data?.message || 'Failed to load bookings. Please refresh.';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  // ── Filtering + pagination ─────────────────────────────────────────────────
  const filtered = tab === 'All' ? bookings : bookings.filter((b) => b.status === tab);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // ── Tab change (reset to page 1) ───────────────────────────────────────────
  const handleTab = (t) => { setTab(t); setPage(1); };

  return (
    <div>
      {/* ── Tab bar ──────────────────────────────────────────────────────── */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => handleTab(t)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border transition-colors ${tab === t
              ? 'bg-ink-900 text-ivory-50 border-ink-900'
              : 'border-ink-900/12 text-ink-800 hover:bg-ink-900/5'
              }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}

        {/* live count badge */}
        {!loading && (
          <span className="ml-auto self-center text-xs text-ink-700 whitespace-nowrap">
            {filtered.length} booking{filtered.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* ── Content ──────────────────────────────────────────────────────── */}
      {loading ? (
        <div className="rounded-3xl border border-ink-900/8 bg-ivory-50 shadow-card p-8 text-center text-sm text-ink-700">
          Loading bookings…
        </div>
      ) : paged.length === 0 ? (
        <EmptyState
          icon={CalendarX2}
          title="No bookings found"
          message="There are no bookings in this category."
        />
      ) : (
        <div className="rounded-3xl border border-ink-900/8 bg-ivory-50 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-ink-700 border-b border-ink-900/8">
                  <th className="px-6 py-4 font-medium">Guest</th>
                  <th className="px-6 py-4 font-medium">Room</th>
                  <th className="px-6 py-4 font-medium">Dates</th>
                  <th className="px-6 py-4 font-medium">Nights</th>
                  <th className="px-6 py-4 font-medium">Total</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {paged.map((b, i) => {
                  const nights = nightsBetween(b.checkInDate, b.checkOutDate);
                  const total = nights * (b.roomId?.price ?? 0);
                  const styleKey = STATUS_MAP[b.status] ?? b.status;

                  return (
                    <motion.tr
                      key={b._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4, delay: i * 0.04 }}
                      className="border-b border-ink-900/6 last:border-0 hover:bg-ivory-100/60"
                    >
                      {/* Guest */}
                      <td className="px-6 py-4">
                        <p className="font-medium text-ink-950">
                          {b.userId?.name || '—'}
                        </p>
                        <p className="text-xs text-ink-700">
                          {b.userId?.email || '—'}
                        </p>
                      </td>

                      {/* Room */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2.5">
                          {b.roomId?.image && (
                            <img
                              src={b.roomId.image}
                              alt={b.roomId?.name}
                              className="h-9 w-9 rounded-lg object-cover bg-ink-900/5 shrink-0"
                              onError={(e) => { e.target.style.display = 'none'; }}
                            />
                          )}
                          <span className="font-medium text-ink-950">
                            {b.roomId?.name || '—'}
                          </span>
                        </div>
                      </td>

                      {/* Dates */}
                      <td className="px-6 py-4 text-ink-700 whitespace-nowrap">
                        {formatDate(b.checkInDate)} – {formatDate(b.checkOutDate)}
                      </td>

                      {/* Nights */}
                      <td className="px-6 py-4 text-ink-700 text-center">
                        {nights}
                      </td>

                      {/* Total */}
                      <td className="px-6 py-4 text-ink-950 font-medium">
                        {total > 0 ? formatCurrency(total) : '—'}
                      </td>

                      {/* Status badge */}
                      <td className="px-6 py-4">
                        <span
                          className={`text-[11px] font-semibold uppercase px-2.5 py-1.5 rounded-full border ${STATUS_STYLES[styleKey] || 'bg-ink-900/5 text-ink-700 border-ink-900/10'
                            }`}
                        >
                          {b.status}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
}
