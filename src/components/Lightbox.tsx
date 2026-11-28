import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { StoryPhoto } from '../data/oxygenData';

interface LightboxProps {
  photos: StoryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  activeIndex,
  onClose,
  onSelect,
}) => {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const current = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + photos.length) % photos.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onSelect]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          key="editorial-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#103B2E]/96 p-4 text-[#F7F0DF] backdrop-blur-md sm:p-8"
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1400px] items-center justify-between border-b border-[#B69A62]/20 pb-3.5"
          >
            <div className="flex items-center gap-4">
              <span className="font-sans text-xs tracking-[0.24em] text-[#B69A62]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <span className="hidden h-3 w-px bg-[#B69A62]/30 sm:inline-block" />
              <span className="hidden font-sans text-xs tracking-[0.18em] text-[#F7F0DF]/75 uppercase sm:inline-block">
                {current.category}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery viewer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F0DF]/25 text-[#F7F0DF] transition-colors hover:border-[#B69A62] hover:text-[#B69A62]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Center artwork stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-4 flex min-h-0 w-full max-w-[1200px] flex-1 items-center justify-center"
          >
            <button
              type="button"
              onClick={() => onSelect((activeIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photograph"
              className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F0DF]/20 bg-[#103B2E]/70 text-[#F7F0DF] transition-colors hover:border-[#B69A62] hover:text-[#B69A62] sm:left-2"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={current.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full flex-col items-center justify-center px-12 sm:px-16"
              >
                <img
                  src={current.src}
                  alt={current.title}
                  className="max-h-[66vh] w-auto max-w-full border border-[#B69A62]/25 object-contain shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
                />
                <figcaption className="mt-4 text-center">
                  <p className="font-serif text-2xl font-normal text-[#F7F0DF] sm:text-3xl">
                    {current.title}
                  </p>
                  <p className="mt-1 font-sans text-xs tracking-[0.16em] text-[#B69A62]">
                    {current.moment}
                  </p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onSelect((activeIndex + 1) % photos.length)}
              aria-label="Next photograph"
              className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F0DF]/20 bg-[#103B2E]/70 text-[#F7F0DF] transition-colors hover:border-[#B69A62] hover:text-[#B69A62] sm:right-2"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Thumbnail filmstrip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1100px] items-center justify-center gap-2 overflow-x-auto border-t border-[#B69A62]/20 pt-3.5 pb-1"
          >
            {photos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(idx)}
                aria-label={`Jump to ${item.title}`}
                className={`relative h-12 w-10 shrink-0 overflow-hidden border transition-all duration-300 ${
                  idx === activeIndex
                    ? 'scale-105 border-[#B69A62] opacity-100'
                    : 'border-transparent opacity-45 hover:opacity-80'
                }`}
              >
                <img
                  src={item.src}
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: item.objectPosition }}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
