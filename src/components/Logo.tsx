interface LogoProps {
  /** Compact variant used in tight spots (no tagline). */
  compact?: boolean;
  /** Light variant for dark backgrounds. */
  light?: boolean;
}

/**
 * The DUOMI brand logo — original vector artwork created for this project,
 * so it is free of any licensing concerns.
 */
export function Logo({ compact = false, light = false }: LogoProps) {
  return (
    <span className={`logo${light ? ' logo--light' : ''}`}>
      <svg className="logo__mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="duomi-mark-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1B548F" />
            <stop offset="1" stopColor="#0B1F3A" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="13" fill="url(#duomi-mark-grad)" />
        <path
          d="M13.5 10.5h10a13.5 13.5 0 0 1 0 27h-10zM19 16v16h4.5a7.5 7.5 0 0 0 0-16z"
          fill="#FFFFFF"
          fillRule="evenodd"
        />
        <circle cx="37.5" cy="10.5" r="4" fill="#FFB547" />
      </svg>
      <span className="logo__word">
        <span className="logo__name">DUOMI</span>
        {!compact && <span className="logo__tagline">Smart Cleaning, Better Living.</span>}
      </span>
    </span>
  );
}
