import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Menu, X } from 'lucide-react';
import { OxygenLogo } from './OxygenLogo';
import { STUDIO_INFO } from '../data/oxygenData';

interface NavbarProps {
  inCollectionView?: boolean;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: 'Collections', id: 'collections' },
  { label: 'Films', id: 'films' },
  { label: 'About', id: 'about' },
  { label: 'Enquire', id: 'enquiry' },
];

export const Navbar: React.FC<NavbarProps> = ({
  inCollectionView = false,
  onNavigateSection,
}) => {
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

  const useLightBar = scrolled || inCollectionView;

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          useLightBar
            ? 'border-b border-[#C5A477]/30 bg-[#F4F0E8]/94 py-3 shadow-[0_8px_30px_rgba(11,11,13,0.08)] backdrop-blur-md'
            : 'bg-gradient-to-b from-[#0B0B0D]/80 via-[#0B0B0D]/30 to-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-10">
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            aria-label="OXYGEN Home"
            className="text-left transition-opacity hover:opacity-85"
          >
            <OxygenLogo
              tone={useLightBar ? 'midnight' : 'ivory'}
              showTagline
              className="h-9 w-auto sm:h-11"
            />
          </button>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`group relative font-sans text-xs tracking-[0.2em] uppercase transition-colors ${
                  useLightBar
                    ? 'text-[#0B0B0D]/85 hover:text-[#0B0B0D]'
                    : 'text-[#F4F0E8]/90 hover:text-[#C5A477]'
                }`}
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-[#C5A477] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}

            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OXYGEN on Instagram"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                useLightBar
                  ? 'border-[#0B0B0D]/20 text-[#0B0B0D] hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#F4F0E8]'
                  : 'border-[#F4F0E8]/30 text-[#F4F0E8] hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D]'
              }`}
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              useLightBar
                ? 'border-[#0B0B0D]/25 text-[#0B0B0D]'
                : 'border-[#F4F0E8]/35 text-[#F4F0E8]'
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
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0B0D] p-7 text-[#F4F0E8] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <OxygenLogo tone="ivory" showTagline className="h-9 w-auto" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F0E8]/25 text-[#F4F0E8]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex flex-col gap-6" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="flex items-baseline justify-between border-b border-[#C5A477]/20 pb-4 text-left font-serif text-3xl font-normal tracking-wide text-[#F4F0E8] transition-colors hover:text-[#C5A477]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-[#C5A477]">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-[#C5A477]/20 pt-5 text-xs text-[#8C8982]">
              <span>{STUDIO_INFO.shortAddress}</span>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C5A477]"
              >
                <Instagram className="h-4 w-4" />
                {STUDIO_INFO.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
