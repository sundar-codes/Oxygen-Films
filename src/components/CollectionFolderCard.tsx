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
  const ratio = coverPhoto && coverPhoto.height > 0 ? `${coverPhoto.width} / ${coverPhoto.height}` : '4 / 5';

  return (
    <article className="group">
      <a
        href={`/collections/${collection.id}`}
        onClick={(e) => {
          e.preventDefault();
          onOpen(collection.id);
        }}
        aria-label={`Open ${collection.displayTitle} story (${collection.count} photographs)`}
        className="block w-full overflow-hidden rounded-xl border border-[#D8CEBC] bg-[#F9F5EC] text-left shadow-[0_14px_32px_-18px_rgba(18,56,46,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#075B43]/45 hover:bg-[#FFFFFF] hover:shadow-[0_22px_42px_-16px_rgba(18,56,46,0.22)] sm:rounded-2xl"
      >
        {/* Edge-to-Edge Natural-Aspect Photograph — Zero black or dark letterbox borders */}
        <div
          style={{ aspectRatio: ratio }}
          className="relative w-full overflow-hidden bg-[#EAE1D1]"
        >
          {!loaded && !failed && (
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-[#E5DBC8]"
            />
          )}

          {failed || !coverPhoto ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#E8DFCE] px-4 text-center text-[#435A50]">
              <ImageOff className="h-5 w-5 text-[#075B43]" strokeWidth={1.4} />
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
              alt={`${collection.displayTitle} wedding photography collection in Coimbatore — Oxygen Films`}
              loading={eager || isFeatured || cardIndex < 4 ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              onContextMenu={(e) => e.preventDefault()}
              className={`protected-media block h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.03] ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Clean Warm Cream & Forest Green Metadata Footer */}
        <div
          className={`flex items-end justify-between gap-2 px-3.5 py-3.5 sm:px-5 sm:py-4.5 ${
            isFeatured ? 'sm:py-5' : 'min-h-[4.25rem] sm:min-h-[5rem]'
          }`}
        >
          <div className="min-w-0">
            <p className="font-sans text-[9px] font-medium tracking-[0.16em] text-[#075B43] uppercase tabular-nums sm:text-[10px]">
              {collection.category} · {collection.count} Photos
            </p>
            <h3
              className={`mt-1 font-serif font-normal leading-tight text-[#18251F] transition-colors group-hover:text-[#075B43] ${
                isFeatured ? 'text-2xl sm:text-[1.75rem]' : 'text-[0.98rem] sm:text-xl'
              }`}
            >
              {collection.displayTitle}
            </h3>
            <p
              className={`mt-1 line-clamp-1 font-sans font-light text-[#435A50] ${
                isFeatured ? 'text-xs sm:text-sm' : 'hidden sm:block sm:text-xs'
              }`}
            >
              {collection.subtitle}
            </p>
          </div>

          <span
            className={`mb-0.5 flex shrink-0 items-center justify-center rounded-full border border-[#075B43]/28 text-[#075B43] transition-all duration-300 group-hover:border-[#075B43] group-hover:bg-[#075B43] group-hover:text-[#F3EBDD] ${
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
