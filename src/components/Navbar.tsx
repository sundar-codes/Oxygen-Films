import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { OxygenLogo } from './OxygenLogo';
import { STUDIO_INFO } from '../data/oxygenData';

interface NavbarProps {
  currentPath: string;
  onLightSurface: boolean;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { label: 'Collections', path: '/collections' },
  { label: 'Films', path: '/films' },
  { label: 'About', path: '/about' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onLightSurface,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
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

  const useLightBar = scrolled || onLightSurface;

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-400 ${
          useLightBar
            ? 'border-b border-[#D7D5CC]/80 bg-[#F1F0EA]/94 py-3 shadow-[0_6px_24px_rgba(17,19,21,0.06)] backdrop-blur-md'
            : 'bg-gradient-to-b from-[#111315]/75 via-[#111315]/25 to-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="Oxygen Films Home"
            className="text-left transition-opacity hover:opacity-80"
          >
            <OxygenLogo
              tone={useLightBar ? 'charcoal' : 'ivory'}
              showTagline
              className="h-9 w-auto sm:h-10"
            />
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const active =
                currentPath === item.path ||
                (item.path === '/collections' && currentPath.startsWith('/collections/'));
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`group relative px-1.5 py-1 font-sans text-xs tracking-[0.18em] uppercase transition-colors ${
                    useLightBar
                      ? active
                        ? 'font-medium text-[#111315]'
                        : 'text-[#777872] hover:text-[#111315]'
                      : active
                        ? 'font-medium text-[#F1F0EA]'
                        : 'text-[#D7D5CC] hover:text-[#F1F0EA]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-0.5 left-1.5 right-1.5 h-[1.5px] transition-transform duration-300 ${
                      active ? 'scale-x-100 bg-[#858E7C]' : 'origin-left scale-x-0 bg-[#858E7C] group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}

            <a
              href="/enquiry"
              onClick={(e) => handleLinkClick(e, '/enquiry')}
              className={`group inline-flex items-center gap-2 rounded-full border px-5 py-2 font-sans text-[11px] font-medium tracking-[0.18em] uppercase transition-colors ${
                useLightBar
                  ? 'border-[#111315] bg-[#111315] text-[#F1F0EA] hover:bg-[#858E7C] hover:border-[#858E7C]'
                  : 'border-[#D7D5CC]/45 bg-[#111315]/45 text-[#F1F0EA] backdrop-blur-sm hover:border-[#F1F0EA] hover:bg-[#F1F0EA] hover:text-[#111315]'
              }`}
            >
              <span>Enquire</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.7}
              />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors lg:hidden ${
              useLightBar
                ? 'border-[#111315]/20 bg-[#F7F6F2]/80 text-[#111315]'
                : 'border-[#D7D5CC]/40 bg-[#111315]/45 text-[#F1F0EA] backdrop-blur-sm'
            }`}
          >
            <Menu className="h-4.5 w-4.5" strokeWidth={1.6} />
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
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111315] p-6 text-[#F1F0EA] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <OxygenLogo tone="ivory" showTagline className="h-9 w-auto" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7D5CC]/25 text-[#F1F0EA]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              {[{ label: 'Home', path: '/' }, ...NAV_ITEMS, { label: 'Enquire', path: '/enquiry' }].map(
                (item, idx) => (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className="flex items-baseline justify-between border-b border-[#D7D5CC]/15 pb-3.5 text-left font-serif text-3xl font-normal tracking-wide text-[#F1F0EA] transition-colors hover:text-[#858E7C]"
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-[11px] tracking-[0.2em] text-[#777872]">
                      0{idx + 1}
                    </span>
                  </a>
                )
              )}
            </nav>

            <div className="flex items-center justify-between border-t border-[#D7D5CC]/15 pt-4 text-xs text-[#777872]">
              <span>Directed by {STUDIO_INFO.owner}</span>
              <span className="tracking-[0.16em] text-[#D7D5CC] uppercase">
                R.S. Puram · Coimbatore
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
