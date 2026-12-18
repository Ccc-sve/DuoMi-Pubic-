interface RatingProps {
  value: number;
  className?: string;
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 2.5l2.95 5.98 6.6.96-4.78 4.65 1.13 6.58L12 17.57l-5.9 3.1 1.13-6.58L2.45 9.44l6.6-.96L12 2.5z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Star rating display. The score comes from the simulated reviews in
 * data/reviews.ts, and the tooltip says so for honesty.
 */
export function Rating({ value, className }: RatingProps) {
  const percent = Math.max(0, Math.min(5, value)) / 5;
  return (
    <span
      className={`rating${className ? ` ${className}` : ''}`}
      role="img"
      aria-label={`Rated ${value.toFixed(1)} out of 5`}
      title={`Illustrative rating ${value.toFixed(1)} / 5 — from simulated reviews`}
    >
      <span className="rating__base" aria-hidden="true">
        <Star filled={false} />
        <Star filled={false} />
        <Star filled={false} />
        <Star filled={false} />
        <Star filled={false} />
      </span>
      <span className="rating__fill" style={{ width: `${percent * 100}%` }} aria-hidden="true">
        <Star filled />
        <Star filled />
        <Star filled />
        <Star filled />
        <Star filled />
      </span>
    </span>
  );
}
