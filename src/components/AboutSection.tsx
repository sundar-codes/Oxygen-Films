import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { STUDIO_INFO } from '../data/oxygenData';
import { OxygenLogo } from './OxygenLogo';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative bg-[#F7F0DF] py-20 text-[#252923] sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial visual composition with official Oxygen emerald crest */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="grid grid-cols-12 items-end gap-4 sm:gap-6">
              <div className="col-span-8 overflow-hidden border border-[#B69A62]/35 bg-[#103B2E]/5 p-2">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="/media/story-sunbeam-arch.webp"
                    alt="Warm sunbeams across a heritage wooden window illuminating a couple"
                    loading="lazy"
                    className="h-full w-full object-cover object-[50%_35%]"
                  />
                </div>
              </div>

              <div className="col-span-4 space-y-4 pb-6">
                <div className="aspect-[4/5] overflow-hidden border border-[#B69A62]/30">
                  <img
                    src="/media/story-armchair-groom.webp"
                    alt="Traditional South Indian groom seated in sunlit heritage hall"
                    loading="lazy"
                    className="h-full w-full object-cover object-[50%_28%]"
                  />
                </div>
                <div className="flex justify-center pt-2">
                  <OxygenLogo
                    variant="seal"
                    className="h-24 w-24 rounded-full shadow-[0_14px_35px_rgba(7,88,63,0.24)] sm:h-28 sm:w-28"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Studio introduction & philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-6"
          >
            <p className="font-sans text-xs tracking-[0.24em] text-[#07583F] uppercase">
              The Studio
            </p>

            <h2 className="mt-4 font-serif text-4xl leading-[1.1] font-normal text-[#252923] sm:text-5xl">
              Unhurried observation. Cinema that breathes.
            </h2>

            <div className="mt-7 h-px w-16 bg-[#B69A62]" />

            <div className="mt-7 space-y-5 font-sans text-sm leading-[1.85] font-light text-[#252923]/85 sm:text-base">
              <p>
                Founded by <strong className="font-medium text-[#252923]">{STUDIO_INFO.owner}</strong>{' '}
                in Coimbatore, <strong className="font-medium text-[#07583F]">OXYGEN</strong> is a
                boutique wedding photography and filmmaking studio devoted to stories told with
                emotional honesty and architectural poise.
              </p>
              <p>
                Across weddings, fashion portraiture, and documentary storytelling, we resist
                fleeting visual gimmicks—allowing natural light, heirloom colour, gentle movement,
                and real human connection to remain timeless decades from now.
              </p>
            </div>

            <div className="mt-9 grid gap-6 border-t border-[#B69A62]/30 pt-7 sm:grid-cols-2">
              <div>
                <p className="font-sans text-[11px] tracking-[0.2em] text-[#07583F] uppercase">
                  Creative Direction
                </p>
                <p className="mt-1.5 font-serif text-2xl text-[#252923]">
                  {STUDIO_INFO.owner}
                </p>
                <p className="mt-0.5 font-sans text-xs text-[#252923]/65">
                  Founder · Photographer & Filmmaker
                </p>
              </div>

              <div>
                <p className="font-sans text-[11px] tracking-[0.2em] text-[#07583F] uppercase">
                  Studio Atelier
                </p>
                <p className="mt-1.5 flex items-start gap-2 font-sans text-xs leading-relaxed text-[#252923]/80">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B69A62]" />
                  <span>{STUDIO_INFO.fullAddress}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
