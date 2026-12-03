import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  RefreshCw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { DrivePhoto } from '../data/driveManifest';

interface LightboxProps {
  photos: DrivePhoto[];
  collectionLabel: string;
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

const getTouchDistance = (t1: React.Touch, t2: React.Touch) =>
  Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  collectionLabel,
  activeIndex,
  onClose,
  onSelect,
}) => {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [imgError, setImgError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const pinchState = useRef<{ active: boolean; startDist: number; startScale: number }>({
    active: false,
    startDist: 0,
    startScale: 1,
  });
  const touchPanning = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });
  const mouseDragging = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    moved: false,
  });

  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const current = isOpen && activeIndex !== null ? photos[activeIndex] : null;
  const zoomed = scale > 1.05;

  useEffect(() => {
    setScale(1);
    setPan({ x: 0, y: 0 });
    setImgError(false);
    setRetryCount(0);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + photos.length) % photos.length);
      if (e.key === '+' || e.key === '=') {
        setScale((s) => Math.min(3, Number((s + 0.5).toFixed(2))));
      }
      if (e.key === '-') {
        setScale(1);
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
    setScale((prev) => {
      if (prev > 1.05) {
        setPan({ x: 0, y: 0 });
        return 1;
      }
      return 1.9;
    });
  };

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          key="editorial-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${collectionLabel} — Photograph ${activeIndex + 1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          onContextMenu={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0B0D]/97 p-4 text-[#F4F0E8] backdrop-blur-md select-none sm:p-7"
        >
          {/* Header bar — zero filenames or technical metadata */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1400px] items-center justify-between border-b border-[#C5A477]/20 pb-3"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="font-sans text-xs tracking-[0.22em] text-[#C5A477] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <span className="h-3 w-px bg-[#C5A477]/30" />
              <span className="font-sans text-xs tracking-[0.16em] text-[#F4F0E8]/90 uppercase">
                {collectionLabel}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <motion.button
                type="button"
                onClick={toggleZoom}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                aria-label={zoomed ? 'Reset zoom' : 'Zoom in photograph'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F0E8]/25 text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:text-[#C5A477]"
              >
                {zoomed ? (
                  <ZoomOut className="h-4 w-4" strokeWidth={1.6} />
                ) : (
                  <ZoomIn className="h-4 w-4" strokeWidth={1.6} />
                )}
              </motion.button>

              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Close gallery viewer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F0E8]/25 text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:text-[#C5A477]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </motion.button>
            </div>
          </div>

          {/* Center High-Res Image Stage — uncropped full aspect with pinch-to-zoom + swipe */}
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              if (e.touches.length === 2) {
                pinchState.current = {
                  active: true,
                  startDist: getTouchDistance(e.touches[0], e.touches[1]),
                  startScale: scale,
                };
                touchStartX.current = null;
                touchPanning.current.active = false;
              } else if (e.touches.length === 1) {
                if (zoomed) {
                  touchPanning.current = {
                    active: true,
                    startX: e.touches[0].clientX,
                    startY: e.touches[0].clientY,
                    origX: pan.x,
                    origY: pan.y,
                  };
                } else {
                  touchStartX.current = e.touches[0].clientX;
                }
              }
            }}
            onTouchMove={(e) => {
              if (e.touches.length === 2 && pinchState.current.active) {
                const currentDist = getTouchDistance(e.touches[0], e.touches[1]);
                if (pinchState.current.startDist > 0) {
                  const nextScale = Math.min(
                    3.2,
                    Math.max(1, pinchState.current.startScale * (currentDist / pinchState.current.startDist))
                  );
                  setScale(nextScale);
                  if (nextScale <= 1.05) {
                    setPan({ x: 0, y: 0 });
                  }
                }
              } else if (e.touches.length === 1 && touchPanning.current.active && zoomed) {
                setPan({
                  x: touchPanning.current.origX + (e.touches[0].clientX - touchPanning.current.startX),
                  y: touchPanning.current.origY + (e.touches[0].clientY - touchPanning.current.startY),
                });
              }
            }}
            onTouchEnd={(e) => {
              if (e.touches.length < 2) {
                pinchState.current.active = false;
              }
              if (touchPanning.current.active && e.touches.length === 0) {
                touchPanning.current.active = false;
                return;
              }
              if (!zoomed && touchStartX.current !== null && e.changedTouches[0]) {
                const endX = e.changedTouches[0].clientX;
                const delta = endX - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(delta) > 45) {
                  if (delta < 0) onSelect((activeIndex + 1) % photos.length);
                  else onSelect((activeIndex - 1 + photos.length) % photos.length);
                }
              }
            }}
            style={{ touchAction: 'none' }}
            className="relative mx-auto my-3 flex min-h-0 w-full max-w-[1300px] flex-1 items-center justify-center overflow-hidden"
          >
            <motion.button
              type="button"
              onClick={() => onSelect((activeIndex - 1 + photos.length) % photos.length)}
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Previous photograph"
              className="absolute left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F0E8]/25 bg-[#0B0B0D]/80 text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:text-[#C5A477] sm:left-2 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
            </motion.button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={`${current.id}-${retryCount}`}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full max-w-full flex-col items-center justify-center px-11 sm:px-16"
              >
                {imgError ? (
                  <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#C5A477]/30 bg-[#131316] px-8 py-12 text-center">
                    <ImageOff className="h-7 w-7 text-[#C5A477]" strokeWidth={1.4} />
                    <p className="font-sans text-xs font-light text-[#F4F0E8]/80">
                      This photograph could not be loaded right now.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setImgError(false);
                        setRetryCount((c) => c + 1);
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-[#C5A477]/50 px-4 py-2 font-sans text-[11px] tracking-[0.16em] text-[#C5A477] uppercase hover:bg-[#C5A477] hover:text-[#0B0B0D]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Try Again</span>
                    </button>
                  </div>
                ) : (
                  <div
                    onMouseDown={(e) => {
                      if (!zoomed) return;
                      mouseDragging.current = {
                        active: true,
                        startX: e.clientX,
                        startY: e.clientY,
                        origX: pan.x,
                        origY: pan.y,
                        moved: false,
                      };
                    }}
                    onMouseMove={(e) => {
                      if (!zoomed || !mouseDragging.current.active) return;
                      const dx = e.clientX - mouseDragging.current.startX;
                      const dy = e.clientY - mouseDragging.current.startY;
                      if (Math.hypot(dx, dy) > 4) mouseDragging.current.moved = true;
                      setPan({
                        x: mouseDragging.current.origX + dx,
                        y: mouseDragging.current.origY + dy,
                      });
                    }}
                    onMouseUp={() => {
                      mouseDragging.current.active = false;
                    }}
                    onMouseLeave={() => {
                      mouseDragging.current.active = false;
                    }}
                    onClick={() => {
                      if (mouseDragging.current.moved) {
                        mouseDragging.current.moved = false;
                        return;
                      }
                      toggleZoom();
                    }}
                    className={`relative overflow-hidden rounded-2xl ${
                      zoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
                    }`}
                  >
                    <img
                      src={current.src}
                      alt={current.alt}
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      onError={() => setImgError(true)}
                      style={{
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
                        transition:
                          mouseDragging.current.active || pinchState.current.active
                            ? 'none'
                            : 'transform 0.25s ease-out',
                      }}
                      className="max-h-[68vh] w-auto max-w-full rounded-2xl border border-[#C5A477]/20 object-contain shadow-[0_30px_80px_rgba(0,0,0,0.65)] select-none"
                    />
                  </div>
                )}

                <figcaption className="mt-3 text-center font-sans text-xs tracking-[0.16em] text-[#8C8982]">
                  Click to view · Pinch to zoom
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={() => onSelect((activeIndex + 1) % photos.length)}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Next photograph"
              className="absolute right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F0E8]/25 bg-[#0B0B0D]/80 text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:text-[#C5A477] sm:right-2 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
            </motion.button>
          </div>

          {/* Thumbnail strip — rounded & deterrent-protected, zero filenames */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1200px] items-center gap-2 overflow-x-auto border-t border-[#C5A477]/20 pt-3 pb-1"
          >
            {photos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(idx)}
                aria-label={`View photograph ${idx + 1}`}
                className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border bg-[#131316] transition-all duration-200 ${
                  idx === activeIndex
                    ? 'scale-105 border-[#C5A477] opacity-100'
                    : 'border-transparent opacity-45 hover:opacity-85'
                }`}
              >
                <img
                  src={item.thumbSrc}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className="h-full w-full object-contain select-none"
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
