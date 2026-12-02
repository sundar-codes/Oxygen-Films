import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { ABOUT_COMPANION_FRAME, OWNER_PORTRAIT, STUDIO_INFO } from '../data/oxygenData';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-[#F4F0E8] py-18 text-[#0B0B0D] sm:py-26"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait composition preserving natural aspect ratio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-12 items-end gap-4 sm:gap-6 lg:col-span-6"
          >
            {OWNER_PORTRAIT && (
              <div className="col-span-8 border border-[#C5A477]/45 bg-[#FAF8F4] p-2">
                <div
                  style={{ aspectRatio: `${OWNER_PORTRAIT.width} / ${OWNER_PORTRAIT.height}` }}
                  className="w-full overflow-hidden bg-[#131316]"
                >
                  <img
                    src={OWNER_PORTRAIT.src}
                    srcSet={`${OWNER_PORTRAIT.thumbSrc} 720w, ${OWNER_PORTRAIT.src} 1680w`}
                    sizes="(max-width: 1024px) 62vw, 32vw"
                    alt={OWNER_PORTRAIT.alt}
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            )}

            {ABOUT_COMPANION_FRAME && (
              <div className="col-span-4 pb-6">
                <div className="border border-[#0B0B0D]/15 bg-[#FAF8F4] p-1.5">
                  <div
                    style={{
                      aspectRatio: `${ABOUT_COMPANION_FRAME.width} / ${ABOUT_COMPANION_FRAME.height}`,
                    }}
                    className="w-full overflow-hidden bg-[#131316]"
                  >
                    <img
                      src={ABOUT_COMPANION_FRAME.thumbSrc}
                      alt={ABOUT_COMPANION_FRAME.alt}
                      loading="lazy"
                      className="block h-auto w-full"
                    />
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Personal, authentic owner & brand story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-sans text-xs tracking-[0.24em] text-[#8C8982] uppercase">
              About The Studio
            </p>
            <h2 className="mt-2.5 font-serif text-4xl leading-[1.1] font-normal text-[#0B0B0D] sm:text-5xl">
              OXYGEN Films, by {STUDIO_INFO.owner}
            </h2>

            <div className="mt-6 h-px w-16 bg-[#C5A477]" />

            <div className="mt-6 space-y-4 font-sans text-sm leading-[1.85] font-light text-[#0B0B0D]/80 sm:text-base">
              <p>
                Founded by <strong className="font-medium text-[#0B0B0D]">{STUDIO_INFO.owner}</strong>{' '}
                in R.S. Puram, Coimbatore, <strong className="font-medium text-[#0B0B0D]">OXYGEN Films</strong>{' '}
                was built around a quiet belief: the photographs and films you return to decades
                later are never the posed ones—they are the unguarded moments in between.
              </p>
              <p>
                Working across weddings, fashion, and documentary storytelling, our focus stays
                grounded in natural light, honest emotion, family warmth, and timeless colour so
                every celebration remains true to how it felt.
              </p>
            </div>

            {/* Verified studio focus & location */}
            <div className="mt-8 grid gap-6 border-t border-[#0B0B0D]/15 pt-6 sm:grid-cols-2">
              <div>
                <p className="font-sans text-[11px] tracking-[0.2em] text-[#8C8982] uppercase">
                  Focus
                </p>
                <p className="mt-1.5 font-serif text-xl text-[#0B0B0D]">
                  Weddings · Films · Documentary
                </p>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 font-sans text-xs text-[#0B0B0D] underline decoration-[#C5A477] underline-offset-4 hover:text-[#8C8982]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#C5A477]" />
                  <span>{STUDIO_INFO.instagramHandle}</span>
                </a>
              </div>

              <div>
                <p className="font-sans text-[11px] tracking-[0.2em] text-[#8C8982] uppercase">
                  Coimbatore Studio
                </p>
                <p className="mt-1.5 flex items-start gap-2 font-sans text-xs leading-relaxed text-[#0B0B0D]/75">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A477]" />
                  <span>{STUDIO_INFO.fullAddress}</span>
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 border border-[#0B0B0D] bg-[#0B0B0D] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.2em] text-[#F4F0E8] uppercase transition-colors hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D]"
              >
                <span>Enquire With Nithesh</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
