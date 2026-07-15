import { motion } from 'framer-motion';
import { Inbox } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'Nothing here yet',
  message = 'There is no data to show right now.',
  action,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center text-center gap-4 py-20 px-6"
    >
      <div className="h-16 w-16 rounded-full bg-ink-900/5 flex items-center justify-center">
        <Icon size={28} className="text-ink-700" />
      </div>
      <div>
        <h3 className="font-display text-xl text-ink-950">{title}</h3>
        <p className="text-sm text-ink-700 mt-1 max-w-sm">{message}</p>
      </div>
      {action}
    </motion.div>
  );
}
