import React, { Suspense, lazy, useState } from 'react';
import { ArrowUpRight, Film, Play } from 'lucide-react';
import {
  DRIVE_FILMS,
  DRIVE_STATS,
  WEDDING_COLLECTIONS,
  type DriveFilm,
} from '../data/driveManifest';
import { CollectionFolderCard } from './CollectionFolderCard';
import { warmFilmStream } from '../utils/videoWarmup';

const FilmScreeningModal = lazy(() =>
  import('./FilmScreeningModal').then((m) => ({ default: m.FilmScreeningModal }))
);

interface HomeFeaturedSectionsProps {
  onNavigate: (path: string) => void;
  onOpenCollection: (collectionId: string) => void;
}

export const HomeFeaturedSections: React.FC<HomeFeaturedSectionsProps> = ({
  onNavigate,
  onOpenCollection,
}) => {
  const [activeFilm, setActiveFilm] = useState<DriveFilm | null>(null);
  const [featuredPosterLoaded, setFeaturedPosterLoaded] = useState(false);
  const [featuredPosterFailed, setFeaturedPosterFailed] = useState(false);

  const selectedStories = [
    WEDDING_COLLECTIONS.find((c) => c.id === 'wedding') ?? WEDDING_COLLECTIONS[0],
    WEDDING_COLLECTIONS.find((c) => c.id === 'christian-wedding') ?? WEDDING_COLLECTIONS[1],
    WEDDING_COLLECTIONS.find((c) => c.id === 'engagement') ?? WEDDING_COLLECTIONS[2],
  ].filter(Boolean);

  const leadStory = selectedStories[0];
  const companionStories = selectedStories.slice(1, 3);
  const featuredFilm = DRIVE_FILMS[1] ?? DRIVE_FILMS[0];

  return (
    <>
      {/* 1. SELECTED WEDDING STORIES — Asymmetric Editorial Composition */}
      <section
        id="featured-collections"
        className="bg-[#F1F0EA] py-16 text-[#111315] sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#D7D5CC] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-sans text-[11px] tracking-[0.24em] text-[#777872] uppercase">
                01 · Selected Wedding Stories · {DRIVE_STATS.totalPhotoFolders} Collections
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#111315] sm:text-5xl">
                Curated stories built to outlast trends.
              </h2>
              <p className="mt-3.5 max-w-xl font-sans text-sm leading-relaxed font-light text-[#777872] sm:text-base">
                Every wedding, engagement, and portrait chapter is archived in full with complete
                uncropped framing and honest natural light.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="/collections"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/collections');
                }}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#111315] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.18em] text-[#F1F0EA] uppercase transition-colors hover:bg-[#858E7C]"
              >
                <span>Explore Collections</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Asymmetric Trio (1 lead + 2 offset companion stories; never all 10 collections on Homepage) */}
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {leadStory && (
              <div className="min-w-0 lg:col-span-6">
                <CollectionFolderCard
                  collection={leadStory}
                  cardIndex={0}
                  variant="featured"
                  onOpen={onOpenCollection}
                />
              </div>
            )}

            <div className="min-w-0 lg:col-span-6 lg:pt-12">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-6">
                {companionStories.map((story, idx) => (
                  <CollectionFolderCard
                    key={story.id}
                    collection={story}
                    cardIndex={idx + 1}
                    eager
                    onOpen={onOpenCollection}
                  />
                ))}
              </div>

              <p className="mt-6 font-sans text-xs leading-relaxed font-light text-[#777872]">
                Also archived in the full collection index: Pre-Wedding, Reception, Moments, Baby
                Shower, Family Portraits, and Editorial Portraits ({DRIVE_STATS.totalPhotos}{' '}
                photographs total).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED FILM ENTRY — Static curated screening preview */}
      {featuredFilm && (
        <section
          id="featured-films"
          className="bg-[#111315] py-16 text-[#F1F0EA] sm:py-24"
          onContextMenu={(e) => {
            if ((e.target as HTMLElement)?.tagName === 'IMG') {
              e.preventDefault();
            }
          }}
        >
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="min-w-0 lg:col-span-7">
                <button
                  type="button"
                  onPointerEnter={() => warmFilmStream(featuredFilm.id)}
                  onTouchStart={() => warmFilmStream(featuredFilm.id)}
                  onFocus={() => warmFilmStream(featuredFilm.id)}
                  onClick={() => setActiveFilm(featuredFilm)}
                  aria-label={`Watch featured film: ${featuredFilm.title}`}
                  className="group block w-full overflow-hidden rounded-2xl bg-[#181A1D] p-3 text-left shadow-[0_26px_64px_-24px_rgba(0,0,0,0.75)] transition-all duration-300 hover:bg-[#1E2125] sm:rounded-3xl sm:p-4"
                >
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#1E2125] sm:rounded-2xl">
                    {!featuredPosterLoaded && !featuredPosterFailed && (
                      <div className="absolute inset-0 animate-pulse bg-[#25282D]" />
                    )}
                    {featuredPosterFailed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#141619] text-[#777872]">
                        <Film className="h-6 w-6 text-[#858E7C]" strokeWidth={1.4} />
                      </div>
                    ) : (
                      <img
                        src={featuredFilm.poster}
                        alt={`${featuredFilm.title} — ${featuredFilm.category} by Oxygen Films Coimbatore`}
                        width={featuredFilm.width}
                        height={featuredFilm.height}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        onDragStart={(e) => e.preventDefault()}
                        onContextMenu={(e) => e.preventDefault()}
                        onLoad={() => setFeaturedPosterLoaded(true)}
                        onError={() => setFeaturedPosterFailed(true)}
                        className={`protected-media h-full w-full object-contain transition-all duration-700 group-hover:scale-[1.03] ${
                          featuredPosterLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111315]/80 via-[#111315]/15 to-transparent" />

                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F1F0EA]/70 bg-[#111315]/65 text-[#F1F0EA] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#F1F0EA] group-hover:bg-[#F1F0EA] group-hover:text-[#111315] sm:h-16 sm:w-16">
                        <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" />
                      </span>
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-4 px-2 pt-4 pb-1 sm:px-3">
                    <div className="min-w-0">
                      <p className="font-sans text-[10px] tracking-[0.2em] text-[#858E7C] uppercase tabular-nums">
                        Featured Screening · {featuredFilm.category}
                        {featuredFilm.duration ? ` · ${featuredFilm.duration}` : ''}
                      </p>
                      <h3 className="mt-1 truncate font-serif text-xl text-[#F1F0EA] sm:text-2xl">
                        {featuredFilm.title}
                      </h3>
                    </div>

                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D7D5CC]/25 text-[#D7D5CC] transition-colors group-hover:border-[#F1F0EA] group-hover:text-[#F1F0EA]">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <p className="font-sans text-[11px] tracking-[0.24em] text-[#858E7C] uppercase">
                  02 · Cinema Archive · {DRIVE_FILMS.length} films
                </p>
                <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#F1F0EA] sm:text-5xl">
                  Wedding cinema cut with restraint and rhythm.
                </h2>
                <p className="mt-4 font-sans text-sm leading-relaxed font-light text-[#D7D5CC]/80 sm:text-base">
                  From unscripted morning laughter to quiet temple vows, explore{' '}
                  {DRIVE_FILMS.length} wedding, engagement, and pre-wedding motion stories directed
                  in Coimbatore.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href="/films"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/films');
                    }}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#F1F0EA] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.18em] text-[#111315] uppercase transition-colors hover:bg-[#D7D5CC]"
                  >
                    <span>Watch Films</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeFilm && (
        <Suspense fallback={null}>
          <FilmScreeningModal film={activeFilm} onClose={() => setActiveFilm(null)} />
        </Suspense>
      )}
    </>
  );
};
