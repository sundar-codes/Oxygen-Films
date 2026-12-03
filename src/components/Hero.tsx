import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { HERO_FRAMES, STUDIO_INFO } from '../data/oxygenData';

interface HeroProps {
  introReady?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ introReady = true }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], ['0%', '10%']);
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
      className="relative flex w-full flex-col justify-between overflow-hidden bg-[#0B0B0D] text-[#F4F0E8] lg:min-h-[100svh] lg:justify-end"
    >
      {/* MOBILE & TABLET PORTRAIT COMPOSITION (< lg): Uncropped 3:2 cinema frame above text so faces & wedding outfits are 100% visible */}
      <div className="px-4 pt-22 sm:px-10 sm:pt-24 lg:hidden">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-[#C5A477]/25 bg-[#131316] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
          {currentFrame && (
            <AnimatePresence mode="sync">
              <motion.img
                key={`mobile-${currentFrame.src}`}
                src={currentFrame.src}
                alt={currentFrame.alt}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                className="absolute inset-0 h-full w-full select-none object-contain"
                fetchPriority="high"
              />
            </AnimatePresence>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0B0B0D]/70 to-transparent" />
          {currentFrame && (
            <span className="pointer-events-none absolute bottom-2.5 left-3.5 font-sans text-[10px] tracking-[0.2em] text-[#C5A477] uppercase">
              {currentFrame.caption}
            </span>
          )}
        </div>
      </div>

      {/* DESKTOP COMPOSITION (lg+): Full-bleed widescreen hero with subtle scroll parallax */}
      {currentFrame && (
        <motion.div
          style={prefersReducedMotion ? undefined : { y: parallaxY }}
          className="pointer-events-none absolute inset-0 hidden scale-105 lg:block"
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={`desktop-${currentFrame.src}`}
              src={currentFrame.src}
              alt={currentFrame.alt}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1.0 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.25, ease: 'easeInOut' },
                scale: { duration: 6.2, ease: 'easeOut' },
              }}
              style={{ objectPosition: currentFrame.objectPosition }}
              className="absolute inset-0 h-full w-full select-none object-cover"
              fetchPriority="high"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0D]/68 via-[#0B0B0D]/24 to-[#0B0B0D]/92" />
          <div className="film-grain pointer-events-none absolute inset-0 opacity-25" />
        </motion.div>
      )}

      {/* Subtle frame accent on desktop */}
      <div className="pointer-events-none absolute inset-x-10 top-24 bottom-6 hidden rounded-3xl border border-[#C5A477]/15 lg:block" />

      {/* Editorial typography & rounded pill CTAs */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pt-6 pb-10 sm:px-10 lg:pt-28 lg:pb-14"
      >
        <div className="grid items-end gap-6 md:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: introReady ? 1 : 0 }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="mb-3 flex items-center gap-3 font-sans text-[11px] tracking-[0.24em] text-[#C5A477] uppercase"
            >
              <span className="inline-block h-px w-7 bg-[#C5A477]/70" />
              OXYGEN Films · Directed by {STUDIO_INFO.owner}
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : 14 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl font-serif text-[2.35rem] leading-[1.08] font-normal tracking-[-0.01em] text-[#F4F0E8] sm:text-5xl md:text-6xl lg:text-[4.65rem]"
            >
              {STUDIO_INFO.heroHeadline}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : 12 }}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 max-w-xl font-sans text-sm leading-relaxed font-light tracking-wide text-[#F4F0E8]/85 sm:text-base"
            >
              {STUDIO_INFO.heroSubheadline}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : 10 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#collections"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#C5A477] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.2em] text-[#0B0B0D] uppercase transition-all duration-300 hover:bg-[#F4F0E8] active:scale-[0.98]"
              >
                <span>Explore Collections</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#films"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#F4F0E8]/30 bg-[#131316]/60 px-7 py-3.5 font-sans text-xs font-medium tracking-[0.2em] text-[#F4F0E8] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#C5A477] hover:text-[#C5A477] active:scale-[0.98]"
              >
                <Play className="h-3.5 w-3.5 fill-current transition-transform duration-300 group-hover:scale-110" />
                <span>Watch Films</span>
              </a>
            </motion.div>
          </div>

          <div className="flex items-center justify-between pt-2 lg:col-span-4 lg:flex-col lg:items-end lg:gap-7">
            <div className="flex flex-col items-start gap-2.5 lg:items-end">
              {currentFrame && (
                <span className="hidden font-sans text-[10px] tracking-[0.24em] text-[#C5A477] uppercase lg:inline">
                  {currentFrame.caption}
                </span>
              )}
              <div className="flex items-center gap-2" role="tablist" aria-label="Hero showcase frames">
                {HERO_FRAMES.map((frame, i) => (
                  <button
                    key={frame.src}
                    type="button"
                    role="tab"
                    aria-selected={i === activeIndex}
                    aria-label={`View hero frame ${i + 1}`}
                    onClick={() => setActiveIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === activeIndex
                        ? 'w-9 bg-[#C5A477]'
                        : 'w-3 bg-[#F4F0E8]/35 hover:bg-[#F4F0E8]/70'
                    }`}
                  />
                ))}
              </div>
            </div>

            <a
              href="#collections"
              aria-label="Scroll to Wedding Collections"
              className="group inline-flex items-center gap-2 rounded-full border border-[#F4F0E8]/15 px-3.5 py-2 font-sans text-[10px] tracking-[0.24em] text-[#8C8982] uppercase transition-colors hover:border-[#C5A477]/50 hover:text-[#C5A477]"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
