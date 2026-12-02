import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import { HERO_FRAMES, STUDIO_INFO } from '../data/oxygenData';

export const Hero: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], ['0%', '12%']);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0.25]);

  useEffect(() => {
    if (prefersReducedMotion || HERO_FRAMES.length <= 1) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_FRAMES.length);
    }, 5600);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const currentFrame = HERO_FRAMES[activeIndex] ?? HERO_FRAMES[0];

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#0B0B0D] text-[#F4F0E8]"
    >
      {currentFrame && (
        <motion.div
          style={prefersReducedMotion ? undefined : { y: parallaxY }}
          className="pointer-events-none absolute inset-0 scale-105"
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={currentFrame.src}
              src={currentFrame.src}
              alt={currentFrame.alt}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1.0 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.25, ease: 'easeInOut' },
                scale: { duration: 6.2, ease: 'easeOut' },
              }}
              style={
                {
                  '--hero-obj-mobile': currentFrame.mobileObjectPosition,
                  '--hero-obj-desktop': currentFrame.objectPosition,
                } as React.CSSProperties
              }
              className="absolute inset-0 h-full w-full object-cover [object-position:var(--hero-obj-mobile)] md:[object-position:var(--hero-obj-desktop)]"
              fetchPriority="high"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0D]/68 via-[#0B0B0D]/28 to-[#0B0B0D]/92" />
          <div className="film-grain pointer-events-none absolute inset-0 opacity-25" />
        </motion.div>
      )}

      <div className="pointer-events-none absolute inset-x-5 top-24 bottom-6 hidden border border-[#C5A477]/15 sm:inset-x-10 sm:block" />

      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pt-28 pb-11 sm:px-10 sm:pb-14"
      >
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 flex items-center gap-3 font-sans text-[11px] tracking-[0.26em] text-[#C5A477] uppercase"
            >
              <span className="inline-block h-px w-8 bg-[#C5A477]/70" />
              Coimbatore · Directed by {STUDIO_INFO.owner}
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl font-serif text-4xl leading-[1.06] font-normal tracking-[-0.01em] text-[#F4F0E8] sm:text-6xl lg:text-[4.65rem]"
            >
              {STUDIO_INFO.heroHeadline}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-xl font-sans text-sm leading-relaxed font-light tracking-wide text-[#F4F0E8]/85 sm:text-base"
            >
              {STUDIO_INFO.heroSubheadline}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#collections"
                className="inline-flex items-center gap-3 border border-[#C5A477] bg-[#C5A477] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.22em] text-[#0B0B0D] uppercase transition-all duration-300 hover:border-[#F4F0E8] hover:bg-[#F4F0E8]"
              >
                Explore Collections
              </a>
              <a
                href="#films"
                className="inline-flex items-center gap-3 border border-[#F4F0E8]/40 bg-[#0B0B0D]/45 px-7 py-3.5 font-sans text-xs font-medium tracking-[0.22em] text-[#F4F0E8] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#C5A477] hover:text-[#C5A477]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch Films
              </a>
            </motion.div>
          </div>

          <div className="flex items-end justify-between lg:col-span-4 lg:flex-col lg:items-end lg:gap-7">
            <div className="flex flex-col items-start gap-2.5 lg:items-end">
              {currentFrame && (
                <span className="font-sans text-[10px] tracking-[0.24em] text-[#C5A477] uppercase">
                  {currentFrame.caption}
                </span>
              )}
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
                        ? 'w-10 bg-[#C5A477]'
                        : 'w-4 bg-[#F4F0E8]/35 hover:bg-[#F4F0E8]/70'
                    }`}
                  />
                ))}
              </div>
            </div>

            <a
              href="#collections"
              aria-label="Scroll to Wedding Collections"
              className="group inline-flex items-center gap-2.5 font-sans text-[10px] tracking-[0.26em] text-[#8C8982] uppercase transition-colors hover:text-[#C5A477]"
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
