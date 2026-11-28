import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  EXPERIENCE_INTRO_MEDIA,
  EXPERIENCE_SERVICES,
  STUDIO_INFO,
} from '../data/oxygenData';

interface ExperienceSectionProps {
  onSelectServiceForEnquiry: (serviceTitle: string) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  onSelectServiceForEnquiry,
}) => {
  // null shows the studio / Nithesh portrait; selecting 0..2 transitions to that service's photo
  const [activeServiceIdx, setActiveServiceIdx] = useState<number | null>(null);

  const displayedPhoto =
    activeServiceIdx === null
      ? {
          key: 'studio-intro',
          src: EXPERIENCE_INTRO_MEDIA.src,
          alt: EXPERIENCE_INTRO_MEDIA.alt,
          objectPosition: EXPERIENCE_INTRO_MEDIA.objectPosition,
          caption: `${STUDIO_INFO.owner} · R.S. Puram, Coimbatore`,
        }
      : {
          key: EXPERIENCE_SERVICES[activeServiceIdx].id,
          src: EXPERIENCE_SERVICES[activeServiceIdx].image,
          alt: EXPERIENCE_SERVICES[activeServiceIdx].title,
          objectPosition: EXPERIENCE_SERVICES[activeServiceIdx].imagePosition,
          caption: `${EXPERIENCE_SERVICES[activeServiceIdx].index} · ${EXPERIENCE_SERVICES[activeServiceIdx].title}`,
        };

  return (
    <section
      id="experience"
      className="relative bg-[#F7F0DF] py-16 text-[#252923] sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: One striking portrait / wedding photograph reacting to selection */}
          <div className="lg:col-span-5">
            <div className="border border-[#B69A62]/35 bg-[#FAF6EC] p-2.5">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#103B2E]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={displayedPhoto.key}
                    src={displayedPhoto.src}
                    alt={displayedPhoto.alt}
                    loading="lazy"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    style={{ objectPosition: displayedPhoto.objectPosition }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#103B2E]/85 to-transparent" />
                <p className="pointer-events-none absolute inset-x-0 bottom-4 px-5 font-sans text-[11px] tracking-[0.18em] text-[#F7F0DF] uppercase">
                  {displayedPhoto.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Short studio & Nithesh intro + 3 interactive service categories */}
          <div className="lg:col-span-7">
            <p className="font-sans text-xs tracking-[0.24em] text-[#07583F] uppercase">
              The Oxygen Experience
            </p>
            <h2 className="mt-2.5 font-serif text-4xl leading-[1.1] font-normal text-[#252923] sm:text-5xl">
              Unhurried observation, led by {STUDIO_INFO.owner}.
            </h2>

            <p className="mt-5 max-w-2xl font-sans text-sm leading-relaxed font-light text-[#252923]/80 sm:text-base">
              Based in Coimbatore, <strong className="font-medium text-[#07583F]">OXYGEN</strong>{' '}
              crafts wedding photography, cinema, and editorial portraiture guided by natural light
              and honest emotion—never staged spectacle.
            </p>

            {/* Three concise interactive service categories */}
            <div className="mt-8 divide-y divide-[#B69A62]/30 border-t border-b border-[#B69A62]/30">
              {EXPERIENCE_SERVICES.map((service, idx) => {
                const selected = activeServiceIdx === idx;
                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    className="group py-4 sm:py-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveServiceIdx(idx)}
                        aria-pressed={selected}
                        className="flex flex-1 items-baseline gap-4 text-left"
                      >
                        <span className="font-sans text-xs tracking-[0.2em] text-[#B69A62]">
                          {service.index}
                        </span>
                        <div>
                          <h3
                            className={`font-serif text-2xl transition-colors sm:text-[1.7rem] ${
                              selected
                                ? 'text-[#07583F]'
                                : 'text-[#252923] group-hover:text-[#07583F]'
                            }`}
                          >
                            {service.title}
                          </h3>
                          <p className="mt-1 font-sans text-xs leading-relaxed text-[#252923]/70 sm:text-sm">
                            {service.summary}
                          </p>
                        </div>
                      </button>

                      <a
                        href="#contact"
                        onClick={() => onSelectServiceForEnquiry(service.title)}
                        aria-label={`Enquire about ${service.title}`}
                        className="mt-1 inline-flex shrink-0 items-center gap-1 font-sans text-[11px] tracking-[0.18em] text-[#07583F] uppercase transition-colors hover:text-[#B69A62]"
                      >
                        <span className="hidden sm:inline">Enquire</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
