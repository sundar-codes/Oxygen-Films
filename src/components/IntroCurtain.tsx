import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { OxygenFilmstrip, OxygenLogo } from './OxygenLogo';

interface IntroCurtainProps {
  onRevealStart?: () => void;
  onComplete?: () => void;
}

const SESSION_KEY = 'oxygen_shutter_seen';

/**
 * Signature Camera Aperture Reveal:
 * - Plays once per browser session (respects prefers-reduced-motion)
 * - Displays original white OXYGEN aperture logo & swirling film-strip on Forest Green (#075B43 / #12382E)
 * - Expands outward smoothly to reveal the Hero photograph underneath
 */
export const IntroCurtain: React.FC<IntroCurtainProps> = ({
  onRevealStart,
  onComplete,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') return 'done';
    } catch {
      // Ignore storage access restriction
    }
    return 'closed';
  });

  useEffect(() => {
    if (prefersReducedMotion || phase === 'done') {
      setPhase('done');
      onRevealStart?.();
      onComplete?.();
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }

    const openTimer = window.setTimeout(() => {
      setPhase('opening');
      onRevealStart?.();
    }, 320);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 1050);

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
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          aria-hidden="true"
        >
          {/* Forest Green studio surround echoing the official Oxygen brand identity */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={
              phase === 'opening'
                ? { opacity: 0, scale: 1.08 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: 'radial-gradient(circle at 50% 42%, #075B43 0%, #12382E 78%)',
            }}
            className="relative flex h-full w-full items-center justify-center"
          >
            <div className="film-grain pointer-events-none absolute inset-0 opacity-35" />

            {/* Subtle warm champagne-ivory iris ring */}
            <svg
              viewBox="0 0 240 240"
              className="h-64 w-64 text-[#C6A66B]/22 sm:h-88 sm:w-88"
              fill="none"
            >
              <circle cx="120" cy="120" r="106" stroke="currentColor" strokeWidth="0.7" />
              <circle cx="120" cy="120" r="80" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 6" />
            </svg>

            {/* Anchored swirling 35mm film-strip artwork bottom center */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={
                phase === 'opening' ? { opacity: 0, y: 20 } : { opacity: 0.92, y: 0 }
              }
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 flex justify-center"
            >
              <OxygenFilmstrip className="w-44 sm:w-56" />
            </motion.div>
          </motion.div>

          {/* Centered transparent white Oxygen Aperture Logo lockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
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
