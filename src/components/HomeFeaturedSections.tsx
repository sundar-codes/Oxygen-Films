import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  DRIVE_FILMS,
  DRIVE_STATS,
  WEDDING_COLLECTIONS,
  type DriveFilm,
} from '../data/driveManifest';
import { CollectionFolderCard } from './CollectionFolderCard';
import { FilmScreeningModal } from './FilmsSection';

interface HomeFeaturedSectionsProps {
  onNavigate: (path: string) => void;
  onOpenCollection: (collectionId: string) => void;
}

export const HomeFeaturedSections: React.FC<HomeFeaturedSectionsProps> = ({
  onNavigate,
  onOpenCollection,
}) => {
  const [activeFilm, setActiveFilm] = useState<DriveFilm | null>(null);
  const featuredCollection = WEDDING_COLLECTIONS[0];
  const featuredFilm = DRIVE_FILMS[1] ?? DRIVE_FILMS[0];

  return (
    <>
      {/* 1. FEATURED COLLECTIONS ENTRY — Short editorial album spotlight leading to /collections */}
      <section
        id="featured-collections"
        className="bg-[#F1F0EA] py-16 text-[#111315] sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="font-sans text-[11px] tracking-[0.24em] text-[#777872] uppercase">
                01 · Photography Archive · {DRIVE_STATS.totalPhotoFolders} Collections
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#111315] sm:text-5xl">
                Curated albums built to outlast trends.
              </h2>
              <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed font-light text-[#777872] sm:text-base">
                Every wedding, reception, engagement, and portrait story from Coimbatore is archived
                in its own tactile photography folder—preserving complete uncropped frames and true
                natural colour.
              </p>

              {/* Editorial folder index links (clean text links, zero heavy pill boxes) */}
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-y border-[#D7D5CC] py-4">
                {WEDDING_COLLECTIONS.slice(0, 6).map((col) => (
                  <a
                    key={col.id}
                    href={`/collections/${col.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCollection(col.id);
                    }}
                    className="font-sans text-xs tracking-[0.14em] text-[#111315]/75 uppercase transition-colors hover:text-[#111315]"
                  >
                    {col.displayTitle}
                  </a>
                ))}
              </div>

              <div className="mt-7">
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

            {featuredCollection && (
              <div className="mx-auto w-full max-w-[440px] lg:col-span-6 lg:max-w-[460px]">
                <CollectionFolderCard
                  collection={featuredCollection}
                  cardIndex={0}
                  variant="featured"
                  onOpen={onOpenCollection}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. FEATURED FILMS ENTRY — Single atmospheric cinema spotlight leading to /films */}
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
              {/* Featured Widescreen Screening Card */}
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setActiveFilm(featuredFilm)}
                  aria-label={`Play featured wedding film: ${featuredFilm.title}`}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-[#D7D5CC]/18 bg-[#181A1D] text-left shadow-[0_24px_56px_-18px_rgba(0,0,0,0.65)] transition-colors hover:border-[#858E7C]/65 sm:rounded-3xl"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#111315]">
                    <img
                      src={featuredFilm.poster}
                      alt={`${featuredFilm.title} — wedding cinematography in Coimbatore by Oxygen Films`}
                      loading="lazy"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      className="h-full w-full select-none object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111315]/85 via-[#111315]/15 to-transparent" />

                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <span className="flex h-15 w-15 items-center justify-center rounded-full border border-[#F1F0EA]/75 bg-[#111315]/60 text-[#F1F0EA] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#F1F0EA] group-hover:bg-[#F1F0EA] group-hover:text-[#111315]">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </div>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-7">
                      <p className="font-sans text-[10px] tracking-[0.2em] text-[#858E7C] uppercase">
                        Featured Screening · {featuredFilm.category}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-normal text-[#F1F0EA] sm:text-3xl">
                        {featuredFilm.title}
                      </h3>
                    </div>
                  </div>
                </button>
              </div>

              {/* Editorial Films Copy & CTA */}
              <div className="lg:col-span-5">
                <p className="font-sans text-[11px] tracking-[0.24em] text-[#858E7C] uppercase">
                  02 · Cinema Archive · {DRIVE_STATS.totalVideos} Films
                </p>
                <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#F1F0EA] sm:text-5xl">
                  Wedding cinema cut with restraint and rhythm.
                </h2>
                <p className="mt-4 font-sans text-sm leading-relaxed font-light text-[#D7D5CC]/80 sm:text-base">
                  From unscripted morning laughter to quiet temple vows, our wedding films pair
                  documentary observation with musical pacing you will want to revisit years from
                  today.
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
                    <span>Explore Films</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveFilm(featuredFilm)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D7D5CC]/30 px-5 py-3.5 font-sans text-xs font-medium tracking-[0.18em] text-[#F1F0EA] uppercase transition-colors hover:border-[#F1F0EA]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Watch Preview</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <FilmScreeningModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </>
  );
};
