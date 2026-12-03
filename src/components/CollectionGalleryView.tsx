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
  const [retryTokens, setRetryTokens] = useState<Record<string, number>>({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setLightboxIndex(null);
  }, [collection.id]);

  const markFailed = (photoId: string) => {
    setFailedPhotos((prev) => ({ ...prev, [photoId]: true }));
  };

  const retryPhoto = (photoId: string) => {
    setFailedPhotos((prev) => ({ ...prev, [photoId]: false }));
    setRetryTokens((prev) => ({ ...prev, [photoId]: (prev[photoId] ?? 0) + 1 }));
  };

  return (
    <section
      className="min-h-screen bg-[#F4F0E8] pt-24 pb-20 text-[#0B0B0D] sm:pt-28"
      onContextMenu={(e) => {
        if ((e.target as HTMLElement)?.tagName === 'IMG') {
          e.preventDefault();
        }
      }}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Back navigation + Collection header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0B0B0D]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <motion.button
              type="button"
              onClick={onBack}
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#0B0B0D]/20 bg-[#FAF8F4] px-4 py-2 font-sans text-xs tracking-[0.18em] text-[#0B0B0D]/85 uppercase transition-colors hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#F4F0E8]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 text-[#C5A477] transition-transform duration-300 group-hover:-translate-x-0.5"
                strokeWidth={1.7}
              />
              <span>All Collections</span>
            </motion.button>

            <p className="mt-5 font-sans text-[11px] tracking-[0.22em] text-[#8C8982] uppercase">
              {collection.category} · {collection.count} Photographs
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-[1.08] font-normal text-[#0B0B0D] sm:text-5xl">
              {collection.displayTitle}
            </h1>
            <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed font-light text-[#0B0B0D]/75">
              {collection.subtitle}
            </p>
          </div>

          <p className="font-sans text-[11px] tracking-[0.18em] text-[#8C8982] uppercase">
            Click to view · Pinch to zoom
          </p>
        </div>

        {/* Pill Quick Switcher across all Collections */}
        <div
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
          role="navigation"
          aria-label="Switch wedding collection"
        >
          {WEDDING_COLLECTIONS.map((item) => {
            const active = item.id === collection.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onSwitchCollection(item.id)}
                whileTap={{ scale: 0.96 }}
                className={`shrink-0 rounded-full border px-4 py-2 font-sans text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? 'border-[#0B0B0D] bg-[#0B0B0D] text-[#F4F0E8]'
                    : 'border-[#0B0B0D]/15 bg-[#FAF8F4] text-[#0B0B0D]/75 hover:border-[#C5A477] hover:text-[#0B0B0D]'
                }`}
              >
                {item.displayTitle} ({item.count})
              </motion.button>
            );
          })}
        </div>

        {/* Empty collection state */}
        {collection.photos.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[#C5A477]/35 bg-[#FAF8F4] px-6 py-16 text-center">
            <ImageOff className="mx-auto h-7 w-7 text-[#8C8982]" strokeWidth={1.4} />
            <h2 className="mt-4 font-serif text-2xl font-normal text-[#0B0B0D]">
              Photographs Unavailable
            </h2>
            <p className="mt-2 font-sans text-sm font-light text-[#8C8982]">
              This collection currently has no displayable photographs.
            </p>
          </div>
        ) : (
          /* Natural-Aspect Masonry Gallery — zero cropping on mobile or desktop */
          <div className="mt-9 columns-1 gap-5 space-y-5 sm:columns-2 sm:gap-6 sm:space-y-6 lg:columns-3">
            {collection.photos.map((photo, idx) => {
              const hasError = Boolean(failedPhotos[photo.id]);
              const retryKey = retryTokens[photo.id] ?? 0;

              return (
                <motion.figure
                  key={photo.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.06 }}
                  transition={{ duration: 0.5, delay: Math.min((idx % 3) * 0.05, 0.15) }}
                  className="group break-inside-avoid"
                >
                  {hasError ? (
                    <div
                      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                      className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border border-[#C5A477]/30 bg-[#FAF8F4] p-6 text-center"
                    >
                      <ImageOff className="h-6 w-6 text-[#8C8982]" strokeWidth={1.4} />
                      <p className="font-sans text-xs font-light text-[#8C8982]">
                        Unable to display photograph
                      </p>
                      <button
                        type="button"
                        onClick={() => retryPhoto(photo.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#0B0B0D]/20 px-3.5 py-1.5 font-sans text-[10px] tracking-[0.16em] text-[#0B0B0D] uppercase transition-colors hover:border-[#C5A477] hover:bg-[#0B0B0D] hover:text-[#F4F0E8]"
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
                      className="relative block w-full overflow-hidden rounded-2xl border border-[#0B0B0D]/10 bg-[#FAF8F4] text-left shadow-[0_12px_30px_-14px_rgba(11,11,13,0.18)] transition-all duration-300 hover:border-[#C5A477] hover:shadow-[0_18px_38px_-12px_rgba(11,11,13,0.28)]"
                    >
                      <div
                        style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                        className="relative w-full overflow-hidden bg-[#E9E4D9]"
                      >
                        <img
                          key={`${photo.id}-${retryKey}`}
                          src={photo.thumbSrc}
                          srcSet={`${photo.thumbSrc} 720w, ${photo.src} 1680w`}
                          sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 31vw"
                          width={photo.width}
                          height={photo.height}
                          alt={photo.alt}
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          draggable={false}
                          onContextMenu={(e) => e.preventDefault()}
                          onError={() => markFailed(photo.id)}
                          className="block h-auto w-full select-none transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                        />

                        <div className="pointer-events-none absolute inset-0 bg-[#0B0B0D]/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <span className="pointer-events-none absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F0E8]/45 bg-[#0B0B0D]/65 text-[#F4F0E8] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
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

        {/* Bottom Back Pill CTA */}
        <div className="mt-14 flex justify-center border-t border-[#0B0B0D]/15 pt-10">
          <motion.button
            type="button"
            onClick={onBack}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 rounded-full border border-[#0B0B0D] bg-[#0B0B0D] px-8 py-3.5 font-sans text-xs font-medium tracking-[0.2em] text-[#F4F0E8] uppercase transition-colors hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={1.6}
            />
            <span>Return to Collections</span>
          </motion.button>
        </div>
      </div>

      <Lightbox
        photos={collection.photos}
        collectionLabel={collection.displayTitle}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
};
