import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import Button from './Button';

export default function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load this data. Please try again.',
  onRetry,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center text-center gap-4 py-20 px-6"
    >
      <div className="h-16 w-16 rounded-full bg-clay-500/10 flex items-center justify-center">
        <AlertTriangle size={28} className="text-clay-600" />
      </div>
      <div>
        <h3 className="font-display text-xl text-ink-950">{title}</h3>
        <p className="text-sm text-ink-700/60 mt-1 max-w-sm">{message}</p>
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </motion.div>
  );
}
