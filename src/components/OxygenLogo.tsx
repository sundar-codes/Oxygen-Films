import React from 'react';

interface OxygenLogoProps {
  showTagline?: boolean;
  showFilmstrip?: boolean;
  className?: string;
}

/**
 * Official transparent white OXYGEN brand asset (/brand/oxygen-logo-white.png):
 * - Preserves authentic 6-blade aperture "O", editorial "XYGEN" typography, and centered tagline
 * - Never stretched, distorted, recolored, or inverted
 */
export const OxygenLogo: React.FC<OxygenLogoProps> = ({
  showTagline = true,
  className = '',
}) => {
  const src = showTagline
    ? '/brand/oxygen-logo-white.png'
    : '/brand/oxygen-wordmark-white.png';
  const width = 640;
  const height = showTagline ? 176 : 122;

  return (
    <img
      src={src}
      alt="OXYGEN — Weddings · Films · Stories"
      width={width}
      height={height}
      decoding="async"
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
      className={`block w-auto max-w-full object-contain select-none ${className}`}
    />
  );
};

interface OxygenFilmstripProps {
  className?: string;
}

/**
 * Authentic white swirling 35mm perforated film-strip motif from the Oxygen Films identity sheet.
 */
export const OxygenFilmstrip: React.FC<OxygenFilmstripProps> = ({ className = '' }) => {
  return (
    <img
      src="/brand/oxygen-filmstrip-white.png"
      alt=""
      aria-hidden="true"
      width={374}
      height={209}
      decoding="async"
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      className={`pointer-events-none block h-auto w-auto object-contain select-none ${className}`}
    />
  );
};
