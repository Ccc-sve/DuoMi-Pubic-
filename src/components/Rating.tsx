import { useId } from 'react';
import { useI18n } from '../i18n';

interface RatingProps {
  value: number;
  className?: string;
}

const STAR_PATH =
  'M12 2.5l2.95 5.98 6.6.96-4.78 4.65 1.13 6.58L12 17.57l-5.9 3.1 1.13-6.58L2.45 9.44l6.6-.96L12 2.5z';

/**
 * Star rating display.
 *
 * Every star is rendered individually with its own clip path, so there are
 * no stacked layers that could slip out of alignment and create a doubled
 * ("ghosted") outline. Partial stars are rounded to half-star steps.
 */
export function Rating({ value, className }: RatingProps) {
  const { t } = useI18n();
  const uid = useId().replace(/:/g, '');
  const clamped = Math.max(0, Math.min(5, value));

  return (
    <span
      className={`rating${className ? ` ${className}` : ''}`}
      role="img"
      aria-label={t('rating.label', { value: clamped.toFixed(1) })}
      title={t('rating.label', { value: clamped.toFixed(1) })}
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const raw = clamped - index;
        const fraction = Math.round(raw * 2) / 2; // 0, 0.5 or 1
        const clipId = `rating-${uid}-clip-${index}`;
        return (
          <svg
            key={index}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <clipPath id={clipId}>
                <rect x="0" y="0" width={fraction * 24} height="24" />
              </clipPath>
            </defs>
            <path d={STAR_PATH} fill="#cbd6e4" />
            {fraction > 0 && (
              <path d={STAR_PATH} fill="currentColor" clipPath={`url(#${clipId})`} />
            )}
          </svg>
        );
      })}
    </span>
  );
}
