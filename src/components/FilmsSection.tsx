import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Film, Play, RefreshCw, X } from 'lucide-react';
import { DRIVE_FILMS, type DriveFilm } from '../data/driveManifest';

type FilmFilter = 'All Films' | DriveFilm['category'];
const FILM_FILTERS: FilmFilter[] = ['All Films', 'Wedding Films', 'Pre-Wedding', 'Engagement'];

interface FilmScreeningModalProps {
  film: DriveFilm | null;
  onClose: () => void;
}

export const FilmScreeningModal: React.FC<FilmScreeningModalProps> = ({ film, onClose }) => {
  const [playerLoaded, setPlayerLoaded] = useState(false);
  const [playerKey, setPlayerKey] = useState(0);

  useEffect(() => {
    if (!film) return;
    setPlayerLoaded(false);
    setPlayerKey(0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [film, onClose]);

  return (
    <AnimatePresence>
      {film && (
        <motion.div
          key="film-player-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`Playing ${film.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/95 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="isolate w-full max-w-[1060px] overflow-hidden rounded-3xl border border-[#D7D5CC]/20 bg-[#181A1D] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#D7D5CC]/12 bg-[#181A1D] px-5 py-4 sm:px-6">
              <div>
                <p className="font-sans text-[10px] tracking-[0.2em] text-[#858E7C] uppercase">
                  {film.category}
                </p>
                <h2 className="mt-0.5 font-serif text-xl text-[#F1F0EA] sm:text-2xl">
                  {film.title}
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setPlayerLoaded(false);
                    setPlayerKey((k) => k + 1);
                  }}
                  aria-label="Reload film screening"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[#D7D5CC]/25 px-3.5 py-1.5 font-sans text-[10px] tracking-[0.16em] text-[#D7D5CC] uppercase transition-colors hover:border-[#F1F0EA] hover:text-[#F1F0EA]"
                >
                  <RefreshCw className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180" />
                  <span className="hidden sm:inline">Reload</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video player"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7D5CC]/25 text-[#F1F0EA] transition-colors hover:border-[#F1F0EA]"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            <div className="relative z-10 aspect-video w-full overflow-hidden bg-[#111315]">
              {!playerLoaded && (
                <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center gap-2 bg-[#111315]">
                  <img
                    src={film.poster}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-25"
                  />
                  <span className="relative z-10 rounded-full border border-[#D7D5CC]/30 bg-[#111315]/80 px-4 py-1.5 font-sans text-[11px] tracking-[0.16em] text-[#F1F0EA] uppercase backdrop-blur-sm">
                    Preparing Screening Room...
                  </span>
                </div>
              )}

              <iframe
                key={`${film.id}-${playerKey}`}
                src={film.embedUrl}
                title={film.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                onLoad={() => setPlayerLoaded(true)}
                className="relative z-10 h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D7D5CC]/10 px-5 py-3 font-sans text-xs text-[#777872] sm:px-6">
              <span>Oxygen Films Screening Room</span>
              <span>Click play inside the frame · Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface FilmsSectionProps {
  onNavigate?: (path: string) => void;
}

export const FilmsSection: React.FC<FilmsSectionProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<FilmFilter>('All Films');
  const [activeFilm, setActiveFilm] = useState<DriveFilm | null>(null);
  const [failedPosters, setFailedPosters] = useState<Record<string, boolean>>({});

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = { 'All Films': DRIVE_FILMS.length };
    for (const f of DRIVE_FILMS) {
      counts[f.category] = (counts[f.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const visibleFilms = useMemo(() => {
    if (filter === 'All Films') return DRIVE_FILMS;
    return DRIVE_FILMS.filter((f) => f.category === filter);
  }, [filter]);

  return (
    <section
      id="films"
      className="min-h-screen bg-[#111315] pt-24 pb-20 text-[#F1F0EA] sm:pt-28 sm:pb-24"
      onContextMenu={(e) => {
        if ((e.target as HTMLElement)?.tagName === 'IMG') {
          e.preventDefault();
        }
      }}
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
        {onNavigate && (
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="group mb-5 inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] text-[#777872] uppercase transition-colors hover:text-[#F1F0EA]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Home</span>
          </a>
        )}

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#D7D5CC]/15 pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-[11px] tracking-[0.24em] text-[#858E7C] uppercase">
              Screening Room · {DRIVE_FILMS.length} films to explore
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-[1.08] font-normal text-[#F1F0EA] sm:text-5xl">
              Wedding Films &amp; Cinematography
            </h1>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#D7D5CC]/75">
            Wedding, pre-wedding, and engagement films crafted by Oxygen Films in Coimbatore. Select
            any title to watch in widescreen.
          </p>
        </div>

        {/* Clean editorial text filter rail */}
        <div
          className="no-scrollbar mt-6 flex items-center gap-6 overflow-x-auto border-b border-[#D7D5CC]/12 pb-0.5 whitespace-nowrap sm:gap-8"
          role="tablist"
          aria-label="Filter wedding films by category"
        >
          {FILM_FILTERS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`relative shrink-0 pb-3 font-sans text-xs tracking-[0.14em] uppercase transition-colors ${
                  active ? 'font-medium text-[#F1F0EA]' : 'text-[#777872] hover:text-[#D7D5CC]'
                }`}
              >
                <span>{tab}</span>
                <sup className="ml-1 font-sans text-[9px] text-[#858E7C] tabular-nums">
                  {String(filterCounts[tab] ?? 0).padStart(2, '0')}
                </sup>
                {active && (
                  <motion.span
                    layoutId="films-editorial-underline"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#858E7C]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 2 columns on mobile, 3 on desktop */}
        {visibleFilms.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#D7D5CC]/15 bg-[#181A1D] px-6 py-16 text-center">
            <Film className="mx-auto h-7 w-7 text-[#858E7C]" strokeWidth={1.4} />
            <h2 className="mt-4 font-serif text-2xl font-normal text-[#F1F0EA]">
              No Films in This Category
            </h2>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:mt-9 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {visibleFilms.map((film, idx) => {
              const posterFailed = Boolean(failedPosters[film.id]);
              return (
                <motion.article
                  key={film.id}
                  initial={{ opacity: 0.94, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: Math.min((idx % 3) * 0.05, 0.14) }}
                  className="group"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFilm(film)}
                    aria-label={`Watch ${film.title}`}
                    className="block w-full overflow-hidden rounded-xl border border-[#D7D5CC]/12 bg-[#181A1D] text-left shadow-[0_18px_36px_-16px_rgba(0,0,0,0.6)] transition-all duration-300 hover:border-[#858E7C]/65 sm:rounded-2xl"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#111315]">
                      {posterFailed ? (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[#181A1D] text-[#777872]">
                          <Film className="h-5 w-5 text-[#858E7C]" strokeWidth={1.4} />
                        </div>
                      ) : (
                        <img
                          src={film.poster}
                          alt={`${film.title} — ${film.category} by Oxygen Films Coimbatore`}
                          width={film.width}
                          height={film.height}
                          loading="lazy"
                          draggable={false}
                          onContextMenu={(e) => e.preventDefault()}
                          onError={() =>
                            setFailedPosters((prev) => ({ ...prev, [film.id]: true }))
                          }
                          className="h-full w-full select-none object-cover transition-transform duration-600 group-hover:scale-[1.04]"
                        />
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111315]/80 via-[#111315]/15 to-transparent" />

                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F1F0EA]/65 bg-[#111315]/65 text-[#F1F0EA] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#F1F0EA] group-hover:bg-[#F1F0EA] group-hover:text-[#111315] sm:h-13 sm:w-13">
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4.5 sm:w-4.5" />
                        </span>
                      </div>
                    </div>

                    <div className="p-3 sm:p-5">
                      <span className="font-sans text-[9px] tracking-[0.18em] text-[#858E7C] uppercase sm:text-[10px]">
                        {film.category}
                      </span>
                      <h2 className="mt-1 line-clamp-2 font-serif text-[0.95rem] leading-snug text-[#F1F0EA] sm:text-xl lg:text-2xl">
                        {film.title}
                      </h2>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <FilmScreeningModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </section>
  );
};
