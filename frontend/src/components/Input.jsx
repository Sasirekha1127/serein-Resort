/**
 * Shared form Input with consistent label/icon/error styling.
 * Accepts an optional `rightElement` prop for in-field icons (e.g. password toggle).
 */
export default function Input({
  label,
  icon: Icon,
  rightElement,
  error,
  className = '',
  containerClassName = '',
  ...props
}) {
  return (
    <div className={`w-full ${containerClassName}`}>
      {label && (
        <label className="block text-sm font-medium text-ink-800 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-700/50" />
        )}
        <input
          className={`w-full rounded-xl border bg-ivory-200 px-4 py-3 text-ink-950 placeholder:text-ink-700/40 outline-none transition-all focus:border-gold-500 focus:ring-4 focus:ring-gold-500/15 ${Icon ? 'pl-11' : ''
            } ${rightElement ? 'pr-11' : ''} ${error ? 'border-clay-500' : 'border-ivory-300'} ${className}`}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
            {rightElement}
          </div>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-clay-600">{error}</p>}
    </div>
  );
}
