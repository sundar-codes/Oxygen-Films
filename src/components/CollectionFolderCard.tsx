import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, FolderOpen, Image as ImageIcon } from 'lucide-react';
import type { DrivePhoto, WeddingCollection } from '../data/driveManifest';

export interface FolderPreviewItem extends DrivePhoto {
  subfolderId?: string;
}

interface CollectionFolderCardProps {
  collection: WeddingCollection;
  cardIndex: number;
  onOpen: (collectionId: string) => void;
  onOpenPhoto?: (collectionId: string, photoIndex: number) => void;
  variant?: 'grid' | 'featured';
  openAllLabel?: string;
}

export const CollectionFolderCard: React.FC<CollectionFolderCardProps> = ({
  collection,
  cardIndex,
  onOpen,
  onOpenPhoto,
  variant = 'grid',
  openAllLabel,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(cardRef, { amount: 0.18 });
  const [hovered, setHovered] = useState(false);

  const [photoIdx, setPhotoIdx] = useState(
    collection.initialCoverIndex < collection.photos.length
      ? collection.initialCoverIndex
      : 0
  );

  const totalPhotos = collection.photos.length;

  // Auto-swap strictly within this folder's photographs while card is visible in viewport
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

  const frontPhoto: FolderPreviewItem = collection.photos[photoIdx] ?? collection.photos[0];
  const backLeftPhoto = collection.photos[(photoIdx + 1) % totalPhotos] ?? frontPhoto;
  const backRightPhoto = collection.photos[(photoIdx + 2) % totalPhotos] ?? frontPhoto;
  const isFeatured = variant === 'featured';
  const indexLabel = String(cardIndex + 1).padStart(2, '0');

  const handleOpenFolder = (e: React.MouseEvent) => {
    e.preventDefault();
    onOpen(collection.id);
  };

  const handleOpenPreviewItem = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (frontPhoto.subfolderId) {
      onOpen(frontPhoto.subfolderId);
      return;
    }
    if (onOpenPhoto) {
      onOpenPhoto(collection.id, photoIdx);
    } else {
      onOpen(collection.id);
    }
  };

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReducedMotion ? false : { opacity: 0.94, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setHovered(false)}
      className="group relative pt-4 sm:pt-5"
    >
      {/* Physical Folder Spine Tab showing original folder index & total count */}
      <div className="relative z-0 flex items-end justify-between pl-1.5 pr-2 sm:pl-2 sm:pr-3">
        <a
          href={openAllLabel ? '/collections' : `/collections/${collection.id}`}
          onClick={handleOpenFolder}
          className="inline-flex items-center gap-1.5 rounded-t-xl border border-b-0 border-[#111315]/15 bg-[#181A1D] px-2.5 py-1 shadow-[0_-4px_12px_rgba(17,19,21,0.06)] transition-colors hover:text-[#F1F0EA] sm:rounded-t-2xl sm:px-3.5 sm:py-1.5"
        >
          <FolderOpen className="h-3 w-3 text-[#858E7C]" strokeWidth={1.7} />
          <span className="font-sans text-[9px] font-medium tracking-[0.14em] text-[#D7D5CC] uppercase tabular-nums sm:text-[10px]">
            {indexLabel} · {collection.count} photos
          </span>
        </a>

        <span className="hidden pb-1 font-sans text-[10px] tracking-[0.16em] text-[#777872] uppercase transition-colors group-hover:text-[#111315] sm:inline">
          {collection.category}
        </span>
      </div>

      {/* Layered Photo Folder Sleeve */}
      <div
        className={`relative z-10 rounded-2xl border border-[#111315]/12 bg-[#181A1D] shadow-[0_18px_38px_-16px_rgba(17,19,21,0.28)] transition-all duration-400 group-hover:border-[#858E7C]/65 group-hover:shadow-[0_26px_52px_-16px_rgba(17,19,21,0.38)] sm:rounded-3xl ${
          isFeatured ? 'p-3.5 sm:p-5' : 'p-2 sm:p-3.5'
        }`}
      >
        {/* CLICK TARGET A: Main photograph & central folder area -> Opens dedicated Collection gallery or All Collections on Home */}
        <a
          href={openAllLabel ? '/collections' : `/collections/${collection.id}`}
          onClick={handleOpenFolder}
          aria-label={
            openAllLabel
              ? 'Open all wedding photography collections'
              : `Open ${collection.folderName} collection gallery (${collection.count} photographs)`
          }
          className="block w-full text-left focus-visible:outline-none"
        >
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

            {/* Front Active Uncropped Cover Photo */}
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
                  alt={`${collection.folderName} — ${frontPhoto.fileName} (${photoIdx + 1} of ${collection.count})`}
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

              {/* Bottom subtle position indicator bars */}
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

          {/* Original Folder Name + Open Folder Cue */}
          <div
            className={`mt-2 flex items-start justify-between gap-2 px-1 transition-opacity sm:mt-2.5 sm:px-1.5 ${
              isFeatured ? 'py-1' : 'min-h-[2.6rem] sm:min-h-[3.1rem]'
            }`}
          >
            <div className="min-w-0">
              <h3
                className={`font-serif font-normal leading-tight text-[#F1F0EA] transition-colors group-hover:text-[#D7D5CC] ${
                  isFeatured
                    ? 'text-2xl sm:text-[1.75rem]'
                    : 'text-[0.95rem] sm:text-xl'
                }`}
              >
                {collection.folderName}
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
              className={`shrink-0 pt-0.5 font-sans text-[9px] tracking-[0.14em] text-[#858E7C] uppercase sm:text-[10px] ${
                isFeatured ? 'inline' : 'hidden sm:inline'
              }`}
            >
              {openAllLabel || 'Open folder'}
            </span>
          </div>
        </a>

        {/* CLICK TARGET B: Active Preview Index + View Photo Arrow -> Opens this exact previewed photo in Lightbox */}
        <a
          href={`/collections/${collection.id}?photo=${photoIdx + 1}`}
          onClick={handleOpenPreviewItem}
          title={`View photograph ${photoIdx + 1} of ${collection.count} in Lightbox`}
          aria-label={`View currently displayed photograph ${photoIdx + 1} of ${collection.count} from ${collection.folderName} in lightbox`}
          className={`group/file mt-2 flex items-center justify-between gap-1.5 rounded-xl border border-[#D7D5CC]/16 bg-[#111315]/95 transition-all duration-250 hover:border-[#858E7C] hover:bg-[#111315] sm:mt-2.5 ${
            isFeatured ? 'px-4 py-2.5' : 'px-2.5 py-2 sm:px-3.5 sm:py-2.5'
          }`}
        >
          <span className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <ImageIcon
              className="h-3 w-3 shrink-0 text-[#858E7C] transition-colors group-hover/file:text-[#F1F0EA] sm:h-3.5 sm:w-3.5"
              strokeWidth={1.7}
            />
            <span
              className={`truncate font-sans text-[10px] tracking-[0.1em] text-[#D7D5CC] tabular-nums transition-colors group-hover/file:text-[#F1F0EA] sm:text-xs ${
                isFeatured ? 'inline' : 'hidden sm:inline'
              }`}
            >
              {String(photoIdx + 1).padStart(2, '0')} / {String(collection.count).padStart(2, '0')}
            </span>
          </span>

          <span className="flex shrink-0 items-center gap-1.5">
            <span className="font-sans text-[9px] tracking-[0.12em] text-[#D7D5CC] uppercase transition-colors group-hover/file:text-[#F1F0EA] sm:text-[10px]">
              View photo
            </span>
            <span
              className={`flex items-center justify-center rounded-full border border-[#D7D5CC]/25 text-[#F1F0EA] transition-all duration-250 group-hover/file:border-[#F1F0EA] group-hover/file:bg-[#F1F0EA] group-hover/file:text-[#111315] ${
                isFeatured ? 'h-7 w-7' : 'h-5.5 w-5.5 sm:h-6.5 sm:w-6.5'
              }`}
            >
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-250 group-hover/file:translate-x-0.5 group-hover/file:-translate-y-0.5"
                strokeWidth={1.7}
              />
            </span>
          </span>
        </a>
      </div>
    </motion.article>
  );
};
