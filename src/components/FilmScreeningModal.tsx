import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Loader2, Play, RotateCcw, X } from 'lucide-react';
import type { DriveFilm } from '../data/driveManifest';

interface FilmScreeningModalProps {
  film: DriveFilm | null;
  onClose: () => void;
}

export const FilmScreeningModal: React.FC<FilmScreeningModalProps> = ({ film, onClose }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [streamKey, setStreamKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [streamError, setStreamError] = useState(false);
  const [naturalRatio, setNaturalRatio] = useState<number | null>(null);

  useEffect(() => {
    if (!film) return;
    setStreamKey(0);
    setIsPlaying(false);
    setHasFrame(false);
    setAutoplayBlocked(false);
    setStreamError(false);
    setNaturalRatio(null);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [film, onClose]);

  useEffect(() => {
    if (!film) return;
    const el = videoRef.current;
    if (!el) return;

    const tryStart = async () => {
      try {
        await el.play();
        setAutoplayBlocked(false);
      } catch (err) {
        if ((err as DOMException)?.name === 'NotAllowedError') {
          setAutoplayBlocked(true);
        }
      }
    };
    void tryStart();
  }, [film, streamKey]);

  const fallbackRatio = film && film.height > 0 ? film.width / film.height : 16 / 9;
  const effectiveRatio = naturalRatio && naturalRatio > 0 ? naturalRatio : fallbackRatio;
  const isPortrait = effectiveRatio < 0.92;
  const streamSrc = film ? `/api/video?id=${encodeURIComponent(film.id)}` : '';

  const handleManualPlay = () => {
    setAutoplayBlocked(false);
    setStreamError(false);
    const el = videoRef.current;
    if (!el) return;
    void el.play().catch(() => {
      setAutoplayBlocked(true);
    });
  };

  const handleRetryStream = () => {
    setStreamError(false);
    setHasFrame(false);
    setIsPlaying(false);
    setAutoplayBlocked(false);
    setStreamKey((k) => k + 1);
  };

  return (
    <AnimatePresence>
      {film && (
        <motion.div
          key="film-player-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`Playing ${film.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/96 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className={`isolate flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-2xl border border-[#D7D5CC]/20 bg-[#181A1D] shadow-[0_32px_90px_rgba(0,0,0,0.72)] sm:rounded-3xl ${
              isPortrait ? 'max-w-[420px] sm:max-w-[460px]' : 'max-w-[980px]'
            }`}
          >
            {/* Compact Header Bar */}
            <div className="relative z-20 flex shrink-0 items-center justify-between gap-3 border-b border-[#D7D5CC]/12 bg-[#181A1D] px-4 py-3 sm:px-6 sm:py-3.5">
              <div className="min-w-0">
                <p className="font-sans text-[10px] tracking-[0.2em] text-[#858E7C] uppercase">
                  {film.category}
                </p>
                <h2 className="mt-0.5 truncate font-serif text-lg text-[#F1F0EA] sm:text-2xl">
                  {film.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D7D5CC]/30 bg-[#111315]/70 text-[#F1F0EA] transition-colors hover:border-[#F1F0EA] hover:bg-[#111315]"
              >
                <X className="h-4 w-4" strokeWidth={1.7} />
              </button>
            </div>

            {/* Responsive Native Video Container */}
            <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#0A0B0C]">
              <video
                ref={videoRef}
                key={`${film.id}-${streamKey}`}
                src={streamSrc}
                poster={film.poster}
                autoPlay
                controls
                playsInline
                preload="auto"
                controlsList="nodownload"
                disablePictureInPicture
                onContextMenu={(e) => e.preventDefault()}
                onLoadedMetadata={(e) => {
                  const v = e.currentTarget;
                  if (v.videoWidth > 0 && v.videoHeight > 0) {
                    setNaturalRatio(v.videoWidth / v.videoHeight);
                  }
                }}
                onLoadedData={() => setHasFrame(true)}
                onPlaying={() => {
                  setIsPlaying(true);
                  setHasFrame(true);
                  setAutoplayBlocked(false);
                }}
                onPause={() => setIsPlaying(false)}
                onError={() => {
                  setStreamError(true);
                  setIsPlaying(false);
                }}
                style={{ aspectRatio: String(effectiveRatio) }}
                className="block h-auto max-h-[calc(92dvh-112px)] w-full object-contain"
              />

              {autoplayBlocked && !isPlaying && !streamError && (
                <button
                  type="button"
                  onClick={handleManualPlay}
                  aria-label={`Play ${film.title}`}
                  className="group absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#111315]/35 backdrop-blur-[1px] transition-colors hover:bg-[#111315]/20"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F1F0EA]/75 bg-[#111315]/80 text-[#F1F0EA] shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#F1F0EA] group-hover:text-[#111315] sm:h-16 sm:w-16">
                    <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" />
                  </span>
                  <span className="rounded-full border border-[#D7D5CC]/30 bg-[#111315]/85 px-4 py-1 font-sans text-[10px] tracking-[0.2em] text-[#F1F0EA] uppercase">
                    Tap to Play Film
                  </span>
                </button>
              )}

              {!hasFrame && !autoplayBlocked && !streamError && (
                <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#111315]/30">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#D7D5CC]/30 bg-[#111315]/85 px-4 py-1.5 font-sans text-[11px] tracking-[0.16em] text-[#F1F0EA] uppercase backdrop-blur-sm">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#858E7C]" />
                    <span>Starting Film Stream...</span>
                  </span>
                </div>
              )}

              {streamError && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-[#111315]/92 px-6 text-center">
                  <AlertCircle className="h-7 w-7 text-[#858E7C]" strokeWidth={1.5} />
                  <p className="max-w-sm font-sans text-sm text-[#D7D5CC]">
                    Unable to load this film stream right now. Please try again.
                  </p>
                  <button
                    type="button"
                    onClick={handleRetryStream}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D7D5CC]/35 bg-[#181A1D] px-5 py-2 font-sans text-xs tracking-[0.16em] text-[#F1F0EA] uppercase transition-colors hover:border-[#F1F0EA]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Retry Film</span>
                  </button>
                </div>
              )}
            </div>

            {/* Minimal Bottom Strip */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#D7D5CC]/10 px-4 py-2.5 font-sans text-[11px] text-[#777872] sm:px-6">
              <span>Oxygen Films Screening Room</span>
              <span className="hidden sm:inline">Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
