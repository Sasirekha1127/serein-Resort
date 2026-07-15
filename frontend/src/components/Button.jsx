import { motion } from 'framer-motion';

const VARIANTS = {
  primary: 'bg-ink-900 text-white hover:bg-ink-800 border border-ink-900',
  gold: 'bg-gold-500 text-ink-950 hover:bg-gold-400 border border-gold-500',
  outline: 'bg-transparent text-ink-900 border border-ink-900 hover:bg-ink-900 hover:text-white',
  ghost: 'bg-transparent text-ink-900 border border-transparent hover:bg-ink-900/5',
  danger: 'bg-clay-500 text-white hover:bg-clay-600 border border-clay-500',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

/**
 * Shared Button — used across user & admin modules for consistent
 * hover/tap micro-interactions.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'right',
  fullWidth = false,
  ...props
}) {
  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-colors duration-200 shadow-card ${VARIANTS[variant]} ${SIZES[size]} ${fullWidth ? 'w-full' : ''} disabled:opacity-50 disabled:pointer-events-none ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={17} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={17} />}
    </motion.button>
  );
}
