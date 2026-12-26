interface LogoProps {
  /** Light variant for dark backgrounds (white text). */
  light?: boolean;
}

/**
 * The Duomi brand. The black-text version uses the official logo artwork
 * (pure black text on a transparent background); the light variant is plain
 * white text for dark sections such as the footer.
 */
export function Logo({ light = false }: LogoProps) {
  if (light) {
    return (
      <span className="logo logo--light">
        <span className="logo__word">
          <span className="logo__name">Duomi</span>
          <span className="logo__tagline">Smart cleaning, better living.</span>
        </span>
      </span>
    );
  }
  return (
    <span className="logo">
      <img
        className="logo__mark"
        src="./images/logo-black.png"
        alt="Duomi"
        width="259"
        height="72"
      />
    </span>
  );
}
