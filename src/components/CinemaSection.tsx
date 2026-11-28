import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Instagram, Pause, Play } from 'lucide-react';
import { CINEMA_STORIES, STUDIO_INFO } from '../data/oxygenData';

export const CinemaSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const activeStory = CINEMA_STORIES[selectedIndex];
  const currentFrame = activeStory.frames[frameIndex % activeStory.frames.length];
  const hasRealVideo = Boolean(activeStory.videoUrl);

  useEffect(() => {
    setFrameIndex(0);
  }, [selectedIndex]);

  useEffect(() => {
    if (hasRealVideo || !isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % activeStory.frames.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [hasRealVideo, isPlaying, activeStory.frames.length, prefersReducedMotion]);

  return (
    <section
      id="cinema"
      className="relative overflow-hidden bg-[#103B2E] py-16 text-[#F7F0DF] sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Compact Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#B69A62]/25 pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-xs tracking-[0.24em] text-[#B69A62] uppercase">
              Cinema
            </p>
            <h2 className="mt-2 font-serif text-4xl leading-[1.08] font-normal text-[#F7F0DF] sm:text-5xl">
              Motion & Mood
            </h2>
          </div>

          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start border border-[#B69A62]/45 px-5 py-2.5 font-sans text-xs tracking-[0.18em] text-[#F7F0DF] uppercase transition-colors hover:border-[#B69A62] hover:bg-[#B69A62] hover:text-[#103B2E] lg:self-auto"
          >
            <Instagram className="h-4 w-4 text-[#B69A62] group-hover:text-current" />
            <span>Watch Films on {STUDIO_INFO.instagramHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* One Large Cinematic Visual + Three Compact Story Thumbnails */}
        <div className="mt-9 grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#B69A62]/30 bg-[#0B281F] shadow-[0_28px_80px_rgba(0,0,0,0.4)]">
              {activeStory.videoUrl ? (
                <video
                  key={activeStory.videoUrl}
                  src={activeStory.videoUrl}
                  poster={activeStory.poster}
                  controls
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <AnimatePresence mode="sync">
                  <motion.img
                    key={`${activeStory.id}-${frameIndex}`}
                    src={currentFrame.src}
                    alt={`${activeStory.title} — ${currentFrame.caption}`}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      opacity: { duration: 1.0, ease: 'easeInOut' },
                      scale: { duration: 4.5, ease: 'easeOut' },
                    }}
                    style={{
                      objectPosition:
                        isPlaying && !prefersReducedMotion
                          ? currentFrame.focalTo
                          : currentFrame.focalFrom,
                    }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
              )}

              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0B281F]/80 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B281F]/90 via-[#0B281F]/40 to-transparent" />
              <div className="film-grain pointer-events-none absolute inset-0 opacity-25" />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4">
                <span className="font-sans text-[10px] tracking-[0.24em] text-[#B69A62] uppercase">
                  {activeStory.number} · {hasRealVideo ? 'Film' : 'Still-Frame Preview'}
                </span>

                {!hasRealVideo && (
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause sequence preview' : 'Play sequence preview'}
                    className="inline-flex items-center gap-1.5 border border-[#F7F0DF]/25 bg-[#0B281F]/65 px-3 py-1.5 font-sans text-[10px] tracking-[0.2em] text-[#F7F0DF] uppercase backdrop-blur-sm transition-colors hover:border-[#B69A62] hover:text-[#B69A62]"
                  >
                    {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                )}
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-5 sm:px-6">
                <h3 className="font-serif text-2xl text-[#F7F0DF] sm:text-3xl">
                  {activeStory.title}
                </h3>
                <p className="mt-1 font-sans text-xs text-[#F7F0DF]/80">{currentFrame.caption}</p>
              </div>
            </div>

            {!hasRealVideo && (
              <p className="mt-3 font-sans text-xs text-[#F7F0DF]/65">
                Restrained still-frame motion preview curated from Oxygen’s original photographs
                (original video files are published on{' '}
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B69A62] underline underline-offset-4 hover:text-[#F7F0DF]"
                >
                  Instagram {STUDIO_INFO.instagramHandle}
                </a>
                ).
              </p>
            )}
          </div>

          {/* Three Compact Selectable Thumbnails */}
          <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            {CINEMA_STORIES.map((story, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => {
                    setSelectedIndex(idx);
                    setIsPlaying(true);
                  }}
                  aria-pressed={active}
                  className={`group flex items-center gap-4 border p-3 text-left transition-all duration-300 ${
                    active
                      ? 'border-[#B69A62] bg-[#07583F]/65'
                      : 'border-[#F7F0DF]/14 bg-[#0B281F]/45 hover:border-[#B69A62]/45 hover:bg-[#07583F]/30'
                  }`}
                >
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden border border-[#B69A62]/25">
                    <img
                      src={story.poster}
                      alt={story.title}
                      loading="lazy"
                      style={{ objectPosition: story.posterPosition }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-sans text-[10px] tracking-[0.22em] text-[#B69A62]">
                      STORY {story.number}
                    </span>
                    <p className="mt-1 font-serif text-xl leading-snug text-[#F7F0DF]">
                      {story.title}
                    </p>
                    <p className="mt-0.5 truncate font-sans text-xs text-[#F7F0DF]/70">
                      {story.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
