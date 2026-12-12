import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  ImageOff,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { ABOUT_COMPANION_FRAME, OWNER_PORTRAIT, STUDIO_INFO } from '../data/oxygenData';

interface AboutSectionProps {
  mode?: 'preview' | 'page';
  onNavigate?: (path: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  mode = 'preview',
  onNavigate,
}) => {
  const isPage = mode === 'page';
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [companionFailed, setCompanionFailed] = useState(false);

  return (
    <section
      id="about"
      className={`relative bg-[#F1F0EA] text-[#111315] ${
        isPage ? 'min-h-screen pt-24 pb-20 sm:pt-28 sm:pb-24' : 'py-16 sm:py-24'
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {isPage && onNavigate && (
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="group mb-7 inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] text-[#777872] uppercase transition-colors hover:text-[#111315]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Home</span>
          </a>
        )}

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Natural Aspect Portrait Composition */}
          <motion.div
            initial={{ opacity: 0.94, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`grid grid-cols-12 items-end gap-4 sm:gap-5 ${
              isPage ? 'lg:col-span-6' : 'mx-auto max-w-md lg:col-span-5 lg:max-w-none'
            }`}
          >
            {OWNER_PORTRAIT && (
              <div
                className={`${
                  isPage ? 'col-span-8' : 'col-span-12 sm:col-span-9'
                } overflow-hidden rounded-2xl bg-[#E4E2DA] shadow-[0_18px_36px_-18px_rgba(17,19,21,0.22)]`}
              >
                  <div
                    style={{ aspectRatio: `${OWNER_PORTRAIT.width} / ${OWNER_PORTRAIT.height}` }}
                    className="w-full overflow-hidden"
                  >
                    {portraitFailed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#DFDDD4] p-6 text-center text-[#777872]">
                        <ImageOff className="h-6 w-6 text-[#858E7C]" strokeWidth={1.4} />
                        <span className="font-sans text-[11px] tracking-[0.14em] uppercase">
                          Nithesh · Oxygen Films
                        </span>
                      </div>
                    ) : (
                      <img
                        src={OWNER_PORTRAIT.thumbSrc}
                        srcSet={`${OWNER_PORTRAIT.thumbSrc} 720w, ${OWNER_PORTRAIT.src} 1680w`}
                        sizes="(max-width: 1024px) 78vw, 460px"
                        alt="Nithesh, founder of Oxygen Films wedding studio in Coimbatore"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        onDragStart={(e) => e.preventDefault()}
                        onError={() => setPortraitFailed(true)}
                        onContextMenu={(e) => e.preventDefault()}
                        className="protected-media block h-auto w-full object-contain"
                      />
                    )}
                  </div>
                </div>
            )}

            {isPage && ABOUT_COMPANION_FRAME && (
              <div className="col-span-4 pb-5">
                <div className="overflow-hidden rounded-2xl bg-[#E4E2DA] shadow-[0_14px_28px_-14px_rgba(17,19,21,0.18)]">
                  <div
                    style={{
                      aspectRatio: `${ABOUT_COMPANION_FRAME.width} / ${ABOUT_COMPANION_FRAME.height}`,
                    }}
                    className="w-full overflow-hidden"
                  >
                    {companionFailed ? (
                      <div className="flex h-full w-full items-center justify-center bg-[#DFDDD4] text-[#777872]">
                        <ImageOff className="h-5 w-5 text-[#858E7C]" strokeWidth={1.4} />
                      </div>
                    ) : (
                      <img
                        src={ABOUT_COMPANION_FRAME.thumbSrc}
                        alt="Candid wedding photography moment captured by Oxygen Films in Coimbatore"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        onDragStart={(e) => e.preventDefault()}
                        onError={() => setCompanionFailed(true)}
                        onContextMenu={(e) => e.preventDefault()}
                        className="protected-media block h-auto w-full object-contain"
                      />
                      )}
                    </div>
                  </div>
                </div>
            )}
          </motion.div>

          {/* Studio Narrative */}
          <div className={isPage ? 'lg:col-span-6' : 'lg:col-span-7'}>
            <p className="font-sans text-[11px] tracking-[0.24em] text-[#777872] uppercase">
              {isPage ? 'About The Studio · Coimbatore' : '03 · About The Studio'}
            </p>

            {isPage ? (
              <h1 className="mt-2.5 font-serif text-4xl leading-[1.08] font-normal text-[#111315] sm:text-5xl">
                Oxygen Films, directed by {STUDIO_INFO.owner}
              </h1>
            ) : (
              <h2 className="mt-2.5 font-serif text-4xl leading-[1.08] font-normal text-[#111315] sm:text-5xl">
                Honest wedding photography &amp; cinema from Coimbatore.
              </h2>
            )}

            <div className="mt-5 h-px w-14 bg-[#858E7C]" />

            <div className="mt-5 space-y-4 font-sans text-sm leading-[1.85] font-light text-[#111315]/80 sm:text-base">
              <p>
                Founded by <strong className="font-medium text-[#111315]">{STUDIO_INFO.owner}</strong>{' '}
                in R.S. Puram, Coimbatore,{' '}
                <strong className="font-medium text-[#111315]">Oxygen Films</strong> works across
                weddings, pre-wedding stories, engagements, receptions, and family portraits with a
                focus on unhurried documentary observation.
              </p>
              {isPage && (
                <p>
                  Instead of rigid posing or fleeting colour filters, every celebration is grounded in
                  natural light, genuine emotion, and timeless tonal balance—creating photographs and
                  wedding films that still feel true decades later.
                </p>
              )}
            </div>

            {isPage && (
              <div className="mt-8 grid gap-6 border-t border-[#D7D5CC] pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-sans text-[11px] tracking-[0.2em] text-[#777872] uppercase">
                    Specialties
                  </p>
                  <p className="mt-1.5 font-serif text-xl text-[#111315]">
                    Weddings · Cinema · Portraits
                  </p>
                  <p className="mt-1 font-sans text-xs font-light text-[#777872]">
                    Serving Coimbatore, Tamil Nadu &amp; destination celebrations.
                  </p>
                </div>

                <div>
                  <p className="font-sans text-[11px] tracking-[0.2em] text-[#777872] uppercase">
                    Coimbatore Studio
                  </p>
                  <p className="mt-1.5 flex items-start gap-2 font-sans text-xs leading-relaxed text-[#111315]/80">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#858E7C]" strokeWidth={1.7} />
                    <span>{STUDIO_INFO.fullAddress}</span>
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                    <a
                      href={STUDIO_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-sans text-xs text-[#111315] underline decoration-[#858E7C] underline-offset-4 hover:text-[#777872]"
                    >
                      <span>View Location on Google Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={STUDIO_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-sans text-xs text-[#111315] underline decoration-[#D7D5CC] underline-offset-4 hover:text-[#777872]"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      <span>{STUDIO_INFO.instagramHandle}</span>
                    </a>
                    <a
                      href={STUDIO_INFO.emailHref}
                      className="inline-flex items-center gap-1.5 font-sans text-xs text-[#111315] underline decoration-[#D7D5CC] underline-offset-4 hover:text-[#777872]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#858E7C]" />
                      <span>{STUDIO_INFO.email}</span>
                    </a>
                    <a
                      href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-sans text-xs text-[#111315] underline decoration-[#D7D5CC] underline-offset-4 hover:text-[#777872]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#858E7C]" />
                      <span>{STUDIO_INFO.whatsappDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              {!isPage && onNavigate && (
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="group inline-flex items-center gap-2 rounded-full border border-[#111315]/25 px-6 py-3 font-sans text-xs font-medium tracking-[0.16em] text-[#111315] uppercase transition-colors hover:border-[#111315]"
                >
                  <span>About the Studio</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              <a
                href="/enquiry"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/enquiry');
                  }
                }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#111315] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.18em] text-[#F1F0EA] uppercase transition-colors hover:bg-[#858E7C]"
              >
                <span>Enquire With {STUDIO_INFO.owner}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
