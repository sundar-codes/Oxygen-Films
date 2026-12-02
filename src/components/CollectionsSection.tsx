import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Pause } from 'lucide-react';
import { DRIVE_STATS, WEDDING_COLLECTIONS, type WeddingCollection } from '../data/driveManifest';

interface CollectionsSectionProps {
  onOpenCollection: (collectionId: string) => void;
}

const FILTER_GROUPS = [
  'All Collections',
  'Weddings',
  'Celebrations',
  'Couple Stories',
  'Editorial',
  'Family & Milestones',
  'Portraits & Fashion',
] as const;

const CollectionCard: React.FC<{
  collection: WeddingCollection;
  cardIndex: number;
  onOpen: () => void;
}> = ({ collection, cardIndex, onOpen }) => {
  const prefersReducedMotion = useReducedMotion();
  const [photoIdx, setPhotoIdx] = useState(
    collection.initialCoverIndex < collection.photos.length
      ? collection.initialCoverIndex
      : 0
  );
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || paused || collection.photos.length <= 1) return;
    // Slight stagger per card so covers breathe organically rather than flipping together
    const intervalMs = 3800 + (cardIndex % 4) * 550;
    const timer = window.setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % collection.photos.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, paused, collection.photos.length, cardIndex]);

  const currentPhoto = collection.photos[photoIdx] ?? collection.photos[0];
  const isHomePageLandscape = collection.folderName === 'HOME PAGE';
  const photoIsLandscape = currentPhoto.width > currentPhoto.height;
  // Never crop landscape shots inside portrait cards (and vice versa)
  const orientationMatches = isHomePageLandscape === photoIsLandscape;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, delay: Math.min((cardIndex % 3) * 0.08, 0.2), ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <button
        type="button"
        onClick={onOpen}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        aria-label={`Open ${collection.displayTitle} collection (${collection.count} photographs)`}
        className="block w-full border border-[#0B0B0D]/12 bg-[#131316] text-left transition-colors duration-400 hover:border-[#C5A477] focus-visible:outline-none"
      >
        {/* Rotating cover viewport */}
        <div
          className={`relative w-full overflow-hidden bg-[#0B0B0D] ${
            isHomePageLandscape ? 'aspect-[4/5]' : 'aspect-[4/5]'
          }`}
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={currentPhoto.id}
              src={currentPhoto.thumbSrc}
              srcSet={`${currentPhoto.thumbSrc} 720w, ${currentPhoto.src} 1680w`}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
              alt={currentPhoto.alt}
              loading="lazy"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: 'easeInOut' }}
              className={`absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.03] ${
                orientationMatches ? 'object-cover object-top' : 'object-contain p-2'
              }`}
            />
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/90 via-[#0B0B0D]/20 to-transparent" />

          {/* Top-left Drive folder badge & pause cue */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4">
            <span className="border border-[#F4F0E8]/20 bg-[#0B0B0D]/65 px-2.5 py-1 font-sans text-[10px] tracking-[0.2em] text-[#C5A477] uppercase backdrop-blur-sm">
              {collection.count} Photos
            </span>
            {paused && !prefersReducedMotion && (
              <span className="inline-flex items-center gap-1 bg-[#0B0B0D]/70 px-2 py-1 font-sans text-[9px] tracking-[0.18em] text-[#F4F0E8]/80 uppercase">
                <Pause className="h-2.5 w-2.5" />
                Paused
              </span>
            )}
          </div>

          {/* Bottom title overlay */}
          <div className="absolute inset-x-0 bottom-0 p-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="font-sans text-[10px] tracking-[0.22em] text-[#C5A477] uppercase">
                  Folder · {collection.folderName}
                </p>
                <h3 className="mt-1 font-serif text-2xl leading-tight font-normal text-[#F4F0E8] sm:text-[1.75rem]">
                  {collection.displayTitle}
                </h3>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F4F0E8]/35 bg-[#0B0B0D]/55 text-[#F4F0E8] transition-colors group-hover:border-[#C5A477] group-hover:bg-[#C5A477] group-hover:text-[#0B0B0D]">
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </div>

            <p className="mt-2 line-clamp-1 font-sans text-xs font-light text-[#F4F0E8]/75">
              {collection.subtitle}
            </p>

            {/* Subtle rotating cover indicator */}
            <div className="mt-3.5 flex items-center gap-1" aria-hidden="true">
              {Array.from({ length: Math.min(collection.photos.length, 6) }).map((_, dotIdx) => {
                const activeDot = photoIdx % Math.min(collection.photos.length, 6) === dotIdx;
                return (
                  <span
                    key={dotIdx}
                    className={`h-[2px] transition-all duration-300 ${
                      activeDot ? 'w-5 bg-[#C5A477]' : 'w-2 bg-[#F4F0E8]/30'
                    }`}
                  />
                );
              })}
              <span className="ml-auto font-sans text-[10px] tracking-[0.14em] text-[#8C8982] tabular-nums">
                {String(photoIdx + 1).padStart(2, '0')} / {String(collection.count).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </button>
    </motion.article>
  );
};

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  onOpenCollection,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<(typeof FILTER_GROUPS)[number]>('All Collections');

  const visibleCollections = useMemo(() => {
    if (selectedFilter === 'All Collections') return WEDDING_COLLECTIONS;
    return WEDDING_COLLECTIONS.filter((c) => c.category === selectedFilter);
  }, [selectedFilter]);

  return (
    <section
      id="collections"
      className="relative bg-[#F4F0E8] py-18 text-[#0B0B0D] sm:py-26"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Editorial header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0B0B0D]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-xs tracking-[0.24em] text-[#8C8982] uppercase">
              Curated Photography Archive · {DRIVE_STATS.totalPhotoFolders} Collections · {DRIVE_STATS.totalPhotos} Photographs
            </p>
            <h2 className="mt-2.5 font-serif text-4xl leading-[1.08] font-normal text-[#0B0B0D] sm:text-5xl">
              Wedding Collections
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#0B0B0D]/75">
            Explore every original wedding celebration, portrait series, and milestone folder. Select
            any collection to view all photographs in full aspect ratio.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5"
          role="tablist"
          aria-label="Filter photography collections"
        >
          {FILTER_GROUPS.map((group) => {
            const active = selectedFilter === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(group)}
                className={`relative pb-1.5 font-sans text-xs tracking-[0.18em] uppercase transition-colors ${
                  active ? 'font-medium text-[#0B0B0D]' : 'text-[#8C8982] hover:text-[#0B0B0D]'
                }`}
              >
                {group}
                {active && (
                  <motion.span
                    layoutId="collections-filter-line"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#C5A477]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Dynamic Collection Folder Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visibleCollections.map((collection, idx) => (
            <CollectionCard
              key={collection.id}
              collection={collection}
              cardIndex={idx}
              onOpen={() => onOpenCollection(collection.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
