import React, { Suspense, lazy, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Film, Play } from 'lucide-react';
import { DRIVE_FILMS, type DriveFilm } from '../data/driveManifest';
import { warmFilmStream } from '../utils/videoWarmup';
import { OxygenFilmstrip } from './OxygenLogo';

const FilmScreeningModal = lazy(() =>
  import('./FilmScreeningModal').then((m) => ({ default: m.FilmScreeningModal }))
);

type FilmFilter = 'All Films' | DriveFilm['category'];
const FILM_FILTERS: FilmFilter[] = ['All Films', 'Wedding Films', 'Pre-Wedding', 'Engagement'];

interface FilmsSectionProps {
  onNavigate?: (path: string) => void;
}

export const FilmsSection: React.FC<FilmsSectionProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<FilmFilter>('All Films');
  const [activeFilm, setActiveFilm] = useState<DriveFilm | null>(null);
  const [failedPosters, setFailedPosters] = useState<Record<string, boolean>>({});
  const [loadedPosters, setLoadedPosters] = useState<Record<string, boolean>>({});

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
      className="relative min-h-screen overflow-hidden bg-[#12382E] pt-24 pb-20 text-[#F3EBDD] sm:pt-28 sm:pb-24"
      onContextMenu={(e) => {
        if ((e.target as HTMLElement)?.tagName === 'IMG') {
          e.preventDefault();
        }
      }}
    >
      <div className="film-grain pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
        {onNavigate && (
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="group mb-5 inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] text-[#C6D4CC] uppercase transition-colors hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#C6A66B] transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Home</span>
          </a>
        )}

        {/* Header */}
        <div className="relative flex flex-col justify-between gap-4 border-b border-[#C6A66B]/22 pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-[11px] font-medium tracking-[0.24em] text-[#C6A66B] uppercase">
              Screening Room · {DRIVE_FILMS.length} films to explore
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-[1.08] font-normal text-[#F3EBDD] sm:text-5xl">
              Wedding Films &amp; Cinematography
            </h1>
          </div>

          <div className="flex items-end gap-6">
            <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#C6D4CC]">
              Wedding, pre-wedding, and engagement films crafted by Oxygen Films in Coimbatore, Tamil
              Nadu. Select any title to watch in our screening room.
            </p>
            <div className="hidden opacity-25 lg:block">
              <OxygenFilmstrip className="w-28" />
            </div>
          </div>
        </div>

        {/* Clean editorial text filter rail */}
        <div
          className="no-scrollbar mt-6 flex items-center gap-6 overflow-x-auto border-b border-[#C6A66B]/16 pb-0.5 whitespace-nowrap sm:gap-8"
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
                  active ? 'font-medium text-[#FFFFFF]' : 'text-[#C6D4CC] hover:text-[#FFFFFF]'
                }`}
              >
                <span>{tab}</span>
                <sup className="ml-1 font-sans text-[9px] text-[#C6A66B] tabular-nums">
                  {String(filterCounts[tab] ?? 0).padStart(2, '0')}
                </sup>
                {active && (
                  <motion.span
                    layoutId="films-editorial-underline"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C6A66B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 2 columns on mobile, 3 on desktop */}
        {visibleFilms.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#C6A66B]/20 bg-[#0D2B23] px-6 py-16 text-center">
            <Film className="mx-auto h-7 w-7 text-[#C6A66B]" strokeWidth={1.4} />
            <h2 className="mt-4 font-serif text-2xl font-normal text-[#F3EBDD]">
              No Films in This Category
            </h2>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:mt-9 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {visibleFilms.map((film, idx) => {
              const posterFailed = Boolean(failedPosters[film.id]);
              const posterLoaded = Boolean(loadedPosters[film.id]);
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
                    onPointerEnter={() => warmFilmStream(film.id)}
                    onTouchStart={() => warmFilmStream(film.id)}
                    onFocus={() => warmFilmStream(film.id)}
                    onClick={() => setActiveFilm(film)}
                    aria-label={`Watch ${film.title}`}
                    className="block w-full overflow-hidden rounded-xl border border-[#C6A66B]/18 bg-[#0D2B23] text-left shadow-[0_18px_36px_-16px_rgba(6,20,16,0.6)] transition-all duration-300 hover:border-[#C6A66B]/45 hover:bg-[#0B261E] sm:rounded-2xl"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#081F19]">
                      {!posterLoaded && !posterFailed && (
                        <div className="absolute inset-0 animate-pulse bg-[#184639]" />
                      )}
                      {posterFailed ? (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[#0B261E] text-[#C6D4CC]">
                          <Film className="h-5 w-5 text-[#C6A66B]" strokeWidth={1.4} />
                        </div>
                      ) : (
                        <img
                          src={film.poster}
                          alt={`${film.title} — ${film.category} by Oxygen Films Coimbatore`}
                          width={film.width}
                          height={film.height}
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          decoding="async"
                          draggable={false}
                          onDragStart={(e) => e.preventDefault()}
                          onContextMenu={(e) => e.preventDefault()}
                          onLoad={() =>
                            setLoadedPosters((prev) => ({ ...prev, [film.id]: true }))
                          }
                          onError={() =>
                            setFailedPosters((prev) => ({ ...prev, [film.id]: true }))
                          }
                          className={`protected-media h-full w-full object-contain transition-all duration-600 group-hover:scale-[1.03] ${
                            posterLoaded ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12382E]/82 via-[#12382E]/16 to-transparent" />

                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EBDD]/70 bg-[#075B43]/75 text-[#F3EBDD] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#C6A66B] group-hover:bg-[#F3EBDD] group-hover:text-[#18251F] sm:h-13 sm:w-13">
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4.5 sm:w-4.5" />
                        </span>
                      </div>
                    </div>

                    <div className="p-3 sm:p-5">
                      <span className="font-sans text-[9px] tracking-[0.18em] text-[#C6A66B] uppercase tabular-nums sm:text-[10px]">
                        {film.category}
                        {film.duration ? ` · ${film.duration}` : ''}
                      </span>
                      <h2 className="mt-1 line-clamp-2 font-serif text-[0.95rem] leading-snug text-[#F3EBDD] sm:text-xl lg:text-2xl">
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

      {activeFilm && (
        <Suspense fallback={null}>
          <FilmScreeningModal film={activeFilm} onClose={() => setActiveFilm(null)} />
        </Suspense>
      )}
    </section>
  );
};
