import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import { STORY_ARCHIVE, StoryCategory, StoryPhoto } from '../data/oxygenData';
import { Lightbox } from './Lightbox';

const CATEGORIES: StoryCategory[] = ['All', 'Portraits', 'Ceremonies', 'Couples', 'Soirée'];

const FrameTile: React.FC<{
  photo: StoryPhoto;
  aspectClass?: string;
  onOpen: () => void;
}> = ({ photo, aspectClass = 'aspect-[4/5]', onOpen }) => (
  <article className="group">
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open ${photo.title} in fullscreen gallery`}
      className="relative block w-full overflow-hidden border border-[#252923]/12 bg-[#103B2E]/5 text-left transition-colors duration-500 group-hover:border-[#B69A62]/70"
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <img
          src={photo.src}
          alt={photo.title}
          loading="lazy"
          draggable={false}
          style={{ objectPosition: photo.objectPosition }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#103B2E]/80 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
        <span className="pointer-events-none absolute right-4 bottom-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#F7F0DF]/40 bg-[#103B2E]/60 text-[#F7F0DF] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
        </span>
      </div>
    </button>
    <div className="mt-2.5 flex items-baseline justify-between gap-3">
      <h3 className="font-serif text-lg text-[#252923]">{photo.title}</h3>
      <span className="font-sans text-[10px] tracking-[0.18em] text-[#07583F]/80 uppercase">
        {photo.moment}
      </span>
    </div>
  </article>
);

export const StoryArchive: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<StoryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; scrollLeft: number; dragged: boolean }>({
    x: 0,
    scrollLeft: 0,
    dragged: false,
  });

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return STORY_ARCHIVE;
    return STORY_ARCHIVE.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Showcase displays 1 large lead + 3 asymmetric frames (4 total); remaining go into draggable horizontal gallery
  const showcasePhotos = filteredPhotos.slice(0, 4);
  const carouselPhotos = filteredPhotos.slice(4);

  const openPhoto = (photo: StoryPhoto) => {
    const idx = filteredPhotos.findIndex((p) => p.id === photo.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const scrollRail = (direction: 'prev' | 'next') => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = railRef.current;
    if (!el) return;
    dragStartRef.current = { x: e.pageX, scrollLeft: el.scrollLeft, dragged: false };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = railRef.current;
    if (!el || e.buttons !== 1) return;
    const delta = e.pageX - dragStartRef.current.x;
    if (Math.abs(delta) > 6) dragStartRef.current.dragged = true;
    el.scrollLeft = dragStartRef.current.scrollLeft - delta;
  };

  return (
    <section id="stories" className="relative bg-[#F7F0DF] py-16 text-[#252923] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Compact Header & Category Filters */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#B69A62]/30 pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-xs tracking-[0.24em] text-[#07583F] uppercase">
              The Story Archive
            </p>
            <h2 className="mt-2 font-serif text-4xl leading-[1.08] font-normal text-[#252923] sm:text-5xl">
              Frames That Stay
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
            role="tablist"
            aria-label="Filter story archive"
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
                  className={`relative pb-1.5 font-sans text-xs tracking-[0.2em] uppercase transition-colors ${
                    active ? 'font-medium text-[#07583F]' : 'text-[#252923]/60 hover:text-[#252923]'
                  }`}
                >
                  {category}
                  {active && (
                    <motion.span
                      layoutId="archive-tab-line"
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#B69A62]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Showcase: 1 large featured + up to 3 smaller complementary frames */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid items-start gap-7 lg:grid-cols-12 lg:gap-9"
        >
          {/* Large Featured Photograph */}
          {showcasePhotos[0] && (
            <div className="lg:col-span-6">
              <FrameTile
                photo={showcasePhotos[0]}
                aspectClass="aspect-[4/5]"
                onOpen={() => openPhoto(showcasePhotos[0])}
              />
            </div>
          )}

          {/* Complementary Asymmetric Trio */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:col-span-6">
            {showcasePhotos[1] && (
              <div className="sm:col-span-2">
                <FrameTile
                  photo={showcasePhotos[1]}
                  aspectClass="aspect-[5/4]"
                  onOpen={() => openPhoto(showcasePhotos[1])}
                />
              </div>
            )}
            {showcasePhotos[2] && (
              <div>
                <FrameTile
                  photo={showcasePhotos[2]}
                  aspectClass="aspect-[4/5]"
                  onOpen={() => openPhoto(showcasePhotos[2])}
                />
              </div>
            )}
            {showcasePhotos[3] && (
              <div className="sm:pt-8">
                <FrameTile
                  photo={showcasePhotos[3]}
                  aspectClass="aspect-[4/5]"
                  onOpen={() => openPhoto(showcasePhotos[3])}
                />
              </div>
            )}
          </div>
        </motion.div>

        {/* Horizontal Draggable Gallery for Additional Frames */}
        {carouselPhotos.length > 0 && (
          <div className="mt-12 border-t border-[#B69A62]/25 pt-8">
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="font-sans text-[11px] tracking-[0.22em] text-[#07583F] uppercase">
                Archive Filmstrip · Drag or Browse ({carouselPhotos.length})
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRail('prev')}
                  aria-label="Scroll archive left"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#07583F]/30 text-[#07583F] transition-colors hover:border-[#07583F] hover:bg-[#07583F] hover:text-[#F7F0DF]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail('next')}
                  aria-label="Scroll archive right"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#07583F]/30 text-[#07583F] transition-colors hover:border-[#07583F] hover:bg-[#07583F] hover:text-[#F7F0DF]"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div
              ref={railRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              className="flex cursor-grab gap-6 overflow-x-auto pb-3 select-none active:cursor-grabbing"
              style={{ scrollbarWidth: 'thin' }}
            >
              {carouselPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="w-[72vw] shrink-0 sm:w-[44vw] md:w-[30vw] lg:w-[270px]"
                >
                  <FrameTile
                    photo={photo}
                    aspectClass="aspect-[4/5]"
                    onOpen={() => {
                      if (!dragStartRef.current.dragged) openPhoto(photo);
                    }}
                  />
                </div>
              ))}
            </div>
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
