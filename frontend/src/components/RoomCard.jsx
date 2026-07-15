import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Users, BedDouble, Maximize } from 'lucide-react';
import { formatCurrency, STATUS_STYLES } from '../utils/formatters';

/**
 * RoomCard — reusable across Home (featured/popular), Rooms listing,
 * and Similar Rooms sections.
 */
export default function RoomCard({ room, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group rounded-3xl overflow-hidden bg-ivory-200 border border-ivory-300 shadow-card hover:shadow-soft transition-all duration-300"
    >
      <Link to={`/rooms/${room._id}`} className="block">
        <div className="relative h-56 overflow-hidden">
          <motion.img
            src={room.image}
            alt={room.name}
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.12 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent" />
          <span
            className={`absolute top-4 left-4 text-[11px] font-semibold tracking-wide uppercase px-3 py-1 rounded-full border glass ${STATUS_STYLES['Available'] || 'border-ink-700/20 text-ink-800'}`}
          >
            Available
          </span>
          <div className="absolute bottom-4 left-4 glass rounded-full px-3 py-1 flex items-center gap-1 text-xs font-semibold text-ink-950">
            <Star size={13} className="fill-gold-500 text-gold-500" />
            {room.rating}
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-gold-600 font-semibold">{room.type}</p>
              <h3 className="font-display text-lg text-ink-950 mt-0.5">{room.name}</h3>
            </div>
            <div className="text-right shrink-0">
              <p className="font-display text-lg text-ink-950">{formatCurrency(room.price)}</p>
              <p className="text-[11px] text-ink-700">/ night</p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-4 text-xs text-ink-700 border-t border-ivory-300 pt-4">
            <span className="flex items-center gap-1"><Users size={14} /> {room.capacity}</span>
            <span className="flex items-center gap-1"><BedDouble size={14} /> 1 Bed</span>
            <span className="flex items-center gap-1"><Maximize size={14} /> Standard Size</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
