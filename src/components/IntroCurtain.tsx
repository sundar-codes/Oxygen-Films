import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion';
import { OxygenFilmstrip, OxygenLogo } from './OxygenLogo';

interface IntroCurtainProps {
  onRevealStart?: () => void;
  onComplete?: () => void;
}

const BLADE_ANGLES = [0, 60, 120, 180, 240, 300] as const;
const BLADE_FILLS = [
  '#0E3328',
  '#075B43',
  '#12382E',
  '#0A4232',
  '#12382E',
  '#075B43',
] as const;

/**
 * Signature 6-Blade Camera Aperture Reveal:
 * - Plays cleanly on homepage load & page reload (respects prefers-reduced-motion)
 * - Drives SVG native `transform="rotate(...)"` directly around hinge `(0, 0)` inside `<g transform="translate(660, 0)">`
 * - Physically swings all 6 opaque beveled shutter blades completely past viewport corners into a wide hexagonal iris before unmounting
 */
export const IntroCurtain: React.FC<IntroCurtainProps> = ({
  onRevealStart,
  onComplete,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>(() =>
    prefersReducedMotion ? 'done' : 'closed'
  );
  const bladeRefs = useRef<Array<SVGGElement | null>>([]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase('done');
      onRevealStart?.();
      onComplete?.();
      return;
    }

    let cancelled = false;
    let bladeControls: ReturnType<typeof animate> | null = null;

    const openTimer = window.setTimeout(() => {
      if (cancelled) return;
      setPhase('opening');
      onRevealStart?.();

      bladeControls = animate(0, -88, {
        duration: 0.82,
        ease: [0.32, 0.72, 0.2, 1],
        onUpdate: (deg) => {
          const val = `rotate(${deg.toFixed(2)})`;
          for (let i = 0; i < bladeRefs.current.length; i++) {
            bladeRefs.current[i]?.setAttribute('transform', val);
          }
        },
        onComplete: () => {
          if (cancelled) return;
          setPhase('done');
          onComplete?.();
        },
      });
    }, 480);

    return () => {
      cancelled = true;
      window.clearTimeout(openTimer);
      bladeControls?.stop();
    };
  }, [prefersReducedMotion, onRevealStart, onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="shutter-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.16, ease: 'easeOut' } }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          aria-hidden="true"
        >
          {/* 6-Blade Mechanical Hexagonal Camera Iris (stays solid opaque as blades physically part open) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <svg
              viewBox="-500 -500 1000 1000"
              preserveAspectRatio="xMidYMid slice"
              className="h-[145vmax] w-[145vmax] shrink-0"
            >
              {BLADE_ANGLES.map((angleDeg, idx) => (
                <g key={angleDeg} transform={`rotate(${angleDeg})`}>
                  <g transform="translate(660, 0)">
                    <g
                      ref={(el) => {
                        bladeRefs.current[idx] = el;
                      }}
                      transform="rotate(0)"
                    >
                      <polygon
                        points="-1520,0 0,0 440,620 -210,1180 -1520,950"
                        fill={BLADE_FILLS[idx]}
                        stroke="#C6A66B"
                        strokeOpacity="0.52"
                        strokeWidth="1.8"
                      />
                    </g>
                  </g>
                </g>
              ))}
            </svg>
          </div>

          {/* Viewfinder Corner Framing Brackets */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={
              phase === 'opening'
                ? { opacity: 0, scale: 1.24 }
                : { opacity: 0.78, scale: 1 }
            }
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-6 sm:inset-12"
          >
            <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-[#C6A66B]/70 sm:h-7 sm:w-7" />
            <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-[#C6A66B]/70 sm:h-7 sm:w-7" />
            <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#C6A66B]/70 sm:h-7 sm:w-7" />
            <span className="absolute right-0 bottom-0 h-5 w-5 border-r border-b border-[#C6A66B]/70 sm:h-7 sm:w-7" />
          </motion.div>

          {/* Subtle Champagne aperture dial ring */}
          <motion.svg
            viewBox="0 0 240 240"
            initial={{ scale: 0.88, rotate: -18, opacity: 0 }}
            animate={
              phase === 'opening'
                ? { scale: 2.35, rotate: 28, opacity: 0 }
                : { scale: 1, rotate: 0, opacity: 0.85 }
            }
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-64 w-64 text-[#C6A66B]/45 sm:h-88 sm:w-88"
            fill="none"
          >
            <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="0.75" />
            <circle
              cx="120"
              cy="120"
              r="84"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeDasharray="3 6"
            />
          </motion.svg>

          {/* Anchored Swirling 35mm Filmstrip gliding smoothly from bottom */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={
              phase === 'opening' ? { opacity: 0, y: 36 } : { opacity: 0.94, y: 0 }
            }
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center"
          >
            <OxygenFilmstrip className="w-44 sm:w-56" />
          </motion.div>

          {/* Central Transparent White Oxygen Logo with Horizon Line */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={
              phase === 'opening'
                ? { opacity: 0, y: -4, scale: 1.06 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center px-6"
          >
            <OxygenLogo showTagline className="h-16 w-auto sm:h-24" />
            <motion.span
              initial={{ scaleX: 0, opacity: 0 }}
              animate={
                phase === 'opening'
                  ? { scaleX: 1.4, opacity: 0 }
                  : { scaleX: 1, opacity: 0.78 }
              }
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 block h-px w-36 bg-gradient-to-r from-transparent via-[#C6A66B] to-transparent sm:w-48"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
