import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { WeddingCollection } from '../data/driveManifest';

interface CollectionFolderCardProps {
  collection: WeddingCollection;
  cardIndex: number;
  onOpen: (collectionId: string) => void;
  variant?: 'grid' | 'featured';
}

export const CollectionFolderCard: React.FC<CollectionFolderCardProps> = ({
  collection,
  cardIndex,
  onOpen,
  variant = 'grid',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLAnchorElement | null>(null);
  const inView = useInView(cardRef, { amount: 0.18 });
  const [hovered, setHovered] = useState(false);

  const [photoIdx, setPhotoIdx] = useState(
    collection.initialCoverIndex < collection.photos.length
      ? collection.initialCoverIndex
      : 0
  );

  const totalPhotos = collection.photos.length;

  // Auto-swap strictly inside this folder's Drive photos only while visible in viewport
  useEffect(() => {
    if (prefersReducedMotion || !inView || totalPhotos <= 1) return;
    const intervalMs = 2400 + (cardIndex % 4) * 200;
    const timer = window.setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % totalPhotos);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, inView, totalPhotos, cardIndex]);

  const handleMouseEnter = () => {
    setHovered(true);
    if (!prefersReducedMotion && totalPhotos > 1) {
      setPhotoIdx((prev) => (prev + 1) % totalPhotos);
    }
  };

  const frontPhoto = collection.photos[photoIdx] ?? collection.photos[0];
  const backLeftPhoto = collection.photos[(photoIdx + 1) % totalPhotos] ?? frontPhoto;
  const backRightPhoto = collection.photos[(photoIdx + 2) % totalPhotos] ?? frontPhoto;
  const isFeatured = variant === 'featured';
  const indexLabel = String(cardIndex + 1).padStart(2, '0');

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0.94, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group relative pt-4 sm:pt-5"
    >
      <a
        ref={cardRef}
        href={`/collections/${collection.id}`}
        onClick={(e) => {
          e.preventDefault();
          onOpen(collection.id);
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setHovered(false)}
        aria-label={`Open ${collection.displayTitle} photography collection (${collection.count} photographs)`}
        className="relative block w-full text-left focus-visible:outline-none"
      >
        {/* Physical Folder Spine Tab — neutral stone/charcoal craftsmanship */}
        <div className="relative z-0 flex items-end justify-between pl-1.5 pr-2 sm:pl-2 sm:pr-3">
          <div className="inline-flex items-center gap-1.5 rounded-t-xl border border-b-0 border-[#111315]/15 bg-[#181A1D] px-2.5 py-1 shadow-[0_-4px_12px_rgba(17,19,21,0.06)] sm:rounded-t-2xl sm:px-3.5 sm:py-1.5">
            <span className="font-sans text-[9px] font-medium tracking-[0.16em] text-[#D7D5CC] uppercase tabular-nums sm:text-[10px]">
              {indexLabel} · {collection.count}
            </span>
          </div>

          <span className="hidden pb-1 font-sans text-[10px] tracking-[0.16em] text-[#777872] uppercase transition-colors group-hover:text-[#111315] sm:inline">
            {collection.category}
          </span>
        </div>

        {/* Layered Photo Folder Sleeve */}
        <div
          className={`relative z-10 rounded-2xl border border-[#111315]/12 bg-[#181A1D] shadow-[0_18px_38px_-16px_rgba(17,19,21,0.28)] transition-all duration-400 group-hover:border-[#858E7C]/70 group-hover:shadow-[0_26px_52px_-16px_rgba(17,19,21,0.38)] sm:rounded-3xl ${
            isFeatured ? 'p-3.5 sm:p-5' : 'p-2 sm:p-3.5'
          }`}
        >
          {/* Stacked Prints Inside Folder */}
          <div
            className={`relative mx-auto w-full pt-2 pb-1 ${
              isFeatured ? 'px-2.5 sm:px-4' : 'px-1.5 sm:px-2.5'
            }`}
          >
            {/* Left Back Print */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-2.5 top-0.5 z-0 aspect-[4/5] overflow-hidden rounded-xl border border-[#D7D5CC]/20 bg-[#22252A] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inset-x-3.5 sm:rounded-2xl ${
                hovered
                  ? '-translate-x-2.5 -translate-y-2 -rotate-4 opacity-95 sm:-translate-x-3'
                  : '-translate-x-1 -translate-y-0.5 -rotate-2 opacity-75'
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

            {/* Right Back Print */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-2.5 top-0.5 z-0 aspect-[4/5] overflow-hidden rounded-xl border border-[#D7D5CC]/20 bg-[#1E2126] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inset-x-3.5 sm:rounded-2xl ${
                hovered
                  ? 'translate-x-2.5 -translate-y-1.5 rotate-4 opacity-95 sm:translate-x-3'
                  : 'translate-x-1 rotate-2 opacity-80'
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

            {/* Main Uncropped Cover Print */}
            <div className="relative z-10 aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#D7D5CC]/15 bg-[#111315] shadow-[0_10px_26px_rgba(0,0,0,0.42)] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 sm:rounded-2xl">
              <AnimatePresence mode="sync">
                <motion.img
                  key={frontPhoto.id}
                  src={frontPhoto.thumbSrc}
                  srcSet={`${frontPhoto.thumbSrc} 720w, ${frontPhoto.src} 1680w`}
                  sizes={
                    isFeatured
                      ? '(max-width: 768px) 90vw, 42vw'
                      : '(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 22vw'
                  }
                  alt={`${collection.displayTitle} photography by Oxygen Films Coimbatore — frame ${photoIdx + 1}`}
                  loading="lazy"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: 'easeInOut' }}
                  className="absolute inset-0 h-full w-full select-none object-contain p-1 sm:p-1.5"
                />
              </AnimatePresence>

              {/* Soft Neutral Indicator Bars */}
              <div
                className="pointer-events-none absolute inset-x-3 bottom-2 flex items-center gap-1"
                aria-hidden="true"
              >
                {Array.from({ length: Math.min(totalPhotos, 5) }).map((_, dotIdx) => {
                  const activeDot = photoIdx % Math.min(totalPhotos, 5) === dotIdx;
                  return (
                    <span
                      key={dotIdx}
                      className={`h-[2px] rounded-full transition-all duration-300 ${
                        activeDot ? 'w-4 bg-[#F1F0EA] sm:w-5' : 'w-1.5 bg-[#D7D5CC]/35'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Clean Compact Folder Pocket Label */}
          <div
            className={`mt-2 rounded-xl border border-[#D7D5CC]/12 bg-[#111315]/95 transition-colors duration-300 group-hover:border-[#858E7C]/45 sm:mt-3 sm:rounded-2xl ${
              isFeatured ? 'px-4 py-3.5 sm:px-5 sm:py-4' : 'px-2.5 py-2.5 sm:px-4 sm:py-3.5'
            }`}
          >
            <div
              className={`flex items-center justify-between gap-1.5 sm:gap-2.5 ${
                isFeatured ? '' : 'min-h-[2.65rem] sm:min-h-[3.25rem]'
              }`}
            >
              <div className="min-w-0">
                <h3
                  className={`font-serif font-normal leading-tight text-[#F1F0EA] ${
                    isFeatured
                      ? 'text-2xl sm:text-[1.75rem]'
                      : 'text-[0.95rem] sm:text-xl'
                  }`}
                >
                  {collection.displayTitle}
                </h3>
                <p
                  className={`mt-0.5 line-clamp-1 font-sans font-light text-[#777872] ${
                    isFeatured ? 'text-xs sm:text-sm' : 'hidden sm:block sm:text-xs'
                  }`}
                >
                  {collection.subtitle}
                </p>
              </div>

              <span
                className={`flex shrink-0 items-center justify-center rounded-full border border-[#D7D5CC]/25 text-[#F1F0EA] transition-all duration-300 group-hover:border-[#F1F0EA] group-hover:bg-[#F1F0EA] group-hover:text-[#111315] ${
                  isFeatured ? 'h-9 w-9' : 'h-6 w-6 sm:h-8 sm:w-8'
                }`}
              >
                <ArrowUpRight
                  className={`transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isFeatured ? 'h-4 w-4' : 'h-3 w-3 sm:h-3.5 sm:w-3.5'
                  }`}
                  strokeWidth={1.6}
                />
              </span>
            </div>
          </div>
        </div>
      </a>
    </motion.article>
  );
};
