import { motion } from 'framer-motion';

const formatCurrency = (v) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(v ?? 0);

/**
 * RevenueChart
 * Renders a simple CSS bar chart from weeklyRevenue data.
 * Props:
 *   data  — array of { day: string, revenue: number }  (7 items)
 *   loading — boolean
 */
export default function RevenueChart({ data = [], loading = false }) {
  const maxRevenue = Math.max(...data.map((d) => d.revenue), 1);

  return (
    <div className="rounded-3xl border border-ink-900/8 bg-ivory-50 p-6 shadow-card h-full min-h-[320px] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display text-lg text-ink-950">Weekly Revenue</h3>
          <p className="text-xs text-ink-700/50 mt-0.5">Last 7 days</p>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-ink-800/10 text-ink-800">
          This Week
        </span>
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-ink-700/40">Loading…</p>
        </div>
      ) : data.length === 0 || maxRevenue === 1 ? (
        /* Empty state */
        <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-ink-900/15 rounded-2xl p-6">
          <p className="text-sm font-medium text-ink-700/60">No revenue data yet.</p>
          <p className="text-xs text-ink-700/40 text-center mt-2 max-w-[200px]">
            Revenue will appear here once bookings are created.
          </p>
        </div>
      ) : (
        /* Bar chart */
        <div className="flex-1 flex flex-col justify-end">
          <div className="flex items-end justify-between gap-2 h-48">
            {data.map((d, i) => {
              const heightPct = maxRevenue > 0 ? (d.revenue / maxRevenue) * 100 : 0;
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5 group">
                  {/* Tooltip on hover */}
                  <div className="relative w-full flex flex-col items-center">
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-ink-700/60 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {d.revenue > 0 ? formatCurrency(d.revenue) : '—'}
                    </span>
                    <motion.div
                      className="w-full rounded-t-lg bg-gold-500/80 group-hover:bg-gold-500 transition-colors"
                      style={{ height: `${Math.max(heightPct, 2)}%` }}
                      initial={{ scaleY: 0, originY: 1 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.5, delay: i * 0.07 }}
                    />
                  </div>
                  <span className="text-[10px] text-ink-700/50 font-medium">{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
