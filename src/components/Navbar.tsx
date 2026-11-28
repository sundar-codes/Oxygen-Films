import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Menu, X } from 'lucide-react';
import { OxygenLogo } from './OxygenLogo';
import { STUDIO_INFO } from '../data/oxygenData';

const NAV_ITEMS = [
  { label: 'Stories', href: '#stories' },
  { label: 'Films', href: '#films' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#B69A62]/25 bg-[#F7F0DF]/92 py-3.5 shadow-[0_8px_30px_rgba(16,59,46,0.06)] backdrop-blur-md'
            : 'bg-gradient-to-b from-[#103B2E]/70 via-[#103B2E]/25 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-10">
          <a
            href="#hero"
            aria-label="OXYGEN Home"
            className="transition-opacity hover:opacity-85"
          >
            <OxygenLogo variant="wordmark" tone={scrolled ? 'emerald' : 'ivory'} />
          </a>

          <nav className="hidden items-center gap-7 lg:flex xl:gap-8" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`group relative font-sans text-xs tracking-[0.2em] uppercase transition-colors ${
                  scrolled
                    ? 'text-[#252923]/85 hover:text-[#07583F]'
                    : 'text-[#F7F0DF]/90 hover:text-[#B69A62]'
                }`}
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-[#B69A62] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OXYGEN on Instagram"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                scrolled
                  ? 'border-[#07583F]/25 text-[#07583F] hover:border-[#07583F] hover:bg-[#07583F] hover:text-[#F7F0DF]'
                  : 'border-[#F7F0DF]/35 text-[#F7F0DF] hover:border-[#B69A62] hover:bg-[#B69A62] hover:text-[#103B2E]'
              }`}
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
            </a>

            <a
              href="#contact"
              className={`border px-5 py-2.5 font-sans text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-300 ${
                scrolled
                  ? 'border-[#07583F] bg-[#07583F] text-[#F7F0DF] hover:bg-[#103B2E]'
                  : 'border-[#B69A62]/80 bg-[#103B2E]/50 text-[#F7F0DF] backdrop-blur-sm hover:border-[#B69A62] hover:bg-[#B69A62] hover:text-[#103B2E]'
              }`}
            >
              Enquire
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              scrolled
                ? 'border-[#07583F]/25 text-[#07583F]'
                : 'border-[#F7F0DF]/35 text-[#F7F0DF]'
            }`}
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#103B2E] p-7 text-[#F7F0DF] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <OxygenLogo variant="wordmark" tone="ivory" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F0DF]/25 text-[#F7F0DF]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex flex-col gap-6" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-[#B69A62]/20 pb-4 font-serif text-3xl font-normal tracking-wide text-[#F7F0DF] transition-colors hover:text-[#B69A62]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-[#B69A62]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="border-t border-[#B69A62]/25 pt-5 text-xs text-[#F7F0DF]/75">
              <p className="font-medium tracking-[0.18em] text-[#B69A62] uppercase">
                R.S. Puram, Coimbatore
              </p>
              <p className="mt-1.5 leading-relaxed">{STUDIO_INFO.fullAddress}</p>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-[#F7F0DF] underline decoration-[#B69A62]/60 underline-offset-4"
              >
                <Instagram className="h-3.5 w-3.5" />
                {STUDIO_INFO.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
