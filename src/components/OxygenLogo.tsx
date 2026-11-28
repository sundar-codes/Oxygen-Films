import React from 'react';

interface OxygenLogoProps {
  variant?: 'seal' | 'wordmark';
  tone?: 'ivory' | 'charcoal' | 'emerald';
  className?: string;
}

/**
 * Pixel-faithful vector recreation of the official OXYGEN studio emblem:
 * - 6-blade camera iris aperture forming the letter "O"
 * - High-contrast neoclassical serif "XYGEN"
 * - "WEDDINGS · FILMS · STORIES" sub-inscription
 * - Circular Deep Emerald (#07583F) seal with curved 35mm filmstrip ribbon
 */
export const OxygenLogo: React.FC<OxygenLogoProps> = ({
  variant = 'wordmark',
  tone = 'ivory',
  className = '',
}) => {
  const ink =
    tone === 'ivory'
      ? '#F7F0DF'
      : tone === 'emerald'
        ? '#07583F'
        : '#252923';

  if (variant === 'seal') {
    return (
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="OXYGEN — Weddings · Films · Stories"
      >
        {/* Deep Emerald circular seal */}
        <circle cx="120" cy="120" r="118" fill="#07583F" />
        <circle
          cx="120"
          cy="120"
          r="112"
          stroke="#B69A62"
          strokeOpacity="0.38"
          strokeWidth="1"
        />

        {/* Aperture O + XYGEN */}
        <g transform="translate(38, 92)">
          {/* 6-blade camera iris O */}
          <g transform="translate(15, 13)">
            <circle cx="0" cy="0" r="12.6" stroke="#F7F0DF" strokeWidth="2.8" />
            <polygon
              points="0,-7.5 6.5,-3.75 6.5,3.75 0,7.5 -6.5,3.75 -6.5,-3.75"
              stroke="#F7F0DF"
              strokeWidth="1.2"
            />
            <line x1="-10.8" y1="-4.8" x2="0" y2="-7.5" stroke="#F7F0DF" strokeWidth="1.25" />
            <line x1="1.2" y1="-11.8" x2="6.5" y2="-3.75" stroke="#F7F0DF" strokeWidth="1.25" />
            <line x1="11.5" y1="-3.5" x2="6.5" y2="3.75" stroke="#F7F0DF" strokeWidth="1.25" />
            <line x1="9.8" y1="6.8" x2="0" y2="7.5" stroke="#F7F0DF" strokeWidth="1.25" />
            <line x1="-2.2" y1="11.5" x2="-6.5" y2="3.75" stroke="#F7F0DF" strokeWidth="1.25" />
            <line x1="-11.5" y1="3.2" x2="-6.5" y2="-3.75" stroke="#F7F0DF" strokeWidth="1.25" />
          </g>

          <text
            x="34"
            y="22"
            fill="#F7F0DF"
            fontFamily="'Cinzel', 'Cormorant Garamond', Georgia, serif"
            fontSize="26"
            fontWeight="500"
            letterSpacing="4.5"
          >
            XYGEN
          </text>
        </g>

        {/* Sub-inscription */}
        <text
          x="120"
          y="133"
          textAnchor="middle"
          fill="#F7F0DF"
          fillOpacity="0.88"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontSize="6.6"
          fontWeight="500"
          letterSpacing="2.8"
        >
          WEDDINGS · FILMS · STORIES
        </text>

        {/* Curved 35mm filmstrip ribbon motif along lower inner arc */}
        <g clipPath="url(#sealClip)" stroke="#F7F0DF" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <clipPath id="sealClip">
              <circle cx="120" cy="120" r="115" />
            </clipPath>
          </defs>
          {/* Upper ribbon sweep */}
          <path d="M 78 184 C 102 204, 140 198, 165 186" strokeOpacity="0.85" />
          <path d="M 81 193 C 106 212, 144 206, 163 195" strokeOpacity="0.85" />
          {/* Main S-loop filmstrip */}
          <path d="M 88 228 C 82 205, 118 192, 152 190 C 170 189, 174 206, 155 215 C 132 226, 98 225, 88 228 Z" strokeOpacity="0.95" />
          <path d="M 96 223 C 93 209, 122 199, 149 197 C 161 196, 163 206, 150 212 C 132 220, 105 220, 96 223 Z" strokeOpacity="0.72" />
          {/* Frame dividers & sprocket ticks */}
          <line x1="111" y1="201" x2="115" y2="219" strokeOpacity="0.8" />
          <line x1="133" y1="194" x2="136" y2="215" strokeOpacity="0.8" />
          <line x1="150" y1="192" x2="152" y2="211" strokeOpacity="0.8" />
          <line x1="94" y1="191" x2="96" y2="196" strokeOpacity="0.6" />
          <line x1="108" y1="196" x2="110" y2="201" strokeOpacity="0.6" />
          <line x1="125" y1="196" x2="127" y2="201" strokeOpacity="0.6" />
          <line x1="142" y1="193" x2="144" y2="198" strokeOpacity="0.6" />
        </g>
      </svg>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 188 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-auto sm:h-10"
        role="img"
        aria-label="OXYGEN — Weddings · Films · Stories"
      >
        <g transform="translate(15, 16)">
          <circle cx="0" cy="0" r="12" stroke={ink} strokeWidth="2.5" />
          <polygon
            points="0,-7.2 6.2,-3.6 6.2,3.6 0,7.2 -6.2,3.6 -6.2,-3.6"
            stroke={ink}
            strokeWidth="1.1"
          />
          <line x1="-10.3" y1="-4.5" x2="0" y2="-7.2" stroke={ink} strokeWidth="1.15" />
          <line x1="1.1" y1="-11.3" x2="6.2" y2="-3.6" stroke={ink} strokeWidth="1.15" />
          <line x1="11" y1="-3.2" x2="6.2" y2="3.6" stroke={ink} strokeWidth="1.15" />
          <line x1="9.2" y1="6.4" x2="0" y2="7.2" stroke={ink} strokeWidth="1.15" />
          <line x1="-2" y1="11" x2="-6.2" y2="3.6" stroke={ink} strokeWidth="1.15" />
          <line x1="-11" y1="3" x2="-6.2" y2="-3.6" stroke={ink} strokeWidth="1.15" />
        </g>

        <text
          x="33"
          y="24"
          fill={ink}
          fontFamily="'Cinzel', 'Cormorant Garamond', Georgia, serif"
          fontSize="24"
          fontWeight="500"
          letterSpacing="4.5"
        >
          XYGEN
        </text>

        <text
          x="3"
          y="40"
          fill={ink}
          fillOpacity="0.78"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontSize="6.5"
          fontWeight="500"
          letterSpacing="2.7"
        >
          WEDDINGS · FILMS · STORIES
        </text>
      </svg>
    </div>
  );
};
