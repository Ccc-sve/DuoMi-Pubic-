interface SectionHeadingProps {
  kicker?: string;
  title: string;
  lede?: string;
  center?: boolean;
  /** Light text for dark sections. */
  light?: boolean;
  /** Id for the h2, so sections can reference it with aria-labelledby. */
  id?: string;
}

export function SectionHeading({ kicker, title, lede, center = false, light = false, id }: SectionHeadingProps) {
  return (
    <div className={`section-head${center ? ' section-head--center' : ''}${light ? ' section-head--light' : ''}`}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 id={id}>{title}</h2>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}
