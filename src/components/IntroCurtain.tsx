import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { OxygenLogo } from './OxygenLogo';

interface IntroCurtainProps {
  onRevealStart?: () => void;
  onComplete?: () => void;
}

const SESSION_KEY = 'oxygen_shutter_seen';

/**
 * Signature Camera Shutter Reveal:
 * - Plays once per browser session (respects prefers-reduced-motion)
 * - Displays OXYGEN aperture logo on Midnight Black (#0B0B0D)
 * - Dilates a 6-blade iris & circular clip-path outward to reveal the actual Hero photograph underneath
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
    }, 450);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 1350);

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
          {/* Expanding circular aperture curtain revealing Hero directly behind it */}
          <motion.div
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            animate={{
              clipPath:
                phase === 'opening'
                  ? 'circle(125% at 50% 50%)'
                  : 'circle(0% at 50% 50%)',
            }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.25, 1] }}
            className="absolute inset-0"
          />

          {/* Deep Charcoal shutter surround with rotating 6-blade iris opening */}
          <motion.div
            initial={{ opacity: 1, scale: 1, rotate: 0 }}
            animate={
              phase === 'opening'
                ? { opacity: 0, scale: 2.35, rotate: 42 }
                : { opacity: 1, scale: 1, rotate: 0 }
            }
            transition={{ duration: 0.92, ease: [0.65, 0, 0.25, 1] }}
            className="relative flex h-[220vmax] w-[220vmax] items-center justify-center bg-[#111315]"
          >
            {/* Understated Stone Grey aperture ring */}
            <svg
              viewBox="0 0 200 200"
              className="h-64 w-64 text-[#D7D5CC]/25 sm:h-80 sm:w-80"
              fill="none"
            >
              <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="0.7" />
              <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 5" />
            </svg>
          </motion.div>

          {/* Centered Oxygen Aperture Logo fading cleanly as shutter opens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={
              phase === 'opening'
                ? { opacity: 0, scale: 1.05 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute z-10 px-6"
          >
            <OxygenLogo
              tone="ivory"
              showTagline
              showFilmstrip
              className="h-24 w-auto sm:h-28"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
