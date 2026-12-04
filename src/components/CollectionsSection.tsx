import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { DRIVE_STATS, WEDDING_COLLECTIONS } from '../data/driveManifest';
import { CollectionFolderCard } from './CollectionFolderCard';

interface CollectionsSectionProps {
  onOpenCollection: (collectionId: string) => void;
  onOpenPhoto?: (collectionId: string, photoIndex: number) => void;
  onNavigate?: (path: string) => void;
}

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  onOpenCollection,
  onOpenPhoto,
  onNavigate,
}) => {
  // Derive categories dynamically strictly from verified Drive folder dataset
  const categoryOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of WEDDING_COLLECTIONS) {
      counts.set(c.category, (counts.get(c.category) ?? 0) + 1);
    }
    return [
      { label: 'All', count: WEDDING_COLLECTIONS.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, []);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const visibleCollections = useMemo(() => {
    if (selectedCategory === 'All') return WEDDING_COLLECTIONS;
    return WEDDING_COLLECTIONS.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="collections"
      className="min-h-screen bg-[#F1F0EA] pt-24 pb-20 text-[#111315] sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
        {onNavigate && (
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="group mb-5 inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] text-[#777872] uppercase transition-colors hover:text-[#111315]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Home</span>
          </a>
        )}

        {/* Editorial Gallery Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#D7D5CC] pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-[11px] tracking-[0.24em] text-[#777872] uppercase">
              Curated Albums · {DRIVE_STATS.totalPhotoFolders} Collections ·{' '}
              {DRIVE_STATS.totalPhotos} Photographs
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-[1.08] font-normal text-[#111315] sm:text-5xl">
              Wedding Photography Collections
            </h1>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#777872]">
            Every celebration photographed by Oxygen Films in Coimbatore is preserved in its own
            unedited folder album. Select any folder to explore the complete story.
          </p>
        </div>

        {/* Minimal Editorial Text Category Index — single-row scrollable on mobile, zero scrollbar clutter */}
        <div
          className="no-scrollbar mt-6 flex items-center gap-6 overflow-x-auto border-b border-[#D7D5CC]/70 pb-0.5 whitespace-nowrap sm:gap-8"
          role="tablist"
          aria-label="Filter wedding photography collections by category"
        >
          {categoryOptions.map((cat) => {
            const active = selectedCategory === cat.label;
            return (
              <button
                key={cat.label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.label)}
                className={`relative shrink-0 pb-3 font-sans text-xs tracking-[0.14em] uppercase transition-colors ${
                  active
                    ? 'font-medium text-[#111315]'
                    : 'font-normal text-[#777872] hover:text-[#111315]'
                }`}
              >
                <span>{cat.label}</span>
                <sup
                  className={`ml-1 font-sans text-[9px] tabular-nums ${
                    active ? 'text-[#858E7C]' : 'text-[#777872]/80'
                  }`}
                >
                  {String(cat.count).padStart(2, '0')}
                </sup>
                {active && (
                  <motion.span
                    layoutId="collections-editorial-underline"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#858E7C]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Exact 2-column mobile grid & 3–4 column desktop grid */}
        <div className="mt-7 grid grid-cols-2 items-start gap-x-3.5 gap-y-5 sm:mt-9 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-7">
          {visibleCollections.map((collection, idx) => (
            <CollectionFolderCard
              key={collection.id}
              collection={collection}
              cardIndex={idx}
              onOpen={onOpenCollection}
              onOpenPhoto={onOpenPhoto}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
