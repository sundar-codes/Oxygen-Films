import React from 'react';
import { ArrowUp, Instagram } from 'lucide-react';
import { STUDIO_INFO } from '../data/oxygenData';
import { OxygenLogo } from './OxygenLogo';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  return (
    <footer className="border-t border-[#C5A477]/25 bg-[#0B0B0D] text-[#F4F0E8]">
      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-10 sm:py-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex flex-col items-start gap-2.5">
            <OxygenLogo tone="ivory" showTagline className="h-10 w-auto" />
            <p className="font-sans text-xs font-light text-[#8C8982]">
              {STUDIO_INFO.fullAddress}
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            aria-label="Footer Navigation"
          >
            {[
              { label: 'Collections', id: 'collections' },
              { label: 'Films', id: 'films' },
              { label: 'About', id: 'about' },
              { label: 'Enquire', id: 'enquiry' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateSection(item.id)}
                className="font-sans text-xs tracking-[0.18em] text-[#F4F0E8]/75 uppercase transition-colors hover:text-[#C5A477]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#C5A477]/40 px-4 py-2 font-sans text-xs tracking-[0.14em] text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D]"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigateSection('hero')}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F0E8]/25 text-[#F4F0E8]/80 transition-colors hover:border-[#C5A477] hover:text-[#C5A477]"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[#F4F0E8]/10 pt-5 font-sans text-[11px] tracking-[0.14em] text-[#8C8982]">
          © 2026 OXYGEN — Weddings - Films - Stories. Directed by {STUDIO_INFO.owner}.
        </div>
      </div>
    </footer>
  );
};
