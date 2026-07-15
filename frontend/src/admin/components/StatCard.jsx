import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function StatCard({ icon: Icon, label, value, delta, index = 0, to }) {
  const positive = delta?.startsWith('+');

  const card = (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={to ? { y: -6, scale: 1.02, boxShadow: '0 12px 32px -8px rgba(0,0,0,0.12)' } : { y: -4 }}
      className={`rounded-3xl border border-ink-900/8 bg-ivory-50 p-6 shadow-card${to ? ' cursor-pointer select-none' : ''}`}
    >
      <div className="flex items-center justify-between">
        <div className="h-11 w-11 rounded-2xl bg-gold-500/12 flex items-center justify-center">
          <Icon size={20} className="text-gold-600" />
        </div>
        {delta && (
          <span className={`text-xs font-semibold ${positive ? 'text-ink-800' : 'text-clay-600'}`}>
            {delta}
          </span>
        )}
      </div>
      <p className="font-display text-3xl text-ink-950 mt-5">{value}</p>
      <p className="text-sm text-ink-700 mt-1">{label}</p>
    </motion.div>
  );

  if (to) {
    return (
      <Link to={to} className="block no-underline">
        {card}
      </Link>
    );
  }

  return card;
}
