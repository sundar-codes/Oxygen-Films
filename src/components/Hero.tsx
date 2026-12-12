import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { HERO_FRAMES, MOBILE_HERO_FRAMES, STUDIO_INFO } from '../data/oxygenData';

interface HeroProps {
  introReady?: boolean;
  onNavigate: (path: string) => void;
  onScrollNext?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  introReady = true,
  onNavigate,
  onScrollNext,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLandscapeLayout, setIsLandscapeLayout] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px), (min-width: 768px) and (orientation: landscape)')
          .matches
      : false
  );
  const [failedHeroSrcs, setFailedHeroSrcs] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 720], ['0%', '8%']);
  const contentOpacity = useTransform(scrollY, [0, 520], [1, 0.25]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia(
      '(min-width: 1024px), (min-width: 768px) and (orientation: landscape)'
    );
    const sync = () => setIsLandscapeLayout(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const mobileCount = MOBILE_HERO_FRAMES.length || HERO_FRAMES.length;
  const desktopCount = HERO_FRAMES.length;
  const desktopFrame = HERO_FRAMES[activeIndex % desktopCount] ?? HERO_FRAMES[0];
  const mobileFrame =
    MOBILE_HERO_FRAMES[activeIndex % mobileCount] ?? desktopFrame;

  const indicatorCount = Math.min(desktopCount, mobileCount) || 4;

  useEffect(() => {
    if (prefersReducedMotion || indicatorCount <= 1) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % Math.max(desktopCount, mobileCount));
    }, 5400);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, indicatorCount, desktopCount, mobileCount]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#111315] text-[#F1F0EA]"
    >
      {/* PORTRAIT MOBILE & PORTRAIT TABLET: Immersive vertical portrait photography */}
      {!isLandscapeLayout && mobileFrame && (
        <div className="pointer-events-none absolute inset-0">
          {!failedHeroSrcs[mobileFrame.thumbSrc] && (
            <AnimatePresence mode="sync">
              <motion.img
                key={`mob-${mobileFrame.thumbSrc}`}
                src={mobileFrame.thumbSrc}
                srcSet={`${mobileFrame.thumbSrc} 720w, ${mobileFrame.src} 1680w`}
                sizes="100vw"
                alt={mobileFrame.alt}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                onError={() =>
                  setFailedHeroSrcs((prev) => ({ ...prev, [mobileFrame.thumbSrc]: true }))
                }
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                style={{ objectPosition: mobileFrame.objectPosition }}
                className="protected-media absolute inset-0 h-full w-full object-cover"
                decoding="async"
                fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
              />
            </AnimatePresence>
          )}

          {/* Top scrim only for clean navbar readability */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#111315]/55 to-transparent" />
          {/* Bottom atmospheric fade below subjects so typography rests cleanly */}
          <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#111315] via-[#111315]/68 to-transparent" />
        </div>
      )}

      {/* LANDSCAPE TABLET, LAPTOP & DESKTOP: Widescreen horizontal composition */}
      {isLandscapeLayout && desktopFrame && (
        <motion.div
          style={prefersReducedMotion ? undefined : { y: parallaxY }}
          className="pointer-events-none absolute inset-0 scale-105"
        >
          {!failedHeroSrcs[desktopFrame.src] && (
            <AnimatePresence mode="sync">
              <motion.img
                key={`desk-${desktopFrame.src}`}
                src={desktopFrame.src}
                alt={desktopFrame.alt}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                onError={() =>
                  setFailedHeroSrcs((prev) => ({ ...prev, [desktopFrame.src]: true }))
                }
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 1.15, ease: 'easeInOut' },
                  scale: { duration: 6.4, ease: 'easeOut' },
                }}
                style={{ objectPosition: desktopFrame.objectPosition }}
                className="protected-media absolute inset-0 h-full w-full object-cover"
                decoding="async"
                fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
              />
            </AnimatePresence>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/88 via-[#111315]/20 to-[#111315]/48" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 18% 82%, rgba(17, 19, 21, 0.72) 0%, rgba(17, 19, 21, 0) 56%)',
            }}
          />
          <div className="film-grain pointer-events-none absolute inset-0 opacity-20" />
        </motion.div>
      )}

      {/* Editorial Foreground Composition */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pt-28 pb-9 sm:px-8 sm:pb-12 lg:px-10 lg:pb-14"
      >
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end lg:gap-10">
          <div className="max-w-2xl">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: introReady ? 1 : 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-3 flex items-center gap-3 font-sans text-[10px] tracking-[0.26em] text-[#D7D5CC] uppercase sm:text-[11px]"
            >
              <span className="inline-block h-px w-6 bg-[#858E7C]" />
              <span>Coimbatore · Wedding Photography &amp; Cinema</span>
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : 12 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[2.35rem] leading-[1.06] font-normal tracking-[-0.015em] text-[#F1F0EA] sm:text-5xl lg:text-[4.5rem]"
            >
              {STUDIO_INFO.heroHeadline}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : 10 }}
              transition={{ duration: 0.7, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 max-w-lg font-sans text-xs leading-relaxed font-light tracking-wide text-[#D7D5CC]/90 sm:text-sm lg:text-base"
            >
              {STUDIO_INFO.heroSubheadline}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : 8 }}
              transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href="/collections"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/collections');
                }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#F1F0EA] px-6 py-3 font-sans text-[11px] font-medium tracking-[0.18em] text-[#111315] uppercase transition-colors duration-300 hover:bg-[#D7D5CC] sm:px-7 sm:py-3.5 sm:text-xs"
              >
                <span>Explore Collections</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
              </a>

              <a
                href="/films"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/films');
                }}
                className="group inline-flex items-center gap-2 rounded-full border border-[#D7D5CC]/40 bg-[#111315]/45 px-5 py-3 font-sans text-[11px] font-medium tracking-[0.18em] text-[#F1F0EA] uppercase backdrop-blur-sm transition-colors duration-300 hover:border-[#F1F0EA] hover:bg-[#111315]/75 sm:px-6 sm:py-3.5 sm:text-xs"
              >
                <Play className="h-3 w-3 fill-current transition-transform duration-300 group-hover:scale-110 sm:h-3.5 sm:w-3.5" />
                <span>Explore Films</span>
              </a>
            </motion.div>
          </div>

          {/* Minimalist frame controls & scroll cue */}
          <div className="flex items-center justify-between gap-6 lg:flex-col lg:items-end">
            <div className="flex flex-col items-start gap-2 lg:items-end">
              <span className="hidden font-sans text-[10px] tracking-[0.22em] text-[#D7D5CC]/80 uppercase lg:inline">
                {desktopFrame?.caption}
              </span>
              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="Hero showcase frames"
              >
                {Array.from({ length: indicatorCount }).map((_, i) => {
                  const active = activeIndex % indicatorCount === i;
                  return (
                    <button
                      key={i}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`View showcase photograph ${i + 1}`}
                      onClick={() => setActiveIndex(i)}
                      className={`h-[3px] rounded-full transition-all duration-400 ${
                        active
                          ? 'w-8 bg-[#F1F0EA]'
                          : 'w-2.5 bg-[#D7D5CC]/40 hover:bg-[#D7D5CC]/80'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {onScrollNext && (
              <button
                type="button"
                onClick={onScrollNext}
                aria-label="Scroll to featured collections"
                className="group inline-flex items-center gap-2 font-sans text-[10px] tracking-[0.22em] text-[#D7D5CC]/80 uppercase transition-colors hover:text-[#F1F0EA]"
              >
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
