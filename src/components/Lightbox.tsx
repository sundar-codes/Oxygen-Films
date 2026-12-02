import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { DrivePhoto } from '../data/driveManifest';

interface LightboxProps {
  photos: DrivePhoto[];
  collectionLabel: string;
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  collectionLabel,
  activeIndex,
  onClose,
  onSelect,
}) => {
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const touchStartX = useRef<number | null>(null);
  const dragging = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const current = isOpen && activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    setZoomed(false);
    setPan({ x: 0, y: 0 });
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + photos.length) % photos.length);
      if (e.key === '+' || e.key === '=') setZoomed(true);
      if (e.key === '-') {
        setZoomed(false);
        setPan({ x: 0, y: 0 });
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onSelect]);

  const toggleZoom = () => {
    setZoomed((z) => {
      if (z) setPan({ x: 0, y: 0 });
      return !z;
    });
  };

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          key="editorial-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${collectionLabel} — ${current.fileName}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          onTouchStart={(e) => {
            if (!zoomed) touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (zoomed || touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 45) {
              if (delta < 0) onSelect((activeIndex + 1) % photos.length);
              else onSelect((activeIndex - 1 + photos.length) % photos.length);
            }
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0B0D]/97 p-4 text-[#F4F0E8] backdrop-blur-md sm:p-7"
        >
          {/* Header bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1400px] items-center justify-between border-b border-[#C5A477]/20 pb-3"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="font-sans text-xs tracking-[0.22em] text-[#C5A477]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <span className="h-3 w-px bg-[#C5A477]/30" />
              <span className="font-sans text-xs tracking-[0.16em] text-[#F4F0E8]/85 uppercase">
                {collectionLabel}
              </span>
              <span className="hidden font-sans text-xs text-[#8C8982] md:inline">
                {current.fileName} · {current.width}×{current.height}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleZoom}
                aria-label={zoomed ? 'Zoom out photograph' : 'Zoom in photograph'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F0E8]/25 text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:text-[#C5A477]"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery viewer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F0E8]/25 text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:text-[#C5A477]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Center high-res image stage (never cropped, full contain) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-3 flex min-h-0 w-full max-w-[1300px] flex-1 items-center justify-center overflow-hidden"
          >
            <button
              type="button"
              onClick={() => onSelect((activeIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photograph"
              className="absolute left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F0E8]/20 bg-[#0B0B0D]/75 text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:text-[#C5A477] sm:left-2 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={current.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full max-w-full flex-col items-center justify-center px-11 sm:px-16"
              >
                <div
                  onMouseDown={(e) => {
                    if (!zoomed) return;
                    dragging.current = {
                      active: true,
                      startX: e.clientX,
                      startY: e.clientY,
                      origX: pan.x,
                      origY: pan.y,
                    };
                  }}
                  onMouseMove={(e) => {
                    if (!zoomed || !dragging.current.active) return;
                    setPan({
                      x: dragging.current.origX + (e.clientX - dragging.current.startX),
                      y: dragging.current.origY + (e.clientY - dragging.current.startY),
                    });
                  }}
                  onMouseUp={() => {
                    dragging.current.active = false;
                  }}
                  onMouseLeave={() => {
                    dragging.current.active = false;
                  }}
                  onClick={toggleZoom}
                  className={`relative overflow-hidden ${zoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
                >
                  <img
                    src={current.src}
                    alt={current.alt}
                    draggable={false}
                    style={{
                      transform: zoomed ? `translate(${pan.x}px, ${pan.y}px) scale(1.9)` : 'none',
                      transition: dragging.current.active ? 'none' : 'transform 0.28s ease-out',
                    }}
                    className="max-h-[70vh] w-auto max-w-full border border-[#C5A477]/20 object-contain shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
                  />
                </div>
                <figcaption className="mt-3 text-center font-sans text-xs tracking-[0.14em] text-[#8C8982]">
                  {current.fileName} · {zoomed ? 'Drag to inspect · Click to reset' : 'Click image or + to zoom'}
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onSelect((activeIndex + 1) % photos.length)}
              aria-label="Next photograph"
              className="absolute right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F0E8]/20 bg-[#0B0B0D]/75 text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:text-[#C5A477] sm:right-2 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Thumbnail strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1200px] items-center gap-2 overflow-x-auto border-t border-[#C5A477]/20 pt-3 pb-1"
          >
            {photos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(idx)}
                aria-label={`View ${item.fileName}`}
                className={`relative h-12 w-12 shrink-0 overflow-hidden border bg-[#131316] transition-all duration-200 ${
                  idx === activeIndex
                    ? 'scale-105 border-[#C5A477] opacity-100'
                    : 'border-transparent opacity-45 hover:opacity-85'
                }`}
              >
                <img
                  src={item.thumbSrc}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
