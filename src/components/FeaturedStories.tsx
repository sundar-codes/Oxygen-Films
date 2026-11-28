import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { FEATURED_STORIES, StoryCategory, StoryPhoto } from '../data/oxygenData';
import { Lightbox } from './Lightbox';

const CATEGORIES: StoryCategory[] = ['All', 'Portraits', 'Ceremonies', 'Couples', 'Soirée'];

const EditorialCard: React.FC<{
  photo: StoryPhoto;
  index: number;
  className?: string;
  aspectClass?: string;
  onOpen: () => void;
}> = ({ photo, index, className = '', aspectClass = 'aspect-[4/5]', onOpen }) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.7, delay: Math.min((index % 3) * 0.08, 0.24), ease: [0.22, 1, 0.36, 1] }}
    className={`group relative ${className}`}
  >
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View ${photo.title} in fullscreen gallery`}
      className="relative block w-full overflow-hidden border border-[#252923]/10 bg-[#103B2E]/5 text-left transition-colors duration-500 group-hover:border-[#B69A62]/60"
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <img
          src={photo.src}
          alt={photo.title}
          loading="lazy"
          style={{ objectPosition: photo.objectPosition }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />

        {/* Quiet gradient reveal only on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#103B2E]/85 via-[#103B2E]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 opacity-0 transition-all duration-500 group-hover:opacity-100">
          <div>
            <p className="font-serif text-xl text-[#F7F0DF] sm:text-2xl">{photo.title}</p>
            <p className="mt-0.5 font-sans text-[11px] tracking-[0.14em] text-[#B69A62]">
              {photo.moment}
            </p>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F7F0DF]/40 bg-[#103B2E]/50 text-[#F7F0DF]">
            <Expand className="h-4 w-4" strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </button>

    {/* Subtle architectural caption underneath on mobile/touch or quiet print caption */}
    <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#252923]/10 pb-2.5 lg:border-none lg:pb-0">
      <h3 className="font-serif text-lg text-[#252923] sm:text-xl">{photo.title}</h3>
      <span className="font-sans text-[11px] tracking-[0.16em] text-[#07583F]/80 uppercase">
        {photo.category}
      </span>
    </div>
  </motion.article>
);

export const FeaturedStories: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<StoryCategory>('All');
  const [showAllInDefault, setShowAllInDefault] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') {
      return showAllInDefault ? FEATURED_STORIES : FEATURED_STORIES.slice(0, 12);
    }
    return FEATURED_STORIES.filter((p) => p.category === activeCategory);
  }, [activeCategory, showAllInDefault]);

  const isAsymmetricAll = activeCategory === 'All' && filteredPhotos.length >= 12;

  return (
    <section
      id="stories"
      className="relative bg-[#F7F0DF] py-20 text-[#252923] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#B69A62]/30 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-sans text-xs tracking-[0.24em] text-[#07583F] uppercase">
              Curated Archive
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#252923] sm:text-5xl lg:text-[3.5rem]">
              Featured Stories
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#252923]/75">
            Honest frames selected for their light, emotion, and stillness—wedding portraits,
            ancestral rituals, and unscripted celebrations.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"
          role="tablist"
          aria-label="Filter photography stories by category"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-2 font-sans text-xs tracking-[0.2em] uppercase transition-colors ${
                  active ? 'font-medium text-[#07583F]' : 'text-[#252923]/60 hover:text-[#252923]'
                }`}
              >
                {category}
                {active && (
                  <motion.span
                    layoutId="story-filter-underline"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#B69A62]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Grid */}
        {isAsymmetricAll ? (
          <div className="mt-12 space-y-10 sm:space-y-14">
            {/* Cluster 1: Heroic 3:2 landscape paired with staggered editorial portrait */}
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
              <EditorialCard
                photo={filteredPhotos[0]}
                index={0}
                className="lg:col-span-7"
                aspectClass="aspect-[3/2]"
                onOpen={() => setLightboxIndex(0)}
              />
              <EditorialCard
                photo={filteredPhotos[1]}
                index={1}
                className="lg:col-span-5 lg:pt-12"
                aspectClass="aspect-[4/5]"
                onOpen={() => setLightboxIndex(1)}
              />
            </div>

            {/* Cluster 2: Staggered editorial trio */}
            <div className="grid items-start gap-8 md:grid-cols-3 lg:gap-10">
              <EditorialCard
                photo={filteredPhotos[2]}
                index={2}
                className="md:pt-10"
                aspectClass="aspect-[4/5]"
                onOpen={() => setLightboxIndex(2)}
              />
              <EditorialCard
                photo={filteredPhotos[3]}
                index={3}
                aspectClass="aspect-[4/5]"
                onOpen={() => setLightboxIndex(3)}
              />
              <EditorialCard
                photo={filteredPhotos[4]}
                index={4}
                className="md:pt-16"
                aspectClass="aspect-[4/5]"
                onOpen={() => setLightboxIndex(4)}
              />
            </div>

            {/* Cluster 3: Offset diptych + breathing space */}
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <EditorialCard
                photo={filteredPhotos[5]}
                index={5}
                className="lg:col-span-4"
                aspectClass="aspect-[4/5]"
                onOpen={() => setLightboxIndex(5)}
              />
              <EditorialCard
                photo={filteredPhotos[6]}
                index={6}
                className="lg:col-span-5 lg:col-start-6"
                aspectClass="aspect-[4/5]"
                onOpen={() => setLightboxIndex(6)}
              />
              <div className="hidden lg:col-span-2 lg:block">
                <div className="border-l border-[#B69A62]/45 pl-5">
                  <p className="font-serif text-2xl leading-snug italic text-[#07583F]">
                    “Held in silk, light, and memory.”
                  </p>
                  <p className="mt-3 font-sans text-[11px] tracking-[0.2em] text-[#252923]/60 uppercase">
                    OXYGEN Archive
                  </p>
                </div>
              </div>
            </div>

            {/* Cluster 4: 5-frame rhythmic grid */}
            <div className="grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {filteredPhotos.slice(7, 12).map((photo, offset) => (
                <EditorialCard
                  key={photo.id}
                  photo={photo}
                  index={7 + offset}
                  className={offset % 2 === 1 ? 'lg:pt-10' : ''}
                  aspectClass="aspect-[4/5]"
                  onOpen={() => setLightboxIndex(7 + offset)}
                />
              ))}
            </div>

            {/* Remaining archive if expanded */}
            {filteredPhotos.length > 12 && (
              <div className="grid items-start gap-8 pt-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {filteredPhotos.slice(12).map((photo, offset) => (
                  <EditorialCard
                    key={photo.id}
                    photo={photo}
                    index={12 + offset}
                    className={offset % 2 === 1 ? 'lg:pt-8' : ''}
                    aspectClass={photo.aspect === 'landscape' ? 'aspect-[3/2]' : 'aspect-[4/5]'}
                    onOpen={() => setLightboxIndex(12 + offset)}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-12 grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {filteredPhotos.map((photo, idx) => (
              <EditorialCard
                key={photo.id}
                photo={photo}
                index={idx}
                className={idx % 3 === 1 ? 'lg:pt-10' : ''}
                aspectClass={photo.aspect === 'landscape' ? 'aspect-[3/2]' : 'aspect-[4/5]'}
                onOpen={() => setLightboxIndex(idx)}
              />
            ))}
          </div>
        )}

        {activeCategory === 'All' && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllInDefault((v) => !v)}
              className="border border-[#07583F]/45 px-8 py-3.5 font-sans text-xs font-medium tracking-[0.22em] text-[#07583F] uppercase transition-all duration-300 hover:border-[#07583F] hover:bg-[#07583F] hover:text-[#F7F0DF]"
            >
              {showAllInDefault
                ? 'Show Curated Highlights'
                : `View Complete Selection (${FEATURED_STORIES.length} Works)`}
            </button>
          </div>
        )}
      </div>

      <Lightbox
        photos={filteredPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
};
