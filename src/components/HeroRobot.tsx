import { Link } from 'react-router-dom';
import { Icon } from './Icons';
import type { IconName } from './Icons';

/**
 * Original vector artwork for the homepage hero — a DUOMI robot scanning a
 * room with LiDAR. All artwork here is created for this project, so there
 * are no licensing concerns. The CSS in global.css animates the scan lines.
 */
export function HeroRobot() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <svg viewBox="0 0 640 560" role="presentation" focusable="false">
        <defs>
          <radialGradient id="hero-glow" cx="50%" cy="42%" r="55%">
            <stop offset="0" stopColor="#DCEBFB" stopOpacity="0.9" />
            <stop offset="1" stopColor="#DCEBFB" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hero-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#E3EEF9" />
          </linearGradient>
          <linearGradient id="hero-turret" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2E86F0" />
            <stop offset="1" stopColor="#14406F" />
          </linearGradient>
          <linearGradient id="hero-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0B1F3A" stopOpacity="0.14" />
            <stop offset="1" stopColor="#0B1F3A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* soft backdrop glow */}
        <circle cx="320" cy="240" r="240" fill="url(#hero-glow)" />

        {/* floor */}
        <ellipse cx="320" cy="430" rx="260" ry="74" fill="url(#hero-floor)" />
        <g stroke="#B9D4F0" strokeWidth="2" fill="none" opacity="0.65">
          <ellipse cx="320" cy="430" rx="250" ry="70" />
          <ellipse cx="320" cy="430" rx="196" ry="54" />
          <ellipse cx="320" cy="430" rx="140" ry="38" />
          <path d="M70 430h500M96 402q224 56 448 0M124 372q196 82 392 0" />
        </g>

        {/* LiDAR scan rings */}
        <g className="hero-scan" fill="none" stroke="#2E86F0" strokeWidth="3" strokeLinecap="round">
          <circle cx="320" cy="210" r="120" strokeDasharray="46 200" opacity="0.85" />
          <circle cx="320" cy="210" r="165" strokeDasharray="60 240" opacity="0.55" />
          <circle cx="320" cy="210" r="212" strokeDasharray="80 300" opacity="0.3" />
        </g>
        <g className="hero-scan-rev" fill="none" stroke="#FFB547" strokeWidth="3" strokeLinecap="round">
          <circle cx="320" cy="210" r="142" strokeDasharray="36 190" opacity="0.8" />
        </g>

        {/* detection dots */}
        <g fill="#2E86F0">
          <circle className="hero-dot" cx="196" cy="118" r="6" />
          <circle className="hero-dot" cx="452" cy="130" r="6" />
          <circle className="hero-dot" cx="480" cy="286" r="6" />
          <circle className="hero-dot" cx="146" cy="300" r="6" />
        </g>

        {/* robot shadow */}
        <ellipse cx="320" cy="438" rx="150" ry="34" fill="#0B1F3A" opacity="0.16" />

        {/* robot body */}
        <g>
          <rect x="150" y="220" width="340" height="228" rx="76" fill="url(#hero-body)" stroke="#C9DCEF" strokeWidth="2" />
          {/* top face */}
          <ellipse cx="320" cy="240" rx="132" ry="34" fill="#F7FBFE" stroke="#C9DCEF" strokeWidth="2" />
          {/* LiDAR turret */}
          <circle cx="320" cy="236" r="52" fill="#0B1F3A" />
          <circle cx="320" cy="236" r="38" fill="url(#hero-turret)" />
          <circle cx="320" cy="236" r="22" fill="#9CC4F2" opacity="0.9" className="hero-pulse" />
          <circle cx="320" cy="236" r="8" fill="#FFFFFF" opacity="0.95" />
          {/* orange accent strip */}
          <path d="M186 300h268" stroke="#FFB547" strokeWidth="10" strokeLinecap="round" />
          {/* front bumper glow */}
          <rect x="196" y="368" width="248" height="16" rx="8" fill="#0B1F3A" opacity="0.08" />
          {/* wheels */}
          <circle cx="212" cy="404" r="26" fill="#123252" />
          <circle cx="212" cy="404" r="13" fill="#1F5E9E" />
          <circle cx="428" cy="404" r="26" fill="#123252" />
          <circle cx="428" cy="404" r="13" fill="#1F5E9E" />
          {/* brand mark */}
          <text x="320" y="333" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="26" letterSpacing="4" fill="#0B1F3A" opacity="0.85">
            DUOMI
          </text>
        </g>
      </svg>

      <span className="hero-chip hero-chip--1">
        <Icon name="map" size={16} /> LiDAR mapping
      </span>
      <span className="hero-chip hero-chip--2">
        <Icon name="sparkle" size={16} /> AI obstacle avoidance
      </span>
      <span className="hero-chip hero-chip--3">
        <Icon name="phone" size={16} /> One-tap app control
      </span>
    </div>
  );
}

/** Small icon card used for technology highlights. */
export function TechHighlightCard({
  icon,
  title,
  text,
  to,
  linkLabel,
}: {
  icon: IconName;
  title: string;
  text: string;
  to: string;
  linkLabel: string;
}) {
  return (
    <Link to={to} className="tech-highlight">
      <span className="tech-highlight__icon">
        <Icon name={icon} size={22} />
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
      <span className="tech-highlight__link">
        {linkLabel} <Icon name="arrowRight" size={15} />
      </span>
    </Link>
  );
}
