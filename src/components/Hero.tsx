import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import { HERO_FRAMES, STUDIO_INFO } from '../data/oxygenData';
import { OxygenLogo } from './OxygenLogo';

export const Hero: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], ['0%', '14%']);
  const contentOpacity = useTransform(scrollY, [0, 480], [1, 0.25]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_FRAMES.length);
    }, 6200);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const currentFrame = HERO_FRAMES[activeIndex];

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#103B2E] text-[#F7F0DF]"
    >
      {/* Parallax & slow cinema Ken Burns image stage */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxY }}
        className="pointer-events-none absolute inset-0 scale-105"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={currentFrame.src}
            src={currentFrame.src}
            alt={currentFrame.alt}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.4, ease: 'easeInOut' },
              scale: { duration: 7.2, ease: 'easeOut' },
            }}
            style={{ objectPosition: currentFrame.objectPosition }}
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />
        </AnimatePresence>

        {/* Layered atmospheric emerald & charcoal scrims */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#103B2E]/60 via-[#252923]/30 to-[#103B2E]/92" />
        <div className="film-grain pointer-events-none absolute inset-0 opacity-35" />
      </motion.div>

      {/* Delicate neoclassical corner registration ticks */}
      <div className="pointer-events-none absolute inset-x-5 top-24 bottom-6 hidden border border-[#B69A62]/15 sm:inset-x-10 sm:block" />

      {/* Foreground editorial content */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pt-32 pb-12 sm:px-10 sm:pb-16"
      >
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex items-center gap-4"
            >
              <OxygenLogo variant="seal" className="h-14 w-14 rounded-full shadow-lg sm:h-16 sm:w-16" />
              <div className="h-px w-10 bg-[#B69A62]/70" />
              <span className="font-sans text-[11px] tracking-[0.26em] text-[#F7F0DF]/85 uppercase">
                Coimbatore · By {STUDIO_INFO.owner}
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl font-serif text-4xl leading-[1.06] font-normal tracking-[-0.01em] text-[#F7F0DF] sm:text-6xl lg:text-[4.75rem]"
            >
              {STUDIO_INFO.heroHeadline}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl font-sans text-sm leading-relaxed font-light tracking-wide text-[#F7F0DF]/85 sm:text-base"
            >
              {STUDIO_INFO.heroSubheadline}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#films"
                className="inline-flex items-center gap-3 border border-[#B69A62] bg-[#B69A62] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.22em] text-[#103B2E] uppercase transition-all duration-300 hover:bg-[#F7F0DF] hover:border-[#F7F0DF]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch Films
              </a>
              <a
                href="#stories"
                className="inline-flex items-center gap-3 border border-[#F7F0DF]/40 bg-[#103B2E]/35 px-7 py-3.5 font-sans text-xs font-medium tracking-[0.22em] text-[#F7F0DF] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#B69A62] hover:text-[#B69A62]"
              >
                Explore Stories
              </a>
            </motion.div>
          </div>

          {/* Right column: frame switcher & scroll cue */}
          <div className="flex items-end justify-between lg:col-span-4 lg:flex-col lg:items-end lg:gap-8">
            <div className="flex flex-col items-start gap-2.5 lg:items-end">
              <span className="font-sans text-[10px] tracking-[0.24em] text-[#B69A62] uppercase">
                {currentFrame.caption}
              </span>
              <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero showcase frames">
                {HERO_FRAMES.map((frame, i) => (
                  <button
                    key={frame.src}
                    type="button"
                    role="tab"
                    aria-selected={i === activeIndex}
                    aria-label={`View hero frame ${i + 1}`}
                    onClick={() => setActiveIndex(i)}
                    className={`h-1 transition-all duration-500 ${
                      i === activeIndex
                        ? 'w-10 bg-[#B69A62]'
                        : 'w-4 bg-[#F7F0DF]/35 hover:bg-[#F7F0DF]/70'
                    }`}
                  />
                ))}
              </div>
            </div>

            <a
              href="#stories"
              aria-label="Scroll to Featured Stories"
              className="group inline-flex items-center gap-2.5 font-sans text-[10px] tracking-[0.26em] text-[#F7F0DF]/70 uppercase transition-colors hover:text-[#B69A62]"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
