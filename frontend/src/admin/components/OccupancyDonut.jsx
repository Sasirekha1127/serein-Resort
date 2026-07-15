import { motion } from 'framer-motion';

// Distinct colours for up to 8 room types
const COLOURS = [
  '#c9a84c', // gold
  '#3d4852', // ink
  '#8c6d3f', // amber
  '#6b7280', // slate
  '#92400e', // rust
  '#1e3a5f', // navy
  '#78716c', // stone
  '#4b5563', // cool-grey
];

/**
 * OccupancyDonut
 * Renders a visual breakdown of bookings by room type.
 * Props:
 *   data    — array of { type: string, count: number }
 *   loading — boolean
 */
export default function OccupancyDonut({ data = [], loading = false }) {
  const total = data.reduce((s, d) => s + d.count, 0);

  return (
    <div className="rounded-3xl border border-ink-900/8 bg-ivory-50 p-6 shadow-card h-full min-h-[320px] flex flex-col">
      <h3 className="font-display text-lg text-ink-950 mb-6">Bookings by Room Type</h3>

      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-ink-700/40">Loading…</p>
        </div>
      ) : data.length === 0 ? (
        /* Empty state */
        <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-ink-900/15 rounded-2xl p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-20 w-20 rounded-full border-4 border-ink-900/10 mb-5 flex items-center justify-center"
          >
            <span className="text-ink-700/40 text-lg">—</span>
          </motion.div>
          <p className="text-sm font-medium text-ink-700/60">No occupancy data yet.</p>
        </div>
      ) : (
        /* Legend list (stacked bar) */
        <div className="flex-1 flex flex-col justify-center gap-3">
          {/* Stacked progress bar */}
          <div className="flex h-3 rounded-full overflow-hidden mb-2">
            {data.map((d, i) => (
              <motion.div
                key={d.type}
                title={`${d.type}: ${d.count}`}
                className="h-full"
                style={{
                  width: `${(d.count / total) * 100}%`,
                  backgroundColor: COLOURS[i % COLOURS.length],
                }}
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              />
            ))}
          </div>

          {/* Legend rows */}
          {data.map((d, i) => (
            <motion.div
              key={d.type}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: COLOURS[i % COLOURS.length] }}
                />
                <span className="text-sm text-ink-800">{d.type}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-ink-950">{d.count}</span>
                <span className="text-xs text-ink-700/50 ml-1">
                  ({Math.round((d.count / total) * 100)}%)
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
