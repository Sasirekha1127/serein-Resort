import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';

const ROOM_TYPES = ['All', 'Standard', 'Deluxe', 'Suite', 'Family', 'Studio', 'Penthouse'];
const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

/**
 * Filters — room type filter chips + price range + sort dropdown,
 * used on the Rooms listing page.
 */
export default function Filters({ filters, setFilters, maxPriceCeiling = 600 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-ivory-300 bg-ivory-200 p-5 shadow-card"
    >
      <div className="flex items-center gap-2 mb-4 text-ink-950 font-display text-lg">
        <SlidersHorizontal size={18} className="text-gold-600" /> Filter & Sort
      </div>

      <div className="mb-5">
        <p className="text-xs uppercase tracking-wide text-ink-700 font-semibold mb-2">Room Type</p>
        <div className="flex flex-wrap gap-2">
          {ROOM_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setFilters((f) => ({ ...f, type }))}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${filters.type === type
                ? 'bg-ink-900 text-white border-ink-900'
                : 'border-ivory-300 text-ink-700 hover:bg-ink-900/5'
                }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5">
        {filters.maxPrice >= maxPriceCeiling
          ? 'Any'
          : `₹${filters.maxPrice}`}
        <input
          type="range"
          min={0}
          max={maxPriceCeiling}
          step={Math.max(1, Math.round(maxPriceCeiling / 100) * 10)}
          value={Math.min(filters.maxPrice, maxPriceCeiling)}
          onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
          className="w-full accent-gold-500"
        />
      </div>

      <div>
        <p className="text-xs uppercase tracking-wide text-ink-700 font-semibold mb-2">Sort By</p>
        <select
          value={filters.sort}
          onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
          className="w-full rounded-xl border border-ivory-300 bg-ivory-200 px-3 py-2.5 text-sm text-ink-950 outline-none focus:border-gold-500"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </motion.div>
  );
}
