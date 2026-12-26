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
    const onScroll = () => {
      const top = Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0
      );
      setScrolled(top > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('scroll', onScroll);
    };
  }, [currentPath]);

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

  const isStickyDark = scrolled || onLightSurface;

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isStickyDark
            ? 'border-b border-[#C6A66B]/18 bg-[#12382E]/96 py-2.5 shadow-[0_8px_28px_rgba(8,26,20,0.28)] backdrop-blur-md sm:py-3'
            : 'bg-gradient-to-b from-[#12382E]/88 via-[#12382E]/38 to-transparent py-3.5 sm:py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-4 sm:px-8 lg:px-10">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="Oxygen Films Home"
            className="shrink-0 text-left focus-visible:outline-none"
          >
            {/* Original transparent white Oxygen lockup over Deep Evergreen surface */}
            <OxygenLogo showTagline className="h-9 w-auto sm:h-11" />
          </a>

          <nav className="hidden items-center gap-6 md:flex lg:gap-7" aria-label="Primary Navigation">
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
                    active
                      ? 'font-medium text-[#FFFFFF]'
                      : 'text-[#F3EBDD]/80 hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-0.5 left-1.5 right-1.5 h-[1.5px] transition-transform duration-300 ${
                      active
                        ? 'scale-x-100 bg-[#C6A66B]'
                        : 'origin-left scale-x-0 bg-[#C6A66B] group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}

            <a
              href="/enquiry"
              onClick={(e) => handleLinkClick(e, '/enquiry')}
              className="group inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/35 bg-[#F3EBDD] px-5 py-2 font-sans text-[11px] font-medium tracking-[0.18em] text-[#18251F] uppercase transition-colors hover:bg-[#FFFFFF]"
            >
              <span>Enquire</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#075B43] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.8}
              />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EBDD]/35 bg-[#075B43]/75 text-[#FFFFFF] backdrop-blur-sm transition-colors hover:border-[#C6A66B] md:hidden"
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
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#12382E] p-6 text-[#F3EBDD] md:hidden"
          >
            <div className="flex items-center justify-between">
              <OxygenLogo showTagline className="h-9 w-auto" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EBDD]/30 bg-[#075B43]/60 text-[#FFFFFF]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              {[
                { label: 'Home', path: '/' },
                ...NAV_ITEMS,
                { label: 'Enquire', path: '/enquiry' },
              ].map((item, idx) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className="flex items-baseline justify-between border-b border-[#C6A66B]/20 pb-3.5 text-left font-serif text-3xl font-normal tracking-wide text-[#F3EBDD] transition-colors hover:text-[#C6A66B]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-[11px] tracking-[0.2em] text-[#789487]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-[#C6A66B]/20 pt-4 text-xs text-[#C6D4CC]">
              <span>Directed by {STUDIO_INFO.owner}</span>
              <span className="tracking-[0.16em] text-[#F3EBDD] uppercase">
                R.S. Puram · Coimbatore
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
