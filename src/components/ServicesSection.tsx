import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/oxygenData';

interface ServicesSectionProps {
  onSelectServiceForEnquiry: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForEnquiry,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SERVICES[activeIdx];

  return (
    <section
      id="services"
      className="relative bg-[#07583F] py-20 text-[#F7F0DF] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#B69A62]/30 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-xs tracking-[0.24em] text-[#B69A62] uppercase">
              Offerings
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#F7F0DF] sm:text-5xl lg:text-[3.5rem]">
              Crafted Around Your Story
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#F7F0DF]/80">
            Weddings, fashion, and documentary commissions—tailored cleanly for intimate
            ceremonies and multi-day celebrations.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          {/* Interactive architectural service index */}
          <div className="divide-y divide-[#F7F0DF]/15 border-t border-b border-[#F7F0DF]/15 lg:col-span-7">
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="group transition-colors duration-300"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-expanded={isSelected}
                    className="flex w-full items-baseline justify-between gap-4 py-6 text-left"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-sans text-xs tracking-[0.2em] text-[#B69A62]">
                        {service.index}
                      </span>
                      <div>
                        <h3
                          className={`font-serif text-2xl transition-colors sm:text-3xl ${
                            isSelected
                              ? 'text-[#F7F0DF]'
                              : 'text-[#F7F0DF]/70 group-hover:text-[#F7F0DF]'
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="mt-1 font-sans text-xs text-[#F7F0DF]/65 sm:text-sm">
                          {service.tagline}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isSelected
                          ? 'translate-x-0.5 -translate-y-0.5 text-[#B69A62]'
                          : 'text-[#F7F0DF]/35 group-hover:text-[#B69A62]'
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-9 sm:pl-11">
                          <p className="max-w-xl font-sans text-sm leading-relaxed font-light text-[#F7F0DF]/85">
                            {service.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {service.highlights.map((item) => (
                              <span
                                key={item}
                                className="border border-[#B69A62]/40 px-3 py-1 font-sans text-[11px] tracking-[0.12em] text-[#F7F0DF]/90"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                          <a
                            href="#contact"
                            onClick={() => onSelectServiceForEnquiry(service.title)}
                            className="mt-5 inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.2em] text-[#B69A62] uppercase underline decoration-[#B69A62]/50 underline-offset-4 transition-colors hover:text-[#F7F0DF]"
                          >
                            Enquire for {service.title}
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Sticky visual frame accompanying active service */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="border border-[#B69A62]/35 bg-[#103B2E] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#103B2E]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{ objectPosition: current.imagePosition }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#103B2E]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="font-sans text-[10px] tracking-[0.22em] text-[#B69A62] uppercase">
                    {current.index} · Selected Discipline
                  </span>
                  <p className="mt-1 font-serif text-2xl text-[#F7F0DF]">{current.title}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
