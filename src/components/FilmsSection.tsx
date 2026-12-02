import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Film, Instagram, Play, X } from 'lucide-react';
import { DRIVE_FILMS, type DriveFilm } from '../data/driveManifest';
import { STUDIO_INFO } from '../data/oxygenData';

type FilmFilter = 'All Films' | DriveFilm['category'];
const FILM_FILTERS: FilmFilter[] = ['All Films', 'Wedding Films', 'Pre-Wedding', 'Engagement'];

export const FilmsSection: React.FC = () => {
  const [filter, setFilter] = useState<FilmFilter>('All Films');
  const [activeFilm, setActiveFilm] = useState<DriveFilm | null>(null);

  const visibleFilms = useMemo(() => {
    if (filter === 'All Films') return DRIVE_FILMS;
    return DRIVE_FILMS.filter((f) => f.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!activeFilm) return;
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
      className="relative bg-[#0B0B0D] py-18 text-[#F4F0E8] sm:py-26"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#C5A477]/25 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-xs tracking-[0.24em] text-[#C5A477] uppercase">
              Cinematic Films · {DRIVE_FILMS.length} Motion Stories (Drive Folder: VIDEOS)
            </p>
            <h2 className="mt-2.5 font-serif text-4xl leading-[1.08] font-normal text-[#F4F0E8] sm:text-5xl">
              Wedding Films
            </h2>
          </div>

          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start border border-[#C5A477]/45 px-5 py-2.5 font-sans text-xs tracking-[0.18em] text-[#F4F0E8] uppercase transition-colors hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D] lg:self-auto"
          >
            <Instagram className="h-4 w-4 text-[#C5A477]" />
            <span>Reels on {STUDIO_INFO.instagramHandle}</span>
          </a>
        </div>

        {/* Category filter tabs */}
        <div
          className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5"
          role="tablist"
          aria-label="Filter cinematic films"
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
                className={`relative pb-1.5 font-sans text-xs tracking-[0.18em] uppercase transition-colors ${
                  active ? 'font-medium text-[#C5A477]' : 'text-[#8C8982] hover:text-[#F4F0E8]'
                }`}
              >
                {tab}
                {active && (
                  <motion.span
                    layoutId="films-filter-line"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#C5A477]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Grid of all 11 actual Drive .mp4 films */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visibleFilms.map((film, idx) => (
            <motion.article
              key={film.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: Math.min((idx % 3) * 0.06, 0.18) }}
              className="group"
            >
              <button
                type="button"
                onClick={() => setActiveFilm(film)}
                aria-label={`Play ${film.title}`}
                className="block w-full border border-[#F4F0E8]/12 bg-[#131316] text-left transition-colors duration-300 hover:border-[#C5A477]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#0B0B0D]">
                  <img
                    src={film.poster}
                    alt={`${film.title} film poster`}
                    width={film.width}
                    height={film.height}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/85 via-[#0B0B0D]/20 to-transparent" />

                  <div className="pointer-events-none absolute top-3.5 left-4 flex items-center gap-2">
                    <span className="border border-[#C5A477]/45 bg-[#0B0B0D]/70 px-2.5 py-0.5 font-sans text-[10px] tracking-[0.2em] text-[#C5A477] uppercase">
                      Film {film.index}
                    </span>
                  </div>

                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C5A477]/80 bg-[#0B0B0D]/70 text-[#F4F0E8] backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#C5A477] group-hover:text-[#0B0B0D]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-[10px] tracking-[0.2em] text-[#C5A477] uppercase">
                      {film.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-sans text-[10px] text-[#8C8982]">
                      <Film className="h-3 w-3" />
                      MP4
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl leading-snug text-[#F4F0E8]">
                    {film.title}
                  </h3>
                  <p className="mt-1 truncate font-sans text-xs text-[#8C8982]">
                    {film.fileName}
                  </p>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Responsive Google Drive Embedded Video Player Modal (avoids ORB block on raw download endpoint) */}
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
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[1080px] border border-[#C5A477]/35 bg-[#131316] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F0E8]/12 px-5 py-4">
                <div>
                  <p className="font-sans text-[10px] tracking-[0.22em] text-[#C5A477] uppercase">
                    Film {activeFilm.index} · {activeFilm.category}
                  </p>
                  <h3 className="mt-0.5 font-serif text-2xl text-[#F4F0E8]">
                    {activeFilm.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={activeFilm.driveViewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#C5A477]/45 px-3.5 py-1.5 font-sans text-[10px] tracking-[0.16em] text-[#F4F0E8] uppercase transition-colors hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D]"
                  >
                    <span>Open in Google Drive</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveFilm(null)}
                    aria-label="Close video player"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F0E8]/25 text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:text-[#C5A477]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-video w-full overflow-hidden bg-[#0B0B0D]">
                {/* Poster background visible while Drive player initializes */}
                <img
                  src={activeFilm.poster}
                  alt=""
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
                />
                <iframe
                  key={activeFilm.embedUrl}
                  src={activeFilm.embedUrl}
                  title={activeFilm.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="relative z-10 h-full w-full border-0"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F4F0E8]/10 px-5 py-3 font-sans text-xs text-[#8C8982]">
                <span>Source: VIDEOS / {activeFilm.fileName}</span>
                <span>Click play inside the player · Esc to close</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
