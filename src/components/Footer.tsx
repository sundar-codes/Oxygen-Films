import React from 'react';
import { ArrowUp, Instagram } from 'lucide-react';
import { STUDIO_INFO } from '../data/oxygenData';
import { OxygenLogo } from './OxygenLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#B69A62]/25 bg-[#103B2E] text-[#F7F0DF]">
      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-10 sm:py-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <OxygenLogo variant="seal" className="h-12 w-12 shrink-0 rounded-full" />
            <div>
              <p className="font-display text-sm tracking-[0.22em] text-[#F7F0DF]">
                {STUDIO_INFO.brand}
              </p>
              <p className="mt-0.5 font-sans text-xs font-light text-[#F7F0DF]/70">
                {STUDIO_INFO.fullAddress}
              </p>
            </div>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            aria-label="Footer Navigation"
          >
            {[
              { label: 'Stories', href: '#stories' },
              { label: 'Cinema', href: '#cinema' },
              { label: 'Experience', href: '#experience' },
              { label: 'Enquire', href: '#contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans text-xs tracking-[0.18em] text-[#F7F0DF]/75 uppercase transition-colors hover:text-[#B69A62]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#B69A62]/40 px-4 py-2 font-sans text-xs tracking-[0.14em] text-[#F7F0DF] transition-colors hover:border-[#B69A62] hover:bg-[#B69A62] hover:text-[#103B2E]"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </a>

            <a
              href="#hero"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F0DF]/25 text-[#F7F0DF]/80 transition-colors hover:border-[#B69A62] hover:text-[#B69A62]"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[#F7F0DF]/12 pt-5 font-sans text-[11px] tracking-[0.14em] text-[#F7F0DF]/55">
          © 2026 OXYGEN — Weddings · Films · Stories. Directed by {STUDIO_INFO.owner}.
        </div>
      </div>
    </footer>
  );
};
