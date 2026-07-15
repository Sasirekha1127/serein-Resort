import { motion } from 'framer-motion';

/**
 * Loader — elegant three-dot loading animation used during
 * simulated data fetches.
 */
export default function Loader({ label = 'Loading', fullScreen = false }) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-2.5 w-2.5 rounded-full bg-gold-500"
            animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
          />
        ))}
      </div>
      {label && <p className="text-sm tracking-widest uppercase text-ink-700/60 font-display">{label}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center bg-ivory-50">
        {content}
      </div>
    );
  }
  return content;
}
