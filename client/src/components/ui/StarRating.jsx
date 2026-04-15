import { FiStar } from 'react-icons/fi';

export default function StarRating({ rating = 0, count, size = 12 }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((s) => (
          <FiStar
            key={s}
            size={size}
            className={s <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-300 fill-slate-200'}
          />
        ))}
      </div>
      {count !== undefined && <span className="text-xs text-slate-400">({Number(count).toLocaleString('en-IN')})</span>}
    </div>
  );
}
