import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, Play, RefreshCw, X } from 'lucide-react';
import { DRIVE_FILMS, type DriveFilm } from '../data/driveManifest';

type FilmFilter = 'All Films' | DriveFilm['category'];
const FILM_FILTERS: FilmFilter[] = ['All Films', 'Wedding Films', 'Pre-Wedding', 'Engagement'];

export const FilmsSection: React.FC = () => {
  const [filter, setFilter] = useState<FilmFilter>('All Films');
  const [activeFilm, setActiveFilm] = useState<DriveFilm | null>(null);
  const [playerLoaded, setPlayerLoaded] = useState(false);
  const [playerKey, setPlayerKey] = useState(0);
  const [failedPosters, setFailedPosters] = useState<Record<string, boolean>>({});

  const visibleFilms = useMemo(() => {
    if (filter === 'All Films') return DRIVE_FILMS;
    return DRIVE_FILMS.filter((f) => f.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!activeFilm) return;
    setPlayerLoaded(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveFilm(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeFilm]);

  return (
    <section
      id="films"
      className="relative bg-[#0B0B0D] py-16 text-[#F4F0E8] sm:py-24"
      onContextMenu={(e) => {
        if ((e.target as HTMLElement)?.tagName === 'IMG') {
          e.preventDefault();
        }
      }}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Clean Editorial Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#C5A477]/25 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-xs tracking-[0.24em] text-[#C5A477] uppercase">
              Motion Stories · {DRIVE_FILMS.length} Curated Films
            </p>
            <h2 className="mt-2.5 font-serif text-4xl leading-[1.08] font-normal text-[#F4F0E8] sm:text-5xl">
              Wedding Films
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#8C8982]">
            Select any film story below to open an uninterrupted widescreen cinema screening.
          </p>
        </div>

        {/* Pill Category Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Filter cinematic films"
        >
          {FILM_FILTERS.map((tab) => {
            const active = filter === tab;
            return (
              <motion.button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                whileTap={{ scale: 0.96 }}
                className={`rounded-full border px-4 py-2 font-sans text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? 'border-[#C5A477] bg-[#C5A477] font-medium text-[#0B0B0D]'
                    : 'border-[#F4F0E8]/15 bg-[#131316] text-[#8C8982] hover:border-[#C5A477]/60 hover:text-[#F4F0E8]'
                }`}
              >
                {tab}
              </motion.button>
            );
          })}
        </div>

        {/* Clean Minimal Film Grid — Poster, Clean Title, Category, Play Button */}
        {visibleFilms.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-[#C5A477]/25 bg-[#131316] px-6 py-16 text-center">
            <Film className="mx-auto h-7 w-7 text-[#C5A477]" strokeWidth={1.4} />
            <h3 className="mt-4 font-serif text-2xl font-normal text-[#F4F0E8]">
              No Films in This Category
            </h3>
            <p className="mt-2 font-sans text-sm font-light text-[#8C8982]">
              Choose another film category above to explore all motion stories.
            </p>
          </div>
        ) : (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {visibleFilms.map((film, idx) => {
              const posterFailed = Boolean(failedPosters[film.id]);
              return (
                <motion.article
                  key={film.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.55, delay: Math.min((idx % 3) * 0.06, 0.18) }}
                  className="group"
                >
                  <motion.button
                    type="button"
                    onClick={() => {
                      setPlayerKey(0);
                      setActiveFilm(film);
                    }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.99 }}
                    aria-label={`Play ${film.title}`}
                    className="block w-full overflow-hidden rounded-2xl border border-[#F4F0E8]/12 bg-[#131316] text-left shadow-[0_20px_42px_-16px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-[#C5A477]"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#0B0B0D]">
                      {posterFailed ? (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#18181B] text-[#8C8982]">
                          <Film className="h-6 w-6 text-[#C5A477]" strokeWidth={1.4} />
                          <span className="font-sans text-[11px] tracking-[0.16em] uppercase">
                            Cinema Preview
                          </span>
                        </div>
                      ) : (
                        <img
                          src={film.poster}
                          alt={`${film.title} film poster`}
                          width={film.width}
                          height={film.height}
                          loading="lazy"
                          draggable={false}
                          onContextMenu={(e) => e.preventDefault()}
                          onError={() =>
                            setFailedPosters((prev) => ({ ...prev, [film.id]: true }))
                          }
                          className="h-full w-full select-none object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/85 via-[#0B0B0D]/20 to-transparent" />

                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C5A477]/85 bg-[#0B0B0D]/75 text-[#F4F0E8] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C5A477] group-hover:text-[#0B0B0D]">
                          <Play
                            className="ml-0.5 h-5 w-5 fill-current transition-transform duration-300 group-hover:scale-105"
                            strokeWidth={1.6}
                          />
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <span className="font-sans text-[10px] tracking-[0.2em] text-[#C5A477] uppercase">
                        {film.category}
                      </span>
                      <h3 className="mt-1.5 font-serif text-2xl leading-snug text-[#F4F0E8]">
                        {film.title}
                      </h3>
                    </div>
                  </motion.button>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Embedded Cinema Screening Modal — zero Drive filenames, paths, or external buttons */}
      <AnimatePresence>
        {activeFilm && (
          <motion.div
            key="film-player-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Playing ${activeFilm.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveFilm(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0D]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="isolate w-full max-w-[1080px] overflow-hidden rounded-3xl border border-[#C5A477]/35 bg-[#131316] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
            >
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F0E8]/12 bg-[#131316] px-5 py-4 sm:px-6">
                <div>
                  <p className="font-sans text-[10px] tracking-[0.22em] text-[#C5A477] uppercase">
                    {activeFilm.category}
                  </p>
                  <h3 className="mt-0.5 font-serif text-2xl text-[#F4F0E8]">
                    {activeFilm.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2.5">
                  <motion.button
                    type="button"
                    onClick={() => {
                      setPlayerLoaded(false);
                      setPlayerKey((k) => k + 1);
                    }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Reload film screening"
                    className="group inline-flex items-center gap-1.5 rounded-full border border-[#F4F0E8]/20 px-3.5 py-2 font-sans text-[10px] tracking-[0.16em] text-[#F4F0E8]/80 uppercase transition-colors hover:border-[#C5A477] hover:text-[#C5A477]"
                  >
                    <RefreshCw
                      className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180"
                      strokeWidth={1.6}
                    />
                    <span className="hidden sm:inline">Reload</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={() => setActiveFilm(null)}
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.92 }}
                    aria-label="Close video player"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F0E8]/25 text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:text-[#C5A477]"
                  >
                    <X className="h-4 w-4" strokeWidth={1.6} />
                  </motion.button>
                </div>
              </div>

              <div className="relative aspect-video w-full overflow-hidden bg-[#0B0B0D]">
                {!playerLoaded && (
                  <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center gap-2 bg-[#0B0B0D]">
                    <img
                      src={activeFilm.poster}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover opacity-25"
                    />
                    <span className="relative z-10 rounded-full border border-[#C5A477]/45 bg-[#0B0B0D]/80 px-4 py-1.5 font-sans text-[11px] tracking-[0.18em] text-[#C5A477] uppercase backdrop-blur-sm">
                      Preparing Cinema Player...
                    </span>
                  </div>
                )}

                <iframe
                  key={`${activeFilm.id}-${playerKey}`}
                  src={activeFilm.embedUrl}
                  title={activeFilm.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  onLoad={() => setPlayerLoaded(true)}
                  className="relative z-10 h-full w-full border-0"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F4F0E8]/10 px-5 py-3 font-sans text-xs text-[#8C8982] sm:px-6">
                <span>OXYGEN Films Cinema Screening</span>
                <span>Click play inside the screen · Esc to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
