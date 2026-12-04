import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Film, Play } from 'lucide-react';
import type { DriveFilm } from '../data/driveManifest';

interface FilmFolderCardProps {
  films: DriveFilm[];
  onOpenFilmsPage: () => void;
  onOpenFilm: (film: DriveFilm) => void;
}

export const FilmFolderCard: React.FC<FilmFolderCardProps> = ({
  films,
  onOpenFilmsPage,
  onOpenFilm,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);
  const inView = useInView(cardRef, { amount: 0.18 });
  const [hovered, setHovered] = useState(false);
  const [filmIdx, setFilmIdx] = useState(0);

  const total = films.length;

  useEffect(() => {
    if (prefersReducedMotion || !inView || total <= 1) return;
    const timer = window.setInterval(() => {
      setFilmIdx((prev) => (prev + 1) % total);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, inView, total]);

  const handleMouseEnter = () => {
    setHovered(true);
    if (!prefersReducedMotion && total > 1) {
      setFilmIdx((prev) => (prev + 1) % total);
    }
  };

  if (total === 0) return null;

  const activeFilm = films[filmIdx] ?? films[0];
  const backLeftFilm = films[(filmIdx + 1) % total] ?? activeFilm;
  const backRightFilm = films[(filmIdx + 2) % total] ?? activeFilm;

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReducedMotion ? false : { opacity: 0.94, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setHovered(false)}
      className="group relative pt-5"
    >
      {/* Folder Top Tab displaying accurate multi-video count */}
      <div className="relative z-0 flex items-end justify-between pl-2 pr-3">
        <a
          href="/films"
          onClick={(e) => {
            e.preventDefault();
            onOpenFilmsPage();
          }}
          className="inline-flex items-center gap-1.5 rounded-t-2xl border border-b-0 border-[#D7D5CC]/20 bg-[#181A1D] px-3.5 py-1.5 transition-colors hover:border-[#858E7C]/60"
        >
          <Film className="h-3.5 w-3.5 text-[#858E7C]" strokeWidth={1.7} />
          <span className="font-sans text-[10px] font-medium tracking-[0.16em] text-[#F1F0EA] uppercase tabular-nums">
            {total} films to explore
          </span>
        </a>

        <span className="hidden pb-1.5 font-sans text-[10px] tracking-[0.18em] text-[#777872] uppercase sm:inline">
          Cinema Collection
        </span>
      </div>

      {/* Layered Physical Film Folder */}
      <div className="relative z-10 rounded-3xl border border-[#D7D5CC]/18 bg-[#181A1D] p-3.5 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.65)] transition-colors duration-300 group-hover:border-[#858E7C]/65 sm:p-5">
        {/* CLICK TARGET A: Main Layered Film Folder Stage -> Navigates to dedicated /films page */}
        <a
          href="/films"
          onClick={(e) => {
            e.preventDefault();
            onOpenFilmsPage();
          }}
          aria-label={`View all ${total} films in the Oxygen Films Cinema page`}
          className="block w-full text-left focus-visible:outline-none"
        >
          <div className="relative mx-auto w-full px-2 pt-2.5 pb-1 sm:px-3.5">
            {/* Layered Back Frame 1 */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-4 top-0.5 z-0 aspect-video overflow-hidden rounded-2xl border border-[#D7D5CC]/20 bg-[#22252A] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered
                  ? '-translate-x-2.5 -translate-y-2 -rotate-2 opacity-90'
                  : '-translate-x-1 -translate-y-0.5 -rotate-1 opacity-70'
              }`}
            >
              <img
                src={backLeftFilm.poster}
                alt=""
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover opacity-55"
              />
            </div>

            {/* Layered Back Frame 2 */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-4 top-0.5 z-0 aspect-video overflow-hidden rounded-2xl border border-[#D7D5CC]/20 bg-[#1E2126] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered
                  ? 'translate-x-2.5 -translate-y-1.5 rotate-2 opacity-90'
                  : 'translate-x-1 rotate-1 opacity-75'
              }`}
            >
              <img
                src={backRightFilm.poster}
                alt=""
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover opacity-60"
              />
            </div>

            {/* Front Active Film Preview Poster — never autoplays with sound */}
            <div className="relative z-10 aspect-video w-full overflow-hidden rounded-2xl border border-[#D7D5CC]/18 bg-[#111315] shadow-[0_14px_32px_rgba(0,0,0,0.5)]">
              <AnimatePresence mode="sync">
                <motion.img
                  key={activeFilm.id}
                  src={activeFilm.poster}
                  alt={`${activeFilm.title} — ${activeFilm.category} preview by Oxygen Films`}
                  loading="lazy"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: 'easeInOut' }}
                  className="absolute inset-0 h-full w-full select-none object-cover"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111315]/85 via-[#111315]/20 to-transparent" />

              {/* Elegant Centered Play Indicator + View Films cue */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2.5">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F1F0EA]/75 bg-[#111315]/60 text-[#F1F0EA] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#F1F0EA] group-hover:bg-[#F1F0EA] group-hover:text-[#111315]">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
                <span className="rounded-full border border-[#D7D5CC]/30 bg-[#111315]/75 px-3 py-1 font-sans text-[10px] tracking-[0.18em] text-[#F1F0EA] uppercase backdrop-blur-sm">
                  View Films · {total}
                </span>
              </div>

              {/* Position indicator bars */}
              <div
                className="pointer-events-none absolute inset-x-4 bottom-2.5 flex items-center gap-1"
                aria-hidden="true"
              >
                {films.slice(0, Math.min(total, 6)).map((item, idx) => {
                  const active = filmIdx % Math.min(total, 6) === idx;
                  return (
                    <span
                      key={item.id}
                      className={`h-[2px] rounded-full transition-all duration-300 ${
                        active ? 'w-5 bg-[#F1F0EA]' : 'w-2 bg-[#D7D5CC]/35'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </a>

        {/* CLICK TARGET B: Currently Previewed Film Title + Arrow -> Plays that exact video */}
        <button
          type="button"
          onClick={() => onOpenFilm(activeFilm)}
          aria-label={`Play ${activeFilm.title} in cinema player`}
          className="group/play mt-3 flex w-full min-w-0 items-center justify-between gap-2.5 rounded-2xl border border-[#D7D5CC]/16 bg-[#111315]/95 px-3.5 py-3 text-left transition-all duration-250 hover:border-[#858E7C] hover:bg-[#111315] sm:gap-3 sm:px-4 sm:py-3.5"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate font-sans text-[9px] tracking-[0.16em] text-[#858E7C] uppercase sm:text-[10px]">
              Now previewing · {activeFilm.category} · {String(filmIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
            <h3 className="mt-1 line-clamp-2 font-serif text-lg leading-snug font-normal text-[#F1F0EA] transition-colors group-hover/play:text-[#D7D5CC] sm:truncate sm:text-2xl">
              {activeFilm.title}
            </h3>
          </div>

          <span className="flex shrink-0 items-center gap-2">
            <span className="hidden font-sans text-[10px] tracking-[0.14em] text-[#D7D5CC] uppercase transition-colors group-hover/play:text-[#F1F0EA] sm:inline">
              Play film
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D7D5CC]/25 text-[#F1F0EA] transition-all duration-250 group-hover/play:border-[#F1F0EA] group-hover/play:bg-[#F1F0EA] group-hover/play:text-[#111315]">
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-250 group-hover/play:translate-x-0.5 group-hover/play:-translate-y-0.5"
                strokeWidth={1.7}
              />
            </span>
          </span>
        </button>
      </div>
    </motion.article>
  );
};
