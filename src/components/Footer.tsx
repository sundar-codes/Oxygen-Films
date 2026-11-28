import React from 'react';
import { ArrowUp, Instagram } from 'lucide-react';
import { STUDIO_INFO } from '../data/oxygenData';
import { OxygenLogo } from './OxygenLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#B69A62]/25 bg-[#103B2E] text-[#F7F0DF]">
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-10 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Official Oxygen Emerald Crest */}
          <div className="flex flex-col items-start gap-4 lg:col-span-4">
            <div className="flex items-center gap-4">
              <OxygenLogo variant="seal" className="h-16 w-16 rounded-full" />
              <div>
                <p className="font-display text-lg tracking-[0.24em] text-[#F7F0DF]">
                  {STUDIO_INFO.brand}
                </p>
                <p className="mt-1 font-sans text-[10px] tracking-[0.24em] text-[#B69A62]">
                  {STUDIO_INFO.subtitle}
                </p>
              </div>
            </div>
            <p className="max-w-xs font-sans text-xs leading-relaxed font-light text-[#F7F0DF]/70">
              {STUDIO_INFO.fullAddress}
            </p>
          </div>

          {/* Anchor links */}
          <nav
            className="flex flex-wrap gap-x-6 gap-y-3 lg:col-span-5 lg:flex-nowrap lg:justify-center"
            aria-label="Footer Navigation"
          >
            {[
              { label: 'Stories', href: '#stories' },
              { label: 'Films', href: '#films' },
              { label: 'About', href: '#about' },
              { label: 'Services', href: '#services' },
              { label: 'Contact', href: '#contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap font-sans text-xs tracking-[0.2em] text-[#F7F0DF]/75 uppercase transition-colors hover:text-[#B69A62]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Instagram & Top return */}
          <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-[#B69A62]/40 px-4 py-2.5 font-sans text-xs tracking-[0.16em] text-[#F7F0DF] transition-colors hover:border-[#B69A62] hover:bg-[#B69A62] hover:text-[#103B2E]"
            >
              <Instagram className="h-4 w-4" />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </a>

            <a
              href="#hero"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F0DF]/25 text-[#F7F0DF]/80 transition-colors hover:border-[#B69A62] hover:text-[#B69A62]"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#F7F0DF]/10 pt-6 font-sans text-[11px] tracking-[0.14em] text-[#F7F0DF]/55 sm:flex-row">
          <p>© 2026 OXYGEN — Weddings · Films · Stories. Directed by {STUDIO_INFO.owner}.</p>
          <p>R.S. Puram, Coimbatore · Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
};
