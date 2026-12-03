import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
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

const CollectionFolderCard: React.FC<{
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
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isInteracting || collection.photos.length <= 1) return;
    const intervalMs = 4200 + (cardIndex % 4) * 550;
    const timer = window.setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % collection.photos.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isInteracting, collection.photos.length, cardIndex]);

  const totalPhotos = collection.photos.length;
  const frontPhoto = collection.photos[photoIdx] ?? collection.photos[0];
  const backLeftPhoto = collection.photos[(photoIdx + 1) % totalPhotos] ?? frontPhoto;
  const backRightPhoto = collection.photos[(photoIdx + 2) % totalPhotos] ?? frontPhoto;
  const isAllLandscape = collection.folderName === 'HOME PAGE';

  // Keep every photograph completely uncropped across 360px mobile to desktop
  const mediaFrameAspect = isAllLandscape ? 'aspect-[3/2]' : 'aspect-[4/5]';
  const indexLabel = String(cardIndex + 1).padStart(2, '0');

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0.96, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01 }}
      transition={{
        duration: 0.35,
        delay: Math.min((cardIndex % 3) * 0.05, 0.12),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative pt-6"
    >
      <motion.button
        type="button"
        onClick={onOpen}
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onFocus={() => setIsInteracting(true)}
        onBlur={() => setIsInteracting(false)}
        onTouchStart={() => setIsInteracting(true)}
        onTouchEnd={() => setIsInteracting(false)}
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        aria-label={`Open ${collection.displayTitle} collection (${collection.count} photographs)`}
        className="relative block w-full text-left focus-visible:outline-none"
      >
        {/* Physical Folder Backplate Tab */}
        <div className="relative z-0 flex items-end justify-between pl-2 pr-4">
          <div className="inline-flex items-center gap-2 rounded-t-2xl border border-b-0 border-[#C5A477]/45 bg-[#191816] px-4 py-1.5 shadow-[0_-4px_14px_rgba(11,11,13,0.08)] transition-colors duration-300 group-hover:border-[#C5A477]">
            <Layers
              className="h-3 w-3 text-[#C5A477] transition-transform duration-300 group-hover:scale-110"
              strokeWidth={1.6}
            />
            <span className="font-sans text-[10px] font-medium tracking-[0.2em] text-[#F4F0E8]/90 uppercase">
              {indexLabel} · {collection.count} Photos
            </span>
          </div>
          <span className="pb-1.5 font-sans text-[10px] tracking-[0.18em] text-[#8C8982] uppercase transition-colors duration-300 group-hover:text-[#0B0B0D]">
            {collection.category}
          </span>
        </div>

        {/* Folder Sleeve + Stacked Peek Prints */}
        <div className="relative z-10 rounded-3xl border border-[#C5A477]/35 bg-[#121215] p-3 shadow-[0_24px_48px_-16px_rgba(11,11,13,0.32)] transition-all duration-500 group-hover:border-[#C5A477] group-hover:shadow-[0_32px_60px_-14px_rgba(11,11,13,0.42)] sm:p-4">
          {/* Layered stack area */}
          <div className="relative mx-auto w-full px-2 pt-3 pb-1 sm:px-3">
            {/* Back Print 1 — peeks left & tilts outward on hover/tap */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-4 top-1 z-0 overflow-hidden rounded-2xl border border-[#F4F0E8]/20 bg-[#1B1B1F] shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${mediaFrameAspect} ${
                isInteracting
                  ? '-translate-x-3 -translate-y-2.5 -rotate-4 opacity-95'
                  : '-translate-x-1.5 -translate-y-1 -rotate-2 opacity-75 group-hover:-translate-x-3 group-hover:-translate-y-2.5 group-hover:-rotate-4 group-hover:opacity-95'
              }`}
            >
              <img
                src={backLeftPhoto.thumbSrc}
                alt=""
                loading="lazy"
                draggable={false}
                className="h-full w-full object-contain opacity-65"
              />
            </div>

            {/* Back Print 2 — peeks right & fans outward on hover/tap */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-4 top-1 z-0 overflow-hidden rounded-2xl border border-[#F4F0E8]/20 bg-[#18181B] shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${mediaFrameAspect} ${
                isInteracting
                  ? 'translate-x-3 -translate-y-2 rotate-4 opacity-95'
                  : 'translate-x-1.5 -translate-y-0.5 rotate-2 opacity-80 group-hover:translate-x-3 group-hover:-translate-y-2 group-hover:rotate-4 group-hover:opacity-95'
              }`}
            >
              <img
                src={backRightPhoto.thumbSrc}
                alt=""
                loading="lazy"
                draggable={false}
                className="h-full w-full object-contain opacity-70"
              />
            </div>

            {/* Front Active Folder Cover Photo — complete, uncropped natural aspect framing */}
            <div
              className={`relative z-10 w-full overflow-hidden rounded-2xl border border-[#F4F0E8]/15 bg-[#0B0B0D] shadow-[0_14px_30px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 ${mediaFrameAspect}`}
            >
              <AnimatePresence mode="sync">
                <motion.img
                  key={frontPhoto.id}
                  src={frontPhoto.thumbSrc}
                  srcSet={`${frontPhoto.thumbSrc} 720w, ${frontPhoto.src} 1680w`}
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 29vw"
                  alt={frontPhoto.alt}
                  loading="lazy"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: 'easeInOut' }}
                  className="absolute inset-0 h-full w-full select-none object-contain p-1.5 sm:p-2"
                />
              </AnimatePresence>

              {/* Soft vignette without hiding clothing/faces */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0B0B0D]/75 to-transparent" />

              {/* Rotating Frame Bars */}
              <div
                className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center gap-1.5"
                aria-hidden="true"
              >
                {Array.from({ length: Math.min(totalPhotos, 6) }).map((_, dotIdx) => {
                  const activeDot = photoIdx % Math.min(totalPhotos, 6) === dotIdx;
                  return (
                    <span
                      key={dotIdx}
                      className={`h-[2.5px] rounded-full transition-all duration-300 ${
                        activeDot ? 'w-6 bg-[#C5A477]' : 'w-2 bg-[#F4F0E8]/35'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Physical Folder Front Pocket & Editorial Typography */}
          <div className="mt-3 rounded-2xl border border-[#C5A477]/20 bg-[#19181A] px-4 py-4 transition-colors duration-300 group-hover:border-[#C5A477]/45 sm:px-5 sm:py-4.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-serif text-2xl leading-tight font-normal text-[#F4F0E8] sm:text-[1.65rem]">
                  {collection.displayTitle}
                </h3>
                <p className="mt-1.5 line-clamp-2 font-sans text-xs leading-relaxed font-light text-[#8C8982]">
                  {collection.subtitle}
                </p>
              </div>

              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C5A477]/40 bg-[#0B0B0D] text-[#F4F0E8] transition-all duration-300 group-hover:border-[#C5A477] group-hover:bg-[#C5A477] group-hover:text-[#0B0B0D]">
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </span>
            </div>
          </div>
        </div>
      </motion.button>
    </motion.article>
  );
};

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  onOpenCollection,
}) => {
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof FILTER_GROUPS)[number]>('All Collections');

  const visibleCollections = useMemo(() => {
    if (selectedFilter === 'All Collections') return WEDDING_COLLECTIONS;
    return WEDDING_COLLECTIONS.filter((c) => c.category === selectedFilter);
  }, [selectedFilter]);

  return (
    <section
      id="collections"
      className="relative bg-[#F4F0E8] py-16 text-[#0B0B0D] sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Editorial header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#0B0B0D]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-xs tracking-[0.24em] text-[#8C8982] uppercase">
              Photography Folio · {DRIVE_STATS.totalPhotoFolders} Collections · {DRIVE_STATS.totalPhotos} Photographs
            </p>
            <h2 className="mt-2.5 font-serif text-4xl leading-[1.08] font-normal text-[#0B0B0D] sm:text-5xl">
              Wedding Collections
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#0B0B0D]/75">
            Each celebration is kept in its own archival photography folio. Open any folder to view
            the complete, uncropped sequence.
          </p>
        </div>

        {/* Pill Category Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Filter photography collections"
        >
          {FILTER_GROUPS.map((group) => {
            const active = selectedFilter === group;
            return (
              <motion.button
                key={group}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(group)}
                whileTap={{ scale: 0.96 }}
                className={`rounded-full border px-4 py-2 font-sans text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? 'border-[#0B0B0D] bg-[#0B0B0D] font-medium text-[#F4F0E8] shadow-sm'
                    : 'border-[#0B0B0D]/15 bg-[#FAF8F4]/70 text-[#8C8982] hover:border-[#C5A477] hover:text-[#0B0B0D]'
                }`}
              >
                {group}
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Photography Folder Cards */}
        <div className="mt-8 grid items-start gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visibleCollections.map((collection, idx) => (
            <CollectionFolderCard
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
