import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BedDouble, CalendarCheck2, Users, DollarSign } from 'lucide-react';
import StatCard from '../components/StatCard';
import RevenueChart from '../components/RevenueChart';
import OccupancyDonut from '../components/OccupancyDonut';
import { useToast } from '../../context/ToastContext';
import adminDashboardService from '../../services/adminDashboardService';
import { formatDate } from '../../utils/formatters';

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(value ?? 0);

const STATUS_PILL = {
  booked: 'bg-ink-800/10 text-ink-800 border-ink-800/20',
  cancelled: 'bg-clay-500/10 text-clay-600 border-clay-500/30',
};

export default function Dashboard() {
  const { showToast } = useToast();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await adminDashboardService.getStats();
        setStats(data);
      } catch (error) {
        const message =
          error?.response?.data?.message ||
          'Failed to load dashboard data. Please refresh.';
        showToast(message, 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Stat cards ─────────────────────────────────────────────────────────────
  const statCards = [
    {
      icon: DollarSign,
      label: 'Total Revenue',
      value: loading ? '…' : formatCurrency(stats?.totalRevenue),
      to: '/admin/bookings',
    },
    {
      icon: CalendarCheck2,
      label: 'Total Bookings',
      value: loading ? '…' : (stats?.totalBookings ?? 0),
      to: '/admin/bookings',
    },
    {
      icon: BedDouble,
      label: 'Active Rooms',
      value: loading ? '…' : (stats?.totalRooms ?? 0),
      to: '/admin/rooms',
    },
    {
      icon: Users,
      label: 'Registered Guests',
      value: loading ? '…' : (stats?.totalUsers ?? 0),
      to: '/admin/users',
    },
  ];

  const recentBookings = stats?.recentBookings ?? [];
  const latestUsers = stats?.latestUsers ?? [];

  return (
    <div className="space-y-8">

      {/* ── Stat cards ─────────────────────────────────────────────────────── */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
      >
        {statCards.map((s, i) => (
          <StatCard key={s.label} {...s} index={i} />
        ))}
      </motion.div>

      {/* ── Charts row ─────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5">
        <RevenueChart
          data={stats?.weeklyRevenue ?? []}
          loading={loading}
        />
        <OccupancyDonut
          data={stats?.roomTypeStats ?? []}
          loading={loading}
        />
      </div>

      {/* ── Recent Bookings + Latest Users ─────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Recent Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-ink-900/8 bg-ivory-50 p-6 shadow-card min-h-[300px] flex flex-col"
        >
          <h3 className="font-display text-lg text-ink-950 mb-5">Recent Bookings</h3>

          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-sm text-ink-700">Loading…</p>
            </div>
          ) : recentBookings.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-ink-900/10 rounded-xl p-6">
              <p className="text-sm font-medium text-ink-700 text-center">No bookings yet.</p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col divide-y divide-ink-900/6">
              {recentBookings.map((b, i) => {
                const nights = Math.max(
                  0,
                  Math.round((new Date(b.checkOutDate) - new Date(b.checkInDate)) / 86400000)
                );
                const total = nights * (b.roomId?.price ?? 0);
                return (
                  <motion.div
                    key={b._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center justify-between py-3 gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink-950 truncate">
                        {b.userId?.name ?? '—'}
                      </p>
                      <p className="text-xs text-ink-700 truncate">
                        {b.roomId?.name ?? '—'} · {formatDate(b.checkInDate)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-sm font-semibold text-ink-950">
                        {total > 0 ? formatCurrency(total) : '—'}
                      </span>
                      <span
                        className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border ${STATUS_PILL[b.status] ?? 'bg-ink-900/5 text-ink-700 border-ink-900/10'
                          }`}
                      >
                        {b.status}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Latest Users */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-3xl border border-ink-900/8 bg-ivory-50 p-6 shadow-card min-h-[300px] flex flex-col"
        >
          <h3 className="font-display text-lg text-ink-950 mb-5">Latest Users</h3>

          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-sm text-ink-700">Loading…</p>
            </div>
          ) : latestUsers.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-ink-900/10 rounded-xl p-6">
              <p className="text-sm font-medium text-ink-700 text-center">No users yet.</p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col divide-y divide-ink-900/6">
              {latestUsers.map((u, i) => (
                <motion.div
                  key={u._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 py-3"
                >
                  {/* Avatar initial */}
                  <div className="h-8 w-8 rounded-full bg-gold-500/15 flex items-center justify-center shrink-0">
                    <span className="text-xs font-semibold text-gold-700">
                      {u.name?.charAt(0).toUpperCase() ?? '?'}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-ink-950 truncate">{u.name}</p>
                    <p className="text-xs text-ink-700 truncate">{u.email}</p>
                  </div>
                  <span className="text-xs text-ink-700 shrink-0">
                    {formatDate(u.createdAt)}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
}
