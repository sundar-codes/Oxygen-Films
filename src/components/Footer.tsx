import React from 'react';
import { ArrowUp, Instagram, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { STUDIO_INFO } from '../data/oxygenData';
import { OxygenLogo } from './OxygenLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenCookiePreferences?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenCookiePreferences,
}) => {
  return (
    <footer className="border-t border-[#D7D5CC]/15 bg-[#111315] text-[#F1F0EA]">
      <div className="mx-auto max-w-[1380px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex flex-col items-start gap-2.5">
            <OxygenLogo showTagline className="h-9 w-auto sm:h-10" />
            <a
              href={STUDIO_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="max-w-md font-sans text-xs font-light leading-relaxed text-[#777872] transition-colors hover:text-[#D7D5CC]"
            >
              {STUDIO_INFO.fullAddress}
            </a>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-sans text-xs text-[#D7D5CC]">
              <a
                href={STUDIO_INFO.emailHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#858E7C]"
              >
                <Mail className="h-3.5 w-3.5 text-[#858E7C]" strokeWidth={1.6} />
                <span>{STUDIO_INFO.email}</span>
              </a>
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#858E7C]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#858E7C]" strokeWidth={1.6} />
                <span>{STUDIO_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            aria-label="Footer Navigation"
          >
            {[
              { label: 'Home', path: '/' },
              { label: 'Collections', path: '/collections' },
              { label: 'Films', path: '/films' },
              { label: 'About', path: '/about' },
              { label: 'Enquire', path: '/enquiry' },
              { label: 'Privacy Policy', path: '/privacy-policy' },
              { label: 'Cookie Policy', path: '/cookie-policy' },
            ].map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
                className="font-sans text-xs tracking-[0.16em] text-[#D7D5CC] uppercase transition-colors hover:text-[#858E7C]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D7D5CC]/30 px-4 py-2 font-sans text-xs tracking-[0.12em] text-[#F1F0EA] transition-colors hover:border-[#F1F0EA] hover:bg-[#F1F0EA] hover:text-[#111315]"
            >
              <Instagram className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </a>

            {onOpenCookiePreferences && (
              <button
                type="button"
                onClick={onOpenCookiePreferences}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D7D5CC]/20 px-4 py-2 font-sans text-[11px] tracking-[0.12em] text-[#D7D5CC] uppercase transition-colors hover:border-[#D7D5CC] hover:text-[#F1F0EA]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#858E7C]" strokeWidth={1.6} />
                <span>Privacy &amp; Cookies</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7D5CC]/25 text-[#D7D5CC] transition-colors hover:border-[#F1F0EA] hover:text-[#F1F0EA]"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[#D7D5CC]/10 pt-5 font-sans text-[11px] tracking-[0.12em] text-[#777872]">
          © 2026 Oxygen Films — Weddings · Films · Stories. Directed by {STUDIO_INFO.owner}, Coimbatore.
        </div>
      </div>
    </footer>
  );
};
