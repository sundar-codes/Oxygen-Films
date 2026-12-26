import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Expand, ImageOff, RefreshCw } from 'lucide-react';
import { WEDDING_COLLECTIONS, type WeddingCollection } from '../data/driveManifest';
import { Lightbox } from './Lightbox';

interface CollectionGalleryViewProps {
  collection: WeddingCollection;
  onBack: () => void;
  onSwitchCollection: (collectionId: string) => void;
}

export const CollectionGalleryView: React.FC<CollectionGalleryViewProps> = ({
  collection,
  onBack,
  onSwitchCollection,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const [loadedPhotos, setLoadedPhotos] = useState<Record<string, boolean>>({});
  const [retryTokens, setRetryTokens] = useState<Record<string, number>>({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setLightboxIndex(null);
  }, [collection.id]);

  const markFailed = (photoId: string) => {
    setFailedPhotos((prev) => ({ ...prev, [photoId]: true }));
  };

  const markLoaded = (photoId: string) => {
    setLoadedPhotos((prev) => ({ ...prev, [photoId]: true }));
  };

  const retryPhoto = (photoId: string) => {
    setFailedPhotos((prev) => ({ ...prev, [photoId]: false }));
    setLoadedPhotos((prev) => ({ ...prev, [photoId]: false }));
    setRetryTokens((prev) => ({ ...prev, [photoId]: (prev[photoId] ?? 0) + 1 }));
  };

  return (
    <section
      className="min-h-screen bg-[#F3EBDD] pt-24 pb-20 text-[#18251F] sm:pt-28"
      onContextMenu={(e) => {
        if ((e.target as HTMLElement)?.tagName === 'IMG') {
          e.preventDefault();
        }
      }}
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
        {/* Back link & Collection Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#D8CEBC] pb-7 lg:flex-row lg:items-end">
          <div>
            <a
              href="/collections"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
              className="group inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] text-[#435A50] uppercase transition-colors hover:text-[#075B43]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 text-[#075B43] transition-transform duration-300 group-hover:-translate-x-1"
                strokeWidth={1.7}
              />
              <span>All Collections</span>
            </a>

            <p className="mt-4 font-sans text-[11px] font-medium tracking-[0.22em] text-[#075B43] uppercase">
              {collection.category} · {collection.count} Photographs
            </p>
            <h1 className="mt-1.5 font-serif text-4xl leading-[1.08] font-normal text-[#18251F] sm:text-5xl">
              {collection.displayTitle}
            </h1>
            <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed font-light text-[#435A50]">
              {collection.subtitle}
            </p>
          </div>

          <p className="font-sans text-[11px] tracking-[0.16em] text-[#435A50] uppercase">
            Click to view · Pinch to zoom
          </p>
        </div>

        {/* Clean Single-Row Scrollable Text Collection Switcher */}
        <nav
          className="no-scrollbar mt-5 flex items-center gap-5 overflow-x-auto border-b border-[#D8CEBC] pb-0.5 whitespace-nowrap sm:gap-7"
          aria-label="Switch wedding collection"
        >
          {WEDDING_COLLECTIONS.map((item) => {
            const active = item.id === collection.id;
            return (
              <a
                key={item.id}
                href={`/collections/${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSwitchCollection(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative shrink-0 pb-3 font-sans text-xs tracking-[0.14em] uppercase transition-colors ${
                  active
                    ? 'font-medium text-[#18251F]'
                    : 'text-[#435A50] hover:text-[#075B43]'
                }`}
              >
                <span>{item.displayTitle}</span>
                <sup
                  className={`ml-1 font-sans text-[9px] tabular-nums ${
                    active ? 'text-[#075B43]' : 'text-[#789487]'
                  }`}
                >
                  {String(item.count).padStart(2, '0')}
                </sup>
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#075B43]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Empty collection state */}
        {collection.photos.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#D8CEBC] bg-[#F9F5EC] px-6 py-16 text-center">
            <ImageOff className="mx-auto h-7 w-7 text-[#789487]" strokeWidth={1.4} />
            <h2 className="mt-4 font-serif text-2xl font-normal text-[#18251F]">
              Photographs Unavailable
            </h2>
            <p className="mt-2 font-sans text-sm font-light text-[#435A50]">
              This collection currently has no displayable photographs.
            </p>
          </div>
        ) : (
          /* Natural-Aspect Masonry Gallery — optimized 720w thumbnails on grid, full-res in Lightbox */
          <div className="mt-8 columns-1 gap-4 space-y-4 sm:columns-2 sm:gap-6 sm:space-y-6 lg:columns-3">
            {collection.photos.map((photo, idx) => {
              const hasError = Boolean(failedPhotos[photo.id]);
              const isLoaded = Boolean(loadedPhotos[photo.id]);
              const retryKey = retryTokens[photo.id] ?? 0;

              return (
                <motion.figure
                  key={photo.id}
                  initial={{ opacity: 0.94, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: Math.min((idx % 3) * 0.04, 0.12) }}
                  className="group break-inside-avoid"
                >
                  {hasError ? (
                    <div
                      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                      className="flex w-full flex-col items-center justify-center gap-3 rounded-xl border border-[#D8CEBC] bg-[#F9F5EC] p-6 text-center"
                    >
                      <ImageOff className="h-6 w-6 text-[#789487]" strokeWidth={1.4} />
                      <p className="font-sans text-xs font-light text-[#435A50]">
                        Unable to display photograph
                      </p>
                      <button
                        type="button"
                        onClick={() => retryPhoto(photo.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#075B43]/30 px-3.5 py-1.5 font-sans text-[10px] tracking-[0.16em] text-[#075B43] uppercase transition-colors hover:bg-[#075B43] hover:text-[#F3EBDD]"
                      >
                        <RefreshCw className="h-3 w-3" />
                        <span>Retry</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`View photograph ${idx + 1} of ${collection.count} in ${collection.displayTitle}`}
                      className="relative block w-full overflow-hidden rounded-xl bg-[#E8DFCE] text-left shadow-[0_10px_26px_-14px_rgba(18,56,46,0.18)] transition-all duration-300 hover:shadow-[0_18px_36px_-14px_rgba(18,56,46,0.28)] sm:rounded-2xl"
                    >
                      <div
                        style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                        className="relative w-full overflow-hidden bg-[#E5DBC8]"
                      >
                        {!isLoaded && (
                          <div className="absolute inset-0 animate-pulse bg-[#D8CEBC]" />
                        )}
                        <img
                          key={`${photo.id}-${retryKey}`}
                          src={photo.thumbSrc}
                          width={photo.width}
                          height={photo.height}
                          alt={`${collection.displayTitle} photography by Oxygen Films Coimbatore — frame ${idx + 1}`}
                          loading={idx < 4 ? 'eager' : 'lazy'}
                          decoding="async"
                          draggable={false}
                          onDragStart={(e) => e.preventDefault()}
                          onContextMenu={(e) => e.preventDefault()}
                          onLoad={() => markLoaded(photo.id)}
                          onError={() => markFailed(photo.id)}
                          className={`protected-media block h-auto w-full object-contain transition-all duration-500 ease-out group-hover:scale-[1.02] ${
                            isLoaded ? 'opacity-100' : 'opacity-0'
                          }`}
                        />

                        <div className="pointer-events-none absolute inset-0 bg-[#12382E]/14 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <span className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#F3EBDD]/55 bg-[#12382E]/75 text-[#F3EBDD] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                          <Expand className="h-3.5 w-3.5" strokeWidth={1.6} />
                        </span>
                      </div>
                    </button>
                  )}
                </motion.figure>
              );
            })}
          </div>
        )}

        {/* Back CTA */}
        <div className="mt-14 flex justify-center border-t border-[#D8CEBC] pt-10">
          <a
            href="/collections"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#075B43] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.18em] text-[#F3EBDD] uppercase transition-colors hover:bg-[#12382E]"
          >
            <ArrowLeft
              className="h-4 w-4 text-[#C6A66B] transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={1.6}
            />
            <span>Back to All Collections</span>
          </a>
        </div>
      </div>

      <Lightbox
        photos={collection.photos}
        collectionLabel={collection.folderName}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
};
