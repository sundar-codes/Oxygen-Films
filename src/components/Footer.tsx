import React from 'react';
import { ArrowUp, Instagram, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { STUDIO_INFO } from '../data/oxygenData';
import { OxygenFilmstrip, OxygenLogo } from './OxygenLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenCookiePreferences?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenCookiePreferences,
}) => {
  return (
    <footer className="relative overflow-hidden border-t border-[#C6A66B]/22 bg-[#12382E] text-[#F3EBDD]">
      <div className="film-grain pointer-events-none absolute inset-0 opacity-30" />

      {/* Authentic white 35mm swirling film-strip artwork anchored cleanly at bottom edge */}
      <div className="pointer-events-none absolute right-6 bottom-0 hidden opacity-22 lg:block">
        <OxygenFilmstrip className="w-48" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 py-11 sm:px-8 sm:py-14 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex flex-col items-start gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label="Oxygen Films Home"
              className="focus-visible:outline-none"
            >
              <OxygenLogo showTagline className="h-10 w-auto sm:h-12" />
            </a>
            <a
              href={STUDIO_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="max-w-md font-sans text-xs font-light leading-relaxed text-[#C6D4CC] transition-colors hover:text-[#FFFFFF]"
            >
              {STUDIO_INFO.fullAddress}
            </a>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-sans text-xs text-[#F3EBDD]">
              <a
                href={STUDIO_INFO.emailHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A66B]"
              >
                <Mail className="h-3.5 w-3.5 text-[#C6A66B]" strokeWidth={1.6} />
                <span>{STUDIO_INFO.email}</span>
              </a>
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A66B]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C6A66B]" strokeWidth={1.6} />
                <span>{STUDIO_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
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
                className="font-sans text-xs tracking-[0.16em] text-[#F3EBDD]/85 uppercase transition-colors hover:text-[#C6A66B]"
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
              className="inline-flex items-center gap-2 rounded-full border border-[#F3EBDD]/30 bg-[#075B43]/60 px-4 py-2 font-sans text-xs tracking-[0.12em] text-[#FFFFFF] transition-colors hover:border-[#C6A66B] hover:bg-[#F3EBDD] hover:text-[#18251F]"
            >
              <Instagram className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </a>

            {onOpenCookiePreferences && (
              <button
                type="button"
                onClick={onOpenCookiePreferences}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F3EBDD]/22 px-4 py-2 font-sans text-[11px] tracking-[0.12em] text-[#F3EBDD]/85 uppercase transition-colors hover:border-[#C6A66B] hover:text-[#FFFFFF]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#C6A66B]" strokeWidth={1.6} />
                <span>Privacy &amp; Cookies</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EBDD]/30 bg-[#075B43]/45 text-[#F3EBDD] transition-colors hover:border-[#C6A66B] hover:text-[#FFFFFF]"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[#C6A66B]/20 pt-5 font-sans text-[11px] tracking-[0.12em] text-[#C6D4CC]">
          © 2026 Oxygen Films — Weddings · Films · Stories. Directed by {STUDIO_INFO.owner}, Coimbatore, Tamil Nadu.
        </div>
      </div>
    </footer>
  );
};
