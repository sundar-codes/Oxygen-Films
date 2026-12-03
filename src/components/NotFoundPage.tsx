import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass } from 'lucide-react';
import { OxygenLogo } from './OxygenLogo';

interface NotFoundPageProps {
  onReturnHome: () => void;
  onBrowseCollections?: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onReturnHome,
  onBrowseCollections,
}) => {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#0B0B0D] px-6 py-28 text-[#F4F0E8]"
    >
      {/* Subtle ambient champagne vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(197, 164, 119, 0.14) 0%, rgba(11, 11, 13, 0) 62%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-xl text-center"
      >
        <div className="mx-auto mb-7 inline-flex items-center justify-center opacity-90">
          <OxygenLogo tone="ivory" showTagline={false} className="h-10 w-auto" />
        </div>

        <p className="font-sans text-[11px] tracking-[0.28em] text-[#C5A477] uppercase">
          Frame 404 · Unavailable
        </p>

        <h1
          id="not-found-heading"
          className="mt-4 font-serif text-4xl leading-[1.1] font-normal text-[#F4F0E8] sm:text-5xl"
        >
          This page could not be found.
        </h1>

        <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed font-light text-[#8C8982] sm:text-base">
          The story or address you requested is unavailable. Return to the main showcase or explore
          our wedding collections below.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <motion.button
            type="button"
            onClick={onReturnHome}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#C5A477] bg-[#C5A477] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.18em] text-[#0B0B0D] uppercase transition-colors hover:bg-[#F4F0E8] hover:border-[#F4F0E8] sm:w-auto"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={1.7}
            />
            <span>Return Home</span>
          </motion.button>

          {onBrowseCollections && (
            <motion.button
              type="button"
              onClick={onBrowseCollections}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#F4F0E8]/30 bg-transparent px-7 py-3.5 font-sans text-xs font-medium tracking-[0.18em] text-[#F4F0E8] uppercase transition-colors hover:border-[#C5A477] hover:text-[#C5A477] sm:w-auto"
            >
              <Compass
                className="h-4 w-4 text-[#C5A477] transition-transform duration-300 group-hover:rotate-45"
                strokeWidth={1.7}
              />
              <span>View Collections</span>
            </motion.button>
          )}
        </div>
      </motion.div>
    </section>
  );
};
