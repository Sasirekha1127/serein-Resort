import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Shared Modal — animated backdrop + panel, used for confirmations
 * (e.g. cancel booking, delete room) across user & admin modules.
 */
export default function Modal({ open, onClose, title, children, footer }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative w-full max-w-md rounded-3xl bg-ivory-200 shadow-soft border border-ivory-300 p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-display text-xl text-ink-950">{title}</h3>
              <button
                onClick={onClose}
                className="rounded-full p-1.5 hover:bg-ink-900/5 text-ink-700/60"
              >
                <X size={18} />
              </button>
            </div>
            <div className="text-sm text-ink-800/80">{children}</div>
            {footer && <div className="mt-6 flex justify-end gap-3">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
