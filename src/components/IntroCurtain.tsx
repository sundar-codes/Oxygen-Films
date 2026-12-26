import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { OxygenFilmstrip, OxygenLogo } from './OxygenLogo';

interface IntroCurtainProps {
  onRevealStart?: () => void;
  onComplete?: () => void;
}

/**
 * Signature Camera Aperture Reveal:
 * - Plays cleanly on homepage load & page reload (respects prefers-reduced-motion)
 * - Displays original white OXYGEN logo & swirling film-strip on Forest Green (#075B43 / #12382E)
 * - Rotates & dilates the iris ring while smoothly unveiling the Hero photograph behind it
 */
export const IntroCurtain: React.FC<IntroCurtainProps> = ({
  onRevealStart,
  onComplete,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>(() =>
    prefersReducedMotion ? 'done' : 'closed'
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase('done');
      onRevealStart?.();
      onComplete?.();
      return;
    }

    const openTimer = window.setTimeout(() => {
      setPhase('opening');
      onRevealStart?.();
    }, 420);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 1180);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion, onRevealStart, onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="shutter-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.38, ease: 'easeOut' } }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          aria-hidden="true"
        >
          {/* Forest Green iris surround opening smoothly from center */}
          <motion.div
            initial={{ opacity: 1, scale: 1, clipPath: 'circle(100% at 50% 50%)' }}
            animate={
              phase === 'opening'
                ? { opacity: 0, scale: 1.06 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.76, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: 'radial-gradient(circle at 50% 42%, #075B43 0%, #12382E 78%)',
            }}
            className="relative flex h-full w-full items-center justify-center"
          >
            <div className="film-grain pointer-events-none absolute inset-0 opacity-35" />

            {/* Rotating champagne-gold aperture shutter ring */}
            <motion.svg
              viewBox="0 0 240 240"
              initial={{ scale: 0.92, rotate: 0, opacity: 0.55 }}
              animate={
                phase === 'opening'
                  ? { scale: 1.9, rotate: 34, opacity: 0 }
                  : { scale: 1, rotate: 8, opacity: 0.85 }
              }
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              className="h-64 w-64 text-[#C6A66B]/30 sm:h-88 sm:w-88"
              fill="none"
            >
              <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="0.75" />
              <circle cx="120" cy="120" r="82" stroke="currentColor" strokeWidth="0.55" strokeDasharray="4 6" />
              <circle cx="120" cy="120" r="56" stroke="#F3EBDD" strokeOpacity="0.16" strokeWidth="0.5" />
            </motion.svg>

            {/* Anchored swirling 35mm film-strip artwork bottom center */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={
                phase === 'opening' ? { opacity: 0, y: 24 } : { opacity: 0.94, y: 0 }
              }
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 flex justify-center"
            >
              <OxygenFilmstrip className="w-44 sm:w-56" />
            </motion.div>
          </motion.div>

          {/* Centered transparent white Oxygen Aperture Logo lockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={
              phase === 'opening'
                ? { opacity: 0, scale: 1.04 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute z-10 px-6"
          >
            <OxygenLogo showTagline className="h-16 w-auto sm:h-24" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
