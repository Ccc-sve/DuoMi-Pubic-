import { useI18n } from '../i18n';

interface RatingProps {
  value: number;
  className?: string;
}

function Star() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 2.5l2.95 5.98 6.6.96-4.78 4.65 1.13 6.58L12 17.57l-5.9 3.1 1.13-6.58L2.45 9.44l6.6-.96L12 2.5z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Star rating display. Both layers use identical solid-star geometry with no
 * stroke, so the filled overlay sits exactly on the base and there is no
 * doubled outline ("ghosting") around the stars.
 */
export function Rating({ value, className }: RatingProps) {
  const { t } = useI18n();
  const percent = Math.max(0, Math.min(5, value)) / 5;
  return (
    <span
      className={`rating${className ? ` ${className}` : ''}`}
      role="img"
      aria-label={t('rating.label', { value: value.toFixed(1) })}
      title={t('rating.label', { value: value.toFixed(1) })}
    >
      <span className="rating__base" aria-hidden="true">
        <Star />
        <Star />
        <Star />
        <Star />
        <Star />
      </span>
      <span className="rating__fill" style={{ width: `${percent * 100}%` }} aria-hidden="true">
        <Star />
        <Star />
        <Star />
        <Star />
        <Star />
      </span>
    </span>
  );
}
