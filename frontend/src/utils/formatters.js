export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function nightsBetween(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export const STATUS_STYLES = {
  Confirmed: 'bg-ink-800/10 text-ink-800 border-ink-800/20',
  Pending: 'bg-gold-500/10 text-gold-600 border-gold-500/30',
  Completed: 'bg-sage-500/10 text-sage-500 border-sage-500/30',
  Cancelled: 'bg-clay-500/10 text-clay-600 border-clay-500/30',
  Available: 'bg-ink-800/10 text-ink-800 border-ink-800/20',
  Booked: 'bg-clay-500/10 text-clay-600 border-clay-500/30',
  Active: 'bg-ink-800/10 text-ink-800 border-ink-800/20',
  Blocked: 'bg-clay-500/10 text-clay-600 border-clay-500/30',
};
