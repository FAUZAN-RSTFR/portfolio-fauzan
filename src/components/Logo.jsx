import { useId } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Logo({ size = 40, showWordmark = false, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `editorial-logo-${uid}`;
  const initials = portfolioData.personalInfo.initials || 'FZ';

  return (
    <div className={`inline-flex items-center gap-3 select-none group ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-105"
        aria-label={`Logo ${portfolioData.personalInfo.name}`}
      >
        <defs>
          <linearGradient id={gradId} x1="6" y1="6" x2="50" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--text-primary)" />
            <stop offset="100%" stopColor="var(--accent-gold)" />
          </linearGradient>
        </defs>

        {/* Minimalist arched geometric frame */}
        <rect
          x="5"
          y="5"
          width="46"
          height="46"
          rx="14"
          stroke={`url(#${gradId})`}
          strokeWidth="1.6"
        />

        {/* Inner corner architectural accents */}
        <path
          d="M14 5V10 M42 5V10 M14 46V51 M42 46V51"
          stroke="var(--accent-gold)"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Monogram Initials */}
        <text
          x="28"
          y="29.5"
          textAnchor="middle"
          dominantBaseline="central"
          fill="var(--text-primary)"
          fontFamily="Onest, ui-sans-serif, system-ui, sans-serif"
          fontWeight="700"
          fontSize="21"
          letterSpacing="1"
        >
          {initials}
        </text>
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-serif text-lg font-bold tracking-tight text-[var(--text-primary)]">
            {portfolioData.personalInfo.shortName}.
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
            Studio
          </span>
        </div>
      )}
    </div>
  );
}
