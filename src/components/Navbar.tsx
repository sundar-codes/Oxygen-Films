import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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
          <motion.button
            type="button"
            onClick={() => handleNavClick('hero')}
            aria-label="OXYGEN Home"
            whileHover={{ opacity: 0.85 }}
            whileTap={{ scale: 0.98 }}
            className="text-left"
          >
            <OxygenLogo
              tone={useLightBar ? 'midnight' : 'ivory'}
              showTagline
              className="h-9 w-auto sm:h-11"
            />
          </motion.button>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`group relative rounded-full px-2 py-1 font-sans text-xs tracking-[0.2em] uppercase transition-colors ${
                  useLightBar
                    ? 'text-[#0B0B0D]/85 hover:text-[#0B0B0D]'
                    : 'text-[#F4F0E8]/90 hover:text-[#C5A477]'
                }`}
              >
                {item.label}
                <span className="absolute -bottom-0.5 left-2 right-2 h-px origin-left scale-x-0 bg-[#C5A477] transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            ))}

            <motion.button
              type="button"
              onClick={() => handleNavClick('enquiry')}
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className={`group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-sans text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                useLightBar
                  ? 'border-[#0B0B0D] bg-[#0B0B0D] text-[#F4F0E8] hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D]'
                  : 'border-[#C5A477]/65 bg-[#0B0B0D]/45 text-[#F4F0E8] backdrop-blur-sm hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D]'
              }`}
            >
              <span>Enquire</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.7}
              />
            </motion.button>
          </nav>

          <motion.button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            whileTap={{ scale: 0.92 }}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              useLightBar
                ? 'border-[#0B0B0D]/25 bg-[#FAF8F4]/70 text-[#0B0B0D]'
                : 'border-[#F4F0E8]/35 bg-[#0B0B0D]/45 text-[#F4F0E8] backdrop-blur-sm'
            }`}
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </motion.button>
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
              <motion.button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F0E8]/25 text-[#F4F0E8]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </motion.button>
            </div>

            <nav className="flex flex-col gap-5" aria-label="Mobile Navigation">
              {[...NAV_ITEMS, { label: 'Enquire', id: 'enquiry' }].map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  whileTap={{ x: 6 }}
                  className="flex items-baseline justify-between border-b border-[#C5A477]/20 pb-4 text-left font-serif text-3xl font-normal tracking-wide text-[#F4F0E8] transition-colors hover:text-[#C5A477]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-[#C5A477]">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-[#C5A477]/20 pt-5 text-xs text-[#8C8982]">
              <span>Directed by {STUDIO_INFO.owner}</span>
              <span className="tracking-[0.18em] text-[#C5A477] uppercase">
                Weddings · Films · Stories
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
