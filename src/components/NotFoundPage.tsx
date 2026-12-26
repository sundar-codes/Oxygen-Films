import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Compass, Film } from 'lucide-react';
import { OxygenFilmstrip, OxygenLogo } from './OxygenLogo';

interface NotFoundPageProps {
  onReturnHome: () => void;
  onBrowseCollections?: () => void;
  onNavigate?: (path: string) => void;
}

const FEATURED_LINKS = [
  { label: 'Wedding', path: '/collections/wedding' },
  { label: 'Christian Wedding', path: '/collections/christian-wedding' },
  { label: 'Reception', path: '/collections/reception' },
  { label: 'Pre-Wedding', path: '/collections/pre-wedding' },
  { label: 'Enquire', path: '/enquiry' },
];

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onReturnHome,
  onBrowseCollections,
  onNavigate,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const go = (path: string, fallback?: () => void) => {
    if (onNavigate) {
      onNavigate(path);
      return;
    }
    fallback?.();
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-gradient-to-br from-[#075B43] via-[#12382E] to-[#0E2B23] pt-28 pb-20 text-[#F3EBDD] sm:pt-32 sm:pb-24"
    >
      <div className="film-grain pointer-events-none absolute inset-0 opacity-35" />

      {/* Oversized Subtle Architectural 404 Watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-4 font-serif text-[9rem] leading-none font-light text-[#F3EBDD]/[0.05] select-none sm:right-12 sm:text-[15rem]"
      >
        404
      </span>

      {/* Authentic White 35mm Swirling Filmstrip Anchored Bottom Right */}
      <div className="pointer-events-none absolute right-4 bottom-0 opacity-20 sm:right-10">
        <OxygenFilmstrip className="w-40 sm:w-52" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Tactile Warm Ivory Exhibition Mat Print */}
          {!imgFailed && (
            <div className="order-2 mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:order-1 lg:col-span-5 lg:max-w-none">
              <a
                href="/collections/moments"
                onClick={(e) => {
                  e.preventDefault();
                  go('/collections/moments', onBrowseCollections);
                }}
                className="group block overflow-hidden rounded-xl bg-[#F3EBDD] p-3 text-[#18251F] shadow-[0_26px_60px_-20px_rgba(8,26,20,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:rounded-2xl sm:p-4"
              >
                <div
                  style={{ aspectRatio: '1344 / 1680' }}
                  className="w-full overflow-hidden rounded-lg bg-[#EAE1D1]"
                >
                  <img
                    src="/media/collections/moments/02-02-sm.webp"
                    alt="Moments from an Oxygen Films South Indian wedding in Coimbatore"
                    width={1344}
                    height={1680}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                    onContextMenu={(e) => e.preventDefault()}
                    onError={() => setImgFailed(true)}
                    className="protected-media block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 px-1 pt-0.5">
                  <div>
                    <p className="font-sans text-[9px] font-medium tracking-[0.18em] text-[#075B43] uppercase">
                      Studio Archive · Moments
                    </p>
                    <p className="mt-0.5 font-serif text-base text-[#18251F]">
                      Explore real wedding frames instead
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#075B43] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </div>
          )}

          {/* Right: Editorial Copy & Guided Navigation */}
          <div className={`order-1 lg:order-2 ${imgFailed ? 'lg:col-span-12 text-center' : 'lg:col-span-7'}`}>
            <div className={`mb-7 inline-flex ${imgFailed ? 'justify-center' : ''}`}>
              <OxygenLogo showTagline className="h-11 w-auto sm:h-12" />
            </div>

            <div className={`flex items-center gap-3 ${imgFailed ? 'justify-center' : ''}`}>
              <span className="inline-block h-px w-8 bg-[#C6A66B]" />
              <p className="font-sans text-[11px] font-medium tracking-[0.26em] text-[#C6A66B] uppercase">
                404 · Frame Not Found
              </p>
            </div>

            <h1
              id="not-found-heading"
              className="mt-4 font-serif text-4xl leading-[1.06] font-normal text-[#F3EBDD] sm:text-5xl lg:text-[3.5rem]"
            >
              This reel hasn&rsquo;t been developed yet.
            </h1>

            <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed font-light text-[#C6D4CC] sm:text-base">
              The story or page link you visited isn&rsquo;t in our archive. Step back to the
              homepage, browse every wedding album, or enter the film screening room.
            </p>

            <div className={`mt-8 flex flex-wrap items-center gap-3.5 ${imgFailed ? 'justify-center' : ''}`}>
              <button
                type="button"
                onClick={onReturnHome}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F3EBDD] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.16em] text-[#18251F] uppercase transition-colors hover:bg-[#FFFFFF]"
              >
                <ArrowLeft className="h-4 w-4 text-[#075B43] transition-transform duration-300 group-hover:-translate-x-1" />
                <span>Return Home</span>
              </button>

              {onBrowseCollections && (
                <button
                  type="button"
                  onClick={onBrowseCollections}
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F3EBDD]/35 bg-[#075B43]/60 px-6 py-3.5 font-sans text-xs font-medium tracking-[0.16em] text-[#F3EBDD] uppercase transition-colors hover:border-[#C6A66B] hover:bg-[#075B43]"
                >
                  <Compass className="h-4 w-4 text-[#C6A66B]" />
                  <span>Explore Collections</span>
                </button>
              )}

              <a
                href="/films"
                onClick={(e) => {
                  e.preventDefault();
                  go('/films', onReturnHome);
                }}
                className="group inline-flex items-center gap-2 px-3 py-2 font-sans text-xs font-medium tracking-[0.16em] text-[#F3EBDD]/90 uppercase underline decoration-[#C6A66B]/60 underline-offset-6 transition-colors hover:text-[#FFFFFF]"
              >
                <Film className="h-3.5 w-3.5 text-[#C6A66B]" />
                <span>Watch Films</span>
              </a>
            </div>

            {/* Direct Curated Chapter Links */}
            <div className="mt-10 border-t border-[#C6A66B]/22 pt-5">
              <p className="font-sans text-[10px] tracking-[0.2em] text-[#C6D4CC]/80 uppercase">
                Jump directly to a chapter
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {FEATURED_LINKS.map((item) => (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.path, onBrowseCollections);
                    }}
                    className="rounded-full border border-[#F3EBDD]/20 bg-[#12382E]/50 px-4 py-1.5 font-sans text-[11px] tracking-[0.12em] text-[#F3EBDD]/88 transition-colors hover:border-[#C6A66B] hover:bg-[#075B43] hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
