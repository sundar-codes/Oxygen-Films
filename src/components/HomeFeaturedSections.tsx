import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DRIVE_FILMS,
  DRIVE_STATS,
  WEDDING_COLLECTIONS,
  type DriveFilm,
} from '../data/driveManifest';
import { CollectionFolderCard } from './CollectionFolderCard';
import { FilmFolderCard } from './FilmFolderCard';
import { FilmScreeningModal } from './FilmsSection';

interface HomeFeaturedSectionsProps {
  onNavigate: (path: string) => void;
  onOpenCollection: (collectionId: string) => void;
  onOpenPhoto?: (collectionId: string, photoIndex: number) => void;
}

export const HomeFeaturedSections: React.FC<HomeFeaturedSectionsProps> = ({
  onNavigate,
  onOpenCollection,
  onOpenPhoto,
}) => {
  const [activeFilm, setActiveFilm] = useState<DriveFilm | null>(null);
  const featuredCollection = WEDDING_COLLECTIONS[0];

  return (
    <>
      {/* 1. FEATURED COLLECTIONS ENTRY */}
      <section
        id="featured-collections"
        className="bg-[#F1F0EA] py-16 text-[#111315] sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:col-span-6">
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
                    {col.folderName}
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
              <div className="mx-auto w-full min-w-0 max-w-[440px] lg:col-span-6 lg:max-w-[460px]">
                <CollectionFolderCard
                  collection={featuredCollection}
                  cardIndex={0}
                  variant="featured"
                  openAllLabel="All Collections"
                  onOpen={() => onNavigate('/collections')}
                  onOpenPhoto={onOpenPhoto}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. FEATURED FILMS ENTRY — Interactive rotating cinema folder */}
      {DRIVE_FILMS.length > 0 && (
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
                <FilmFolderCard
                  films={DRIVE_FILMS}
                  onOpenFilmsPage={() => onNavigate('/films')}
                  onOpenFilm={(film) => setActiveFilm(film)}
                />
              </div>

              <div className="min-w-0 lg:col-span-5">
                <p className="font-sans text-[11px] tracking-[0.24em] text-[#858E7C] uppercase">
                  02 · Cinema Archive · {DRIVE_FILMS.length} films to explore
                </p>
                <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#F1F0EA] sm:text-5xl">
                  Wedding cinema cut with restraint and rhythm.
                </h2>
                <p className="mt-4 font-sans text-sm leading-relaxed font-light text-[#D7D5CC]/80 sm:text-base">
                  From unscripted morning laughter to quiet temple vows, explore {DRIVE_FILMS.length}{' '}
                  wedding, engagement, and pre-wedding motion stories directed in Coimbatore.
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
