import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { OxygenLogo } from './OxygenLogo';

interface NotFoundPageProps {
  onReturnHome: () => void;
  onBrowseCollections?: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onReturnHome,
  onBrowseCollections,
}) => {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#12382E] px-6 py-28 text-[#F3EBDD]"
    >
      <div className="film-grain pointer-events-none absolute inset-0 opacity-25" />
      <div className="relative z-10 mx-auto max-w-xl text-center">
        <div className="mx-auto mb-7 inline-flex items-center justify-center opacity-95">
          <OxygenLogo showTagline={false} className="h-9 w-auto" />
        </div>

        <p className="font-sans text-[11px] tracking-[0.26em] text-[#C6A66B] uppercase">
          404 · Page Unavailable
        </p>

        <h1
          id="not-found-heading"
          className="mt-4 font-serif text-4xl leading-[1.1] font-normal text-[#F3EBDD] sm:text-5xl"
        >
          This page could not be found.
        </h1>

        <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed font-light text-[#C6D4CC] sm:text-base">
          The story or address you requested is unavailable. Return to the main showcase or browse
          our wedding collections.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <button
            type="button"
            onClick={onReturnHome}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F3EBDD] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.16em] text-[#18251F] uppercase transition-colors hover:bg-[#FFFFFF] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4 text-[#075B43] transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Return Home</span>
          </button>

          {onBrowseCollections && (
            <button
              type="button"
              onClick={onBrowseCollections}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F3EBDD]/35 bg-[#075B43]/50 px-7 py-3.5 font-sans text-xs font-medium tracking-[0.16em] text-[#F3EBDD] uppercase transition-colors hover:border-[#C6A66B] sm:w-auto"
            >
              <Compass className="h-4 w-4 text-[#C6A66B]" />
              <span>Explore Collections</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
