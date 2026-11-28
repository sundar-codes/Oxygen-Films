import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Maximize2, Minimize2, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { FILM_REELS, FilmReel, STUDIO_INFO } from '../data/oxygenData';

function formatTimecode(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export const FilmsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [frameFormat, setFrameFormat] = useState<'cinema' | 'reel'>('cinema');
  const [isTheatreModal, setIsTheatreModal] = useState(false);

  const activeReel: FilmReel = FILM_REELS[activeReelIndex];
  const sceneCount = activeReel.scenes.length;
  const sceneDuration = activeReel.durationSec / sceneCount;
  const currentSceneIdx = Math.min(sceneCount - 1, Math.floor(elapsed / sceneDuration));
  const currentScene = activeReel.scenes[currentSceneIdx];
  const sceneProgress = (elapsed - currentSceneIdx * sceneDuration) / sceneDuration;

  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) {
      lastTickRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastTickRef.current !== null) {
        const dt = (now - lastTickRef.current) / 1000;
        setElapsed((prev) => {
          const next = prev + dt;
          return next >= activeReel.durationSec ? next - activeReel.durationSec : next;
        });
      }
      lastTickRef.current = now;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastTickRef.current = null;
    };
  }, [isPlaying, activeReel.durationSec, prefersReducedMotion]);

  useEffect(() => {
    if (!isTheatreModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsTheatreModal(false);
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isTheatreModal]);

  const selectReel = (index: number) => {
    setActiveReelIndex(index);
    setElapsed(0);
    setIsPlaying(true);
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    setElapsed(ratio * activeReel.durationSec);
  };

  const jumpToScene = (idx: number) => {
    setElapsed(idx * sceneDuration + 0.05);
  };

  const renderScreeningStage = (inModal = false) => (
    <div className="flex flex-col">
      {/* Stage Viewport */}
      <div
        className={`relative mx-auto w-full overflow-hidden border border-[#B69A62]/30 bg-[#0B281F] shadow-[0_32px_90px_rgba(0,0,0,0.45)] ${
          frameFormat === 'cinema'
            ? inModal
              ? 'aspect-[16/9] max-h-[68vh]'
              : 'aspect-[16/10]'
            : inModal
              ? 'aspect-[4/5] max-h-[68vh] max-w-md'
              : 'aspect-[4/5] max-w-[440px]'
        }`}
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={`${activeReel.id}-${currentSceneIdx}`}
            src={currentScene.src}
            alt={`${activeReel.title} — ${currentScene.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            style={{
              objectPosition:
                isPlaying && !prefersReducedMotion ? currentScene.focalTo : currentScene.focalFrom,
              transform: `scale(${
                prefersReducedMotion
                  ? 1
                  : currentScene.scaleFrom +
                    (currentScene.scaleTo - currentScene.scaleFrom) * sceneProgress
              })`,
              transition: 'object-position 4.8s ease-out',
            }}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
        </AnimatePresence>

        {/* Subtle cinema vignette & 35mm grain */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B281F]/85 via-[#0B281F]/40 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B281F]/92 via-[#0B281F]/45 to-transparent" />
        <div className="film-grain pointer-events-none absolute inset-0 opacity-30" />

        {/* Cinema corner registration marks */}
        <div className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t border-l border-[#B69A62]/55" />
        <div className="pointer-events-none absolute top-4 right-4 h-4 w-4 border-t border-r border-[#B69A62]/55" />
        <div className="pointer-events-none absolute bottom-14 left-4 h-4 w-4 border-b border-l border-[#B69A62]/55" />
        <div className="pointer-events-none absolute bottom-14 right-4 h-4 w-4 border-b border-r border-[#B69A62]/55" />

        {/* Top metadata bar */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span
              className={`h-2 w-2 rounded-full ${
                isPlaying ? 'animate-pulse bg-[#B69A62]' : 'bg-[#F7F0DF]/40'
              }`}
            />
            <span className="font-sans text-[10px] tracking-[0.26em] text-[#F7F0DF]/85 uppercase">
              {activeReel.number} · {isPlaying ? 'Playing' : 'Paused'}
            </span>
          </div>
          <span className="font-sans text-[10px] tracking-[0.22em] text-[#B69A62] tabular-nums">
            {formatTimecode(elapsed)} / {formatTimecode(activeReel.durationSec)}
          </span>
        </div>

        {/* Center play toggle overlay when paused */}
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? 'Pause film preview' : 'Play film preview'}
          className="group absolute inset-0 flex items-center justify-center focus-visible:outline-none"
        >
          <span
            className={`flex h-16 w-16 items-center justify-center rounded-full border border-[#B69A62]/80 bg-[#103B2E]/75 text-[#F7F0DF] backdrop-blur-sm transition-all duration-300 ${
              isPlaying ? 'scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100' : 'opacity-100'
            }`}
          >
            {isPlaying ? (
              <Pause className="h-6 w-6" strokeWidth={1.5} />
            ) : (
              <Play className="ml-0.5 h-6 w-6 fill-current" strokeWidth={1.5} />
            )}
          </span>
        </button>

        {/* Bottom caption & scene pips */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-2 px-6 pb-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-serif text-xl text-[#F7F0DF] sm:text-2xl">{activeReel.title}</p>
              <p className="mt-0.5 font-sans text-xs tracking-wide text-[#F7F0DF]/80">
                {currentScene.caption}
              </p>
            </div>
            <span className="hidden font-sans text-[10px] tracking-[0.2em] text-[#B69A62] uppercase sm:inline">
              Scene 0{currentSceneIdx + 1} / 0{sceneCount}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Player Control Bar */}
      <div className="mt-4 border border-[#B69A62]/25 bg-[#0B281F]/80 px-4 py-3.5 sm:px-6">
        {/* Clickable timeline scrubber */}
        <div
          onClick={handleScrub}
          role="slider"
          aria-label="Film timeline scrubber"
          aria-valuemin={0}
          aria-valuemax={activeReel.durationSec}
          aria-valuenow={Math.round(elapsed)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') setElapsed((v) => Math.min(activeReel.durationSec, v + 2));
            if (e.key === 'ArrowLeft') setElapsed((v) => Math.max(0, v - 2));
          }}
          className="group relative h-2 w-full cursor-pointer bg-[#F7F0DF]/15"
        >
          <div
            style={{ width: `${(elapsed / activeReel.durationSec) * 100}%` }}
            className="h-full bg-[#B69A62] transition-[width] duration-75"
          />
          {/* Scene divider ticks */}
          {activeReel.scenes.map((_, idx) =>
            idx > 0 ? (
              <span
                key={idx}
                style={{ left: `${(idx / sceneCount) * 100}%` }}
                className="absolute top-0 h-full w-px bg-[#103B2E]"
              />
            ) : null
          )}
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => selectReel((activeReelIndex - 1 + FILM_REELS.length) % FILM_REELS.length)}
              aria-label="Previous reel"
              className="flex h-9 w-9 items-center justify-center border border-[#F7F0DF]/20 text-[#F7F0DF]/85 transition-colors hover:border-[#B69A62] hover:text-[#B69A62]"
            >
              <SkipBack className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="inline-flex h-9 items-center gap-2 border border-[#B69A62] bg-[#B69A62] px-4 font-sans text-[11px] font-medium tracking-[0.2em] text-[#103B2E] uppercase transition-colors hover:bg-[#F7F0DF] hover:border-[#F7F0DF]"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>

            <button
              type="button"
              onClick={() => selectReel((activeReelIndex + 1) % FILM_REELS.length)}
              aria-label="Next reel"
              className="flex h-9 w-9 items-center justify-center border border-[#F7F0DF]/20 text-[#F7F0DF]/85 transition-colors hover:border-[#B69A62] hover:text-[#B69A62]"
            >
              <SkipForward className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <div className="ml-2 hidden items-center gap-1.5 sm:flex">
              {activeReel.scenes.map((sc, idx) => (
                <button
                  key={sc.src}
                  type="button"
                  onClick={() => jumpToScene(idx)}
                  className={`px-2 py-1 font-sans text-[10px] tracking-[0.16em] transition-colors ${
                    idx === currentSceneIdx
                      ? 'bg-[#07583F] text-[#F7F0DF]'
                      : 'text-[#F7F0DF]/55 hover:text-[#F7F0DF]'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex border border-[#F7F0DF]/20">
              <button
                type="button"
                onClick={() => setFrameFormat('cinema')}
                className={`px-3 py-1.5 font-sans text-[10px] tracking-[0.18em] uppercase transition-colors ${
                  frameFormat === 'cinema'
                    ? 'bg-[#F7F0DF]/15 text-[#B69A62]'
                    : 'text-[#F7F0DF]/65 hover:text-[#F7F0DF]'
                }`}
              >
                16:9 Cinema
              </button>
              <button
                type="button"
                onClick={() => setFrameFormat('reel')}
                className={`px-3 py-1.5 font-sans text-[10px] tracking-[0.18em] uppercase transition-colors ${
                  frameFormat === 'reel'
                    ? 'bg-[#F7F0DF]/15 text-[#B69A62]'
                    : 'text-[#F7F0DF]/65 hover:text-[#F7F0DF]'
                }`}
              >
                4:5 Reel
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsTheatreModal((v) => !v)}
              aria-label={inModal ? 'Exit theatre view' : 'Open theatre fullscreen view'}
              className="flex h-9 w-9 items-center justify-center border border-[#F7F0DF]/20 text-[#F7F0DF]/85 transition-colors hover:border-[#B69A62] hover:text-[#B69A62]"
            >
              {inModal ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="films"
      className="relative overflow-hidden bg-[#103B2E] py-20 text-[#F7F0DF] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#B69A62]/25 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-xs tracking-[0.24em] text-[#B69A62] uppercase">
              Screening Room
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#F7F0DF] sm:text-5xl lg:text-[3.5rem]">
              Wedding Films & Reels
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#F7F0DF]/75">
            Cinematic pacing, natural soundscapes, and intimate framing. Select a chapter below
            to preview motion sequences crafted from Oxygen’s wedding archive.
          </p>
        </div>

        {/* Main Cinema Stage + Reel Playlist */}
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">{renderScreeningStage(false)}</div>

          <div className="flex flex-col gap-3.5 lg:col-span-4">
            <p className="mb-1 font-sans text-[11px] tracking-[0.22em] text-[#B69A62] uppercase">
              Select Chapter ({FILM_REELS.length})
            </p>

            {FILM_REELS.map((reel, idx) => {
              const active = idx === activeReelIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => selectReel(idx)}
                  className={`group flex items-center gap-4 border p-3.5 text-left transition-all duration-300 ${
                    active
                      ? 'border-[#B69A62] bg-[#07583F]/65'
                      : 'border-[#F7F0DF]/12 bg-[#0B281F]/40 hover:border-[#B69A62]/45 hover:bg-[#07583F]/30'
                  }`}
                >
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden border border-[#B69A62]/25">
                    <img
                      src={reel.poster}
                      alt={reel.title}
                      loading="lazy"
                      style={{ objectPosition: reel.posterPosition }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#103B2E]/35">
                      <Play className="h-4 w-4 fill-[#F7F0DF] text-[#F7F0DF]" />
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-[10px] tracking-[0.2em] text-[#B69A62]">
                        {reel.number}
                      </span>
                      <span className="font-sans text-[10px] tracking-[0.14em] text-[#F7F0DF]/55">
                        {formatTimecode(reel.durationSec)}
                      </span>
                    </div>
                    <h3 className="mt-1 truncate font-serif text-xl text-[#F7F0DF]">{reel.title}</h3>
                    <p className="mt-0.5 line-clamp-1 font-sans text-xs text-[#F7F0DF]/70">
                      {reel.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}

            <div className="mt-3 border-t border-[#B69A62]/20 pt-4">
              <p className="font-sans text-xs leading-relaxed text-[#F7F0DF]/65">
                Preview reels play curated motion sequences rendered from original Oxygen still
                photography. Full 4K master wedding films & Instagram reels are shared directly on{' '}
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B69A62] underline underline-offset-4 hover:text-[#F7F0DF]"
                >
                  {STUDIO_INFO.instagramHandle}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Theatre Modal */}
      <AnimatePresence>
        {isTheatreModal && (
          <motion.div
            key="film-theatre-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Fullscreen screening: ${activeReel.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsTheatreModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081F18]/96 p-4 backdrop-blur-md sm:p-10"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[1180px]"
            >
              {renderScreeningStage(true)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
