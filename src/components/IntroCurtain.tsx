import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface IntroCurtainProps {
  onComplete?: () => void;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete?.();
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1450);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#103B2E] text-[#F7F0DF]"
          aria-hidden="true"
        >
          {/* Subtle gold framing border */}
          <div className="pointer-events-none absolute inset-4 border border-[#B69A62]/20 sm:inset-7" />

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="flex flex-col items-center gap-5"
          >
            {/* Rotating 6-blade aperture motif */}
            <motion.svg
              viewBox="0 0 96 96"
              className="h-16 w-16 text-[#B69A62]"
              fill="none"
              initial={{ rotate: -45, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <circle cx="48" cy="48" r="42" stroke="#B69A62" strokeWidth="1.2" strokeOpacity="0.45" />
              <circle cx="48" cy="48" r="32" stroke="#F7F0DF" strokeWidth="2.4" />
              <polygon
                points="48,29 64.5,38.5 64.5,57.5 48,67 31.5,57.5 31.5,38.5"
                stroke="#B69A62"
                strokeWidth="1.4"
              />
              <line x1="20" y1="36" x2="48" y2="29" stroke="#F7F0DF" strokeWidth="1.4" />
              <line x1="51" y1="17" x2="64.5" y2="38.5" stroke="#F7F0DF" strokeWidth="1.4" />
              <line x1="78" y1="40" x2="64.5" y2="57.5" stroke="#F7F0DF" strokeWidth="1.4" />
              <line x1="74" y1="65" x2="48" y2="67" stroke="#F7F0DF" strokeWidth="1.4" />
              <line x1="42" y1="78" x2="31.5" y2="57.5" stroke="#F7F0DF" strokeWidth="1.4" />
              <line x1="18" y1="56" x2="31.5" y2="38.5" stroke="#F7F0DF" strokeWidth="1.4" />
            </motion.svg>

            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.5em' }}
                animate={{ opacity: 1, letterSpacing: '0.35em' }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="font-display text-2xl font-medium text-[#F7F0DF] sm:text-3xl"
              >
                OXYGEN
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.75 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-2 font-sans text-[10px] tracking-[0.34em] text-[#B69A62]"
              >
                WEDDINGS · FILMS · STORIES
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
