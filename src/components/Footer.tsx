import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Instagram, ShieldCheck } from 'lucide-react';
import { STUDIO_INFO } from '../data/oxygenData';
import { OxygenLogo } from './OxygenLogo';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenCookiePreferences?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onOpenCookiePreferences,
}) => {
  return (
    <footer className="border-t border-[#C5A477]/25 bg-[#0B0B0D] text-[#F4F0E8]">
      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-10 sm:py-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex flex-col items-start gap-2.5">
            <OxygenLogo tone="ivory" showTagline className="h-10 w-auto" />
            <p className="max-w-md font-sans text-xs font-light leading-relaxed text-[#8C8982]">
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
                className="rounded-full px-2 py-1 font-sans text-xs tracking-[0.18em] text-[#F4F0E8]/75 uppercase transition-colors hover:text-[#C5A477]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2 rounded-full border border-[#C5A477]/45 px-5 py-2.5 font-sans text-xs tracking-[0.14em] text-[#F4F0E8] transition-colors hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D]"
            >
              <Instagram
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-6"
                strokeWidth={1.7}
              />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </motion.a>

            {onOpenCookiePreferences && (
              <motion.button
                type="button"
                onClick={onOpenCookiePreferences}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center gap-2 rounded-full border border-[#F4F0E8]/20 px-4 py-2.5 font-sans text-[11px] tracking-[0.14em] text-[#F4F0E8]/80 uppercase transition-colors hover:border-[#C5A477] hover:text-[#C5A477]"
              >
                <ShieldCheck
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.6}
                />
                <span>Privacy & Cookies</span>
              </motion.button>
            )}

            <motion.button
              type="button"
              onClick={() => onNavigateSection('hero')}
              aria-label="Back to top"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.92 }}
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F0E8]/25 text-[#F4F0E8]/80 transition-colors hover:border-[#C5A477] hover:text-[#C5A477]"
            >
              <ArrowUp
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
            </motion.button>
          </div>
        </div>

        <div className="mt-8 border-t border-[#F4F0E8]/10 pt-5 font-sans text-[11px] tracking-[0.14em] text-[#8C8982]">
          © 2026 OXYGEN — Weddings - Films - Stories. Directed by {STUDIO_INFO.owner}.
        </div>
      </div>
    </footer>
  );
};
