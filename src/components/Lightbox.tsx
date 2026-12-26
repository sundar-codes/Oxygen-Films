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
  const [highResLoaded, setHighResLoaded] = useState(false);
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
    setHighResLoaded(false);
    setRetryCount(0);
  }, [activeIndex]);

  // Preload only immediate next and previous high-resolution frames while Lightbox is open
  useEffect(() => {
    if (!isOpen || activeIndex === null || photos.length <= 1) return;
    const neighborIndices = [
      (activeIndex + 1) % photos.length,
      (activeIndex - 1 + photos.length) % photos.length,
    ];
    for (const idx of neighborIndices) {
      const target = photos[idx];
      if (target) {
        const preloader = new Image();
        preloader.src = target.src;
      }
    }
  }, [isOpen, activeIndex, photos]);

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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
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
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#12382E]/97 p-4 text-[#F3EBDD] backdrop-blur-md select-none sm:p-7"
        >
          {/* Header Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1380px] items-center justify-between border-b border-[#C6A66B]/20 pb-3"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="font-sans text-xs tracking-[0.2em] text-[#C6A66B] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <span className="h-3 w-px bg-[#C6A66B]/30" />
              <span className="font-sans text-xs tracking-[0.16em] text-[#F3EBDD] uppercase">
                {collectionLabel}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleZoom}
                aria-label={zoomed ? 'Reset zoom' : 'Zoom in photograph'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EBDD]/30 bg-[#075B43]/60 text-[#F3EBDD] transition-colors hover:border-[#C6A66B]"
              >
                {zoomed ? (
                  <ZoomOut className="h-4 w-4" strokeWidth={1.6} />
                ) : (
                  <ZoomIn className="h-4 w-4" strokeWidth={1.6} />
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery viewer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EBDD]/30 bg-[#075B43]/60 text-[#F3EBDD] transition-colors hover:border-[#C6A66B]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* High-Res Stage */}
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
                    Math.max(
                      1,
                      pinchState.current.startScale * (currentDist / pinchState.current.startDist)
                    )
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
            <button
              type="button"
              onClick={() => onSelect((activeIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photograph"
              className="absolute left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EBDD]/28 bg-[#12382E]/85 text-[#F3EBDD] transition-colors hover:border-[#C6A66B] sm:left-2 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={`${current.id}-${retryCount}`}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full max-w-full flex-col items-center justify-center px-11 sm:px-16"
              >
                {imgError ? (
                  <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#C6A66B]/25 bg-[#12382E] px-8 py-12 text-center">
                    <ImageOff className="h-7 w-7 text-[#C6A66B]" strokeWidth={1.4} />
                    <p className="font-sans text-xs font-light text-[#C6D4CC]">
                      This photograph could not be loaded right now.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setImgError(false);
                        setRetryCount((c) => c + 1);
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/40 bg-[#075B43] px-4 py-2 font-sans text-[11px] tracking-[0.16em] text-[#F3EBDD] uppercase hover:bg-[#F3EBDD] hover:text-[#18251F]"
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
                    className={`relative overflow-hidden rounded-xl ${
                      zoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
                    }`}
                  >
                    <div className="relative flex items-center justify-center">
                      {!highResLoaded && (
                        <img
                          src={current.thumbSrc}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          style={{
                            transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
                          }}
                          className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain opacity-65 blur-[2px] select-none"
                        />
                      )}
                      <img
                        src={current.src}
                        alt={`${collectionLabel} photograph by Oxygen Films Coimbatore — full resolution frame ${activeIndex + 1}`}
                        draggable={false}
                        decoding="async"
                        onDragStart={(e) => e.preventDefault()}
                        onContextMenu={(e) => e.preventDefault()}
                        onLoad={() => setHighResLoaded(true)}
                        onError={() => setImgError(true)}
                        style={{
                          transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
                          transition:
                            mouseDragging.current.active || pinchState.current.active
                              ? 'none'
                              : 'transform 0.25s ease-out, opacity 0.22s ease-out',
                        }}
                        className={`${
                          highResLoaded
                            ? 'relative opacity-100'
                            : 'pointer-events-none absolute inset-0 m-auto opacity-0'
                        } protected-media max-h-[68vh] w-auto max-w-full rounded-xl object-contain shadow-[0_24px_60px_rgba(8,26,20,0.38)]`}
                      />
                    </div>
                  </div>
                )}

                <figcaption className="mt-3 text-center font-sans text-xs tracking-[0.16em] text-[#C6D4CC]">
                  Click to view · Pinch to zoom
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onSelect((activeIndex + 1) % photos.length)}
              aria-label="Next photograph"
              className="absolute right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EBDD]/28 bg-[#12382E]/85 text-[#F3EBDD] transition-colors hover:border-[#C6A66B] sm:right-2 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Clean Thumbnail Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1200px] items-center gap-2 overflow-x-auto border-t border-[#C6A66B]/20 pt-3 pb-1"
          >
            {photos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(idx)}
                aria-label={`View photograph ${idx + 1}`}
                className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border bg-[#12382E] transition-all duration-200 ${
                  idx === activeIndex
                    ? 'scale-105 border-[#C6A66B] opacity-100'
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
