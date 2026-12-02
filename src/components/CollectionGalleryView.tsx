import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Expand } from 'lucide-react';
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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setLightboxIndex(null);
  }, [collection.id]);

  return (
    <section className="min-h-screen bg-[#F4F0E8] pt-24 pb-20 text-[#0B0B0D] sm:pt-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Back navigation + Collection metadata */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0B0B0D]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.2em] text-[#0B0B0D]/75 uppercase transition-colors hover:text-[#0B0B0D]"
            >
              <ArrowLeft className="h-4 w-4 text-[#C5A477]" />
              <span>Back to All Collections</span>
            </button>

            <p className="mt-5 font-sans text-[11px] tracking-[0.22em] text-[#8C8982] uppercase">
              Drive Folder · {collection.folderName} · {collection.count} Photographs
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-[1.08] font-normal text-[#0B0B0D] sm:text-5xl">
              {collection.displayTitle}
            </h1>
            <p className="mt-2 max-w-xl font-sans text-sm font-light text-[#0B0B0D]/75">
              {collection.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="self-start border border-[#0B0B0D]/25 px-5 py-2.5 font-sans text-xs tracking-[0.18em] text-[#0B0B0D] uppercase transition-colors hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#F4F0E8] lg:self-auto"
          >
            All Collections ({WEDDING_COLLECTIONS.length})
          </button>
        </div>

        {/* Quick switcher across all 10 Drive folders */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
          {WEDDING_COLLECTIONS.map((item) => {
            const active = item.id === collection.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSwitchCollection(item.id)}
                className={`shrink-0 border px-3.5 py-2 font-sans text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? 'border-[#0B0B0D] bg-[#0B0B0D] text-[#F4F0E8]'
                    : 'border-[#0B0B0D]/15 bg-[#FAF8F4] text-[#0B0B0D]/75 hover:border-[#C5A477] hover:text-[#0B0B0D]'
                }`}
              >
                {item.displayTitle} ({item.count})
              </button>
            );
          })}
        </div>

        {/* Natural-Aspect Masonry Gallery (NO object-fit: cover cropping!) */}
        <div className="mt-9 columns-1 gap-5 space-y-5 sm:columns-2 sm:gap-6 sm:space-y-6 lg:columns-3">
          {collection.photos.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.5, delay: Math.min((idx % 3) * 0.05, 0.15) }}
              className="group break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${photo.fileName} from ${collection.displayTitle} in full resolution`}
                className="relative block w-full overflow-hidden border border-[#0B0B0D]/10 bg-[#FAF8F4] text-left transition-colors duration-300 hover:border-[#C5A477]"
              >
                <div
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                  className="relative w-full overflow-hidden bg-[#E9E4D9]"
                >
                  <img
                    src={photo.thumbSrc}
                    srcSet={`${photo.thumbSrc} 720w, ${photo.src} 1680w`}
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 31vw"
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    className="block h-auto w-full transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-[#0B0B0D]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#F4F0E8]/40 bg-[#0B0B0D]/65 text-[#F4F0E8] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </button>

              <figcaption className="mt-2 flex items-center justify-between px-0.5 font-sans text-[11px] text-[#8C8982]">
                <span>{photo.fileName}</span>
                <span>
                  {String(idx + 1).padStart(2, '0')} / {String(collection.count).padStart(2, '0')}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Bottom Back CTA */}
        <div className="mt-14 flex justify-center border-t border-[#0B0B0D]/15 pt-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-3 border border-[#0B0B0D] bg-[#0B0B0D] px-8 py-3.5 font-sans text-xs font-medium tracking-[0.2em] text-[#F4F0E8] uppercase transition-colors hover:bg-[#C5A477] hover:border-[#C5A477] hover:text-[#0B0B0D]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Collections</span>
          </button>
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
