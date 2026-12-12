import React, { useState } from 'react';
import { ArrowUpRight, ImageOff } from 'lucide-react';
import type { WeddingCollection } from '../data/driveManifest';

interface CollectionFolderCardProps {
  collection: WeddingCollection;
  cardIndex: number;
  onOpen: (collectionId: string) => void;
  variant?: 'grid' | 'featured';
  eager?: boolean;
}

export const CollectionFolderCard: React.FC<CollectionFolderCardProps> = ({
  collection,
  cardIndex,
  onOpen,
  variant = 'grid',
  eager = false,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const coverIndex =
    collection.initialCoverIndex < collection.photos.length
      ? collection.initialCoverIndex
      : 0;
  const coverPhoto = collection.photos[coverIndex] ?? collection.photos[0];
  const isFeatured = variant === 'featured';

  return (
    <article className="group">
      <a
        href={`/collections/${collection.id}`}
        onClick={(e) => {
          e.preventDefault();
          onOpen(collection.id);
        }}
        aria-label={`Open ${collection.folderName} collection (${collection.count} photographs)`}
        className="block w-full overflow-hidden rounded-2xl border border-[#111315]/10 bg-[#181A1D] p-2.5 text-left shadow-[0_18px_38px_-18px_rgba(17,19,21,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#858E7C]/60 hover:shadow-[0_26px_50px_-16px_rgba(17,19,21,0.36)] sm:rounded-3xl sm:p-4"
      >
        {/* Curated Uncropped Photograph Preview */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#D7D5CC]/14 bg-[#111315] sm:rounded-2xl">
          {!loaded && !failed && (
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-[#202327]"
            />
          )}

          {failed || !coverPhoto ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#141619] px-4 text-center text-[#777872]">
              <ImageOff className="h-5 w-5 text-[#858E7C]" strokeWidth={1.4} />
              <span className="font-sans text-[10px] tracking-[0.16em] uppercase">
                {collection.displayTitle}
              </span>
            </div>
          ) : (
            <img
              src={isFeatured ? coverPhoto.src : coverPhoto.thumbSrc}
              srcSet={
                isFeatured ? `${coverPhoto.thumbSrc} 720w, ${coverPhoto.src} 1680w` : undefined
              }
              sizes={isFeatured ? '(max-width: 640px) 92vw, 460px' : undefined}
              width={coverPhoto.width}
              height={coverPhoto.height}
              alt={`${collection.folderName} photography collection cover — Oxygen Films Coimbatore`}
              loading={eager || isFeatured || cardIndex < 4 ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              onContextMenu={(e) => e.preventDefault()}
              className={`protected-media h-full w-full object-contain p-1 transition-all duration-500 group-hover:scale-[1.02] sm:p-1.5 ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Clean Exhibition Metadata Footer */}
        <div
          className={`mt-2.5 flex items-end justify-between gap-2 px-1 sm:mt-3.5 sm:px-1.5 ${
            isFeatured ? 'py-1' : 'min-h-[3.3rem] sm:min-h-[4rem]'
          }`}
        >
          <div className="min-w-0">
            <p className="font-sans text-[9px] font-medium tracking-[0.16em] text-[#858E7C] uppercase tabular-nums sm:text-[10px]">
              {collection.count} Photographs
            </p>
            <h3
              className={`mt-1 font-serif font-normal leading-tight text-[#F1F0EA] transition-colors group-hover:text-[#D7D5CC] ${
                isFeatured ? 'text-2xl sm:text-[1.75rem]' : 'text-[0.95rem] sm:text-xl'
              }`}
            >
              {collection.folderName}
            </h3>
            <p
              className={`mt-1 line-clamp-1 font-sans font-light text-[#777872] ${
                isFeatured ? 'text-xs sm:text-sm' : 'hidden sm:block sm:text-xs'
              }`}
            >
              {collection.subtitle}
            </p>
          </div>

          <span
            className={`mb-0.5 flex shrink-0 items-center justify-center rounded-full border border-[#D7D5CC]/25 text-[#F1F0EA] transition-all duration-300 group-hover:border-[#F1F0EA] group-hover:bg-[#F1F0EA] group-hover:text-[#111315] ${
              isFeatured ? 'h-9 w-9' : 'h-7 w-7 sm:h-8 sm:w-8'
            }`}
          >
            <ArrowUpRight
              className={`transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                isFeatured ? 'h-4 w-4' : 'h-3.5 w-3.5'
              }`}
              strokeWidth={1.6}
            />
          </span>
        </div>
      </a>
    </article>
  );
};
