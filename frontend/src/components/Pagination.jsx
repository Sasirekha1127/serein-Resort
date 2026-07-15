import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="h-10 w-10 rounded-full border border-ivory-300 flex items-center justify-center text-ink-800 hover:bg-ink-900 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
      >
        <ChevronLeft size={17} />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`h-10 w-10 rounded-full text-sm font-medium transition-colors ${p === page
              ? 'bg-ink-900 text-white'
              : 'text-ink-800 border border-ivory-300 hover:bg-ink-900/5'
            }`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="h-10 w-10 rounded-full border border-ivory-300 flex items-center justify-center text-ink-800 hover:bg-ink-900 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
      >
        <ChevronRight size={17} />
      </button>
    </div>
  );
}
