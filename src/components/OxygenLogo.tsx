import React, { useId } from 'react';

interface OxygenLogoProps {
  tone?: 'ivory' | 'charcoal' | 'midnight' | 'sage';
  showTagline?: boolean;
  showFilmstrip?: boolean;
  className?: string;
}

/**
 * Clean vector recreation of the updated OXYGEN brand mark:
 * - 6-solid-blade curved shutter aperture "O"
 * - High-contrast editorial serif "XYGEN"
 * - "WEDDINGS - FILMS - STORIES" tagline
 */
export const OxygenLogo: React.FC<OxygenLogoProps> = ({
  tone = 'ivory',
  showTagline = true,
  showFilmstrip = false,
  className = '',
}) => {
  const maskId = useId();
  const ink =
    tone === 'ivory' ? '#F1F0EA' : tone === 'sage' ? '#858E7C' : '#111315';
  const taglineOpacity = tone === 'midnight' || tone === 'charcoal' ? 0.85 : 0.88;

  // Center (22, 22), outer radius 20, inner hexagon radius 9.8 rotated 14deg
  const cx = 22;
  const cy = 22;
  const rInner = 9.8;
  const startDeg = 14;
  const verts = Array.from({ length: 6 }, (_, k) => {
    const a = ((startDeg + k * 60) * Math.PI) / 180;
    return [cx + rInner * Math.cos(a), cy + rInner * Math.sin(a)] as const;
  });

  // Each slit extends a hexagon edge forward beyond the outer circle (extension = 30px)
  const slits = verts.map((v, k) => {
    const next = verts[(k + 1) % 6];
    const dx = next[0] - v[0];
    const dy = next[1] - v[1];
    const len = Math.hypot(dx, dy) || 1;
    return {
      x1: v[0],
      y1: v[1],
      x2: v[0] - (dx / len) * 28,
      y2: v[1] - (dy / len) * 28,
    };
  });

  const height = showFilmstrip ? 92 : showTagline ? 58 : 44;

  return (
    <svg
      viewBox={`0 0 264 ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      role="img"
      aria-label="OXYGEN — Weddings - Films - Stories"
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="48" height="48" fill="black" />
          <circle cx={cx} cy={cy} r="19.8" fill="white" />
          <polygon
            points={verts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')}
            fill="black"
          />
          {slits.map((s, idx) => (
            <line
              key={idx}
              x1={s.x1.toFixed(2)}
              y1={s.y1.toFixed(2)}
              x2={s.x2.toFixed(2)}
              y2={s.y2.toFixed(2)}
              stroke="black"
              strokeWidth="1.95"
            />
          ))}
        </mask>
      </defs>

      {/* 6-blade aperture "O" */}
      <rect x="0" y="0" width="46" height="46" fill={ink} mask={`url(#${maskId})`} />

      {/* Editorial serif XYGEN wordmark */}
      <text
        x="48"
        y="37"
        fill={ink}
        fontFamily="'Libre Baskerville', 'Cormorant Garamond', Georgia, serif"
        fontSize="38"
        fontWeight="400"
        letterSpacing="6.2"
      >
        XYGEN
      </text>

      {/* Sub-tagline matching exact hyphens */}
      {showTagline && (
        <text
          x="136"
          y="54"
          textAnchor="middle"
          fill={ink}
          fillOpacity={taglineOpacity}
          fontFamily="'Libre Baskerville', 'Cormorant Garamond', Georgia, serif"
          fontSize="8.6"
          fontWeight="400"
          letterSpacing="3.4"
        >
          WEDDINGS - FILMS - STORIES
        </text>
      )}

      {/* Optional delicate 35mm filmstrip ribbon motif for crest / intro / footer */}
      {showFilmstrip && (
        <g stroke={ink} strokeOpacity="0.65" strokeWidth="1" fill="none" strokeLinecap="round">
          <path d="M 88 68 C 110 78, 152 72, 174 64" />
          <path d="M 90 73 C 112 83, 154 77, 173 69" />
          <path d="M 96 88 C 94 79, 126 71, 162 70 C 175 70, 176 79, 160 84 C 139 90, 108 89, 96 88 Z" />
          <line x1="117" y1="74" x2="119" y2="86" />
          <line x1="138" y1="72" x2="140" y2="85" />
          <line x1="156" y1="71" x2="157" y2="83" />
        </g>
      )}
    </svg>
  );
};
