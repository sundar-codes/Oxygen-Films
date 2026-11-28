import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Instagram, MapPin } from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data/oxygenData';

interface ContactSectionProps {
  preselectedService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [names, setNames] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [venue, setVenue] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const formattedMessage = [
    `Hello Nithesh / OXYGEN Studio,`,
    ``,
    `Names: ${names || '—'}`,
    `Celebration Date: ${eventDate || 'To be finalised'}`,
    `Location / Venue: ${venue || '—'}`,
    `Service Focus: ${service}`,
    notes ? `Notes: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!names.trim() || !venue.trim()) {
      setError('Please enter your names and celebration city or venue.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F7F0DF] py-20 text-[#252923] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: verified studio presence & atmospheric photograph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-sans text-xs tracking-[0.24em] text-[#07583F] uppercase">
              Begin the Conversation
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.1] font-normal text-[#252923] sm:text-5xl">
              Reserve Your Dates
            </h2>
            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed font-light text-[#252923]/75">
              Share your wedding dates, venue, and vision below. Enquiries are reviewed personally
              by Nithesh at our Coimbatore studio and via official Instagram DM.
            </p>

            {/* Studio details card */}
            <div className="mt-8 space-y-6 border-t border-[#B69A62]/35 pt-7">
              <div>
                <p className="font-sans text-[11px] tracking-[0.2em] text-[#07583F] uppercase">
                  Studio Address
                </p>
                <p className="mt-2 flex items-start gap-2.5 font-sans text-sm leading-relaxed text-[#252923]/85">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A62]" />
                  <span>
                    {STUDIO_INFO.addressLine1}
                    <br />
                    {STUDIO_INFO.addressLine2}
                  </span>
                </p>
                <a
                  href={STUDIO_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 font-sans text-xs tracking-[0.16em] text-[#07583F] uppercase underline decoration-[#B69A62]/60 underline-offset-4 hover:text-[#103B2E]"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div>
                <p className="font-sans text-[11px] tracking-[0.2em] text-[#07583F] uppercase">
                  Verified Studio Channel
                </p>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-3 border border-[#07583F]/30 bg-[#FAF6EC] px-4 py-3 text-sm text-[#252923] transition-colors hover:border-[#07583F] hover:bg-[#07583F] hover:text-[#F7F0DF]"
                >
                  <Instagram className="h-4 w-4 text-[#B69A62]" />
                  <span className="font-medium">{STUDIO_INFO.instagramHandle}</span>
                  <span className="text-xs opacity-70">· Instagram DM</span>
                </a>
              </div>
            </div>

            {/* Quiet visual accent photo */}
            <div className="mt-9 hidden overflow-hidden border border-[#B69A62]/30 sm:block">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/media/story-vintage-arrival.webp"
                  alt="Bride arriving in vintage car holding groom's hand"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_35%]"
                />
              </div>
            </div>
          </motion.div>

          {/* Right column: Architectural enquiry form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="border border-[#B69A62]/40 bg-[#FAF6EC] p-6 shadow-[0_24px_65px_rgba(16,59,46,0.06)] sm:p-10 lg:col-span-7"
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="flex items-baseline justify-between border-b border-[#B69A62]/25 pb-4">
                  <h3 className="font-serif text-2xl text-[#252923] sm:text-3xl">
                    Wedding & Film Enquiry
                  </h3>
                  <span className="font-sans text-[10px] tracking-[0.22em] text-[#07583F] uppercase">
                    OXYGEN · Coimbatore
                  </span>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="border border-[#07583F]/35 bg-[#07583F]/8 px-4 py-3 font-sans text-xs text-[#07583F]"
                  >
                    {error}
                  </p>
                )}

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="couple-names"
                      className="block font-sans text-[11px] tracking-[0.18em] text-[#252923]/75 uppercase"
                    >
                      Couple / Client Names *
                    </label>
                    <input
                      id="couple-names"
                      type="text"
                      required
                      value={names}
                      onChange={(e) => setNames(e.target.value)}
                      placeholder="e.g. Ananya & Karthik"
                      className="mt-2 w-full border-b border-[#252923]/25 bg-transparent py-2.5 font-sans text-sm text-[#252923] placeholder:text-[#252923]/35 focus:border-[#07583F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="event-date"
                      className="block font-sans text-[11px] tracking-[0.18em] text-[#252923]/75 uppercase"
                    >
                      Celebration Date(s)
                    </label>
                    <input
                      id="event-date"
                      type="text"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      placeholder="e.g. 14 – 16 February 2027"
                      className="mt-2 w-full border-b border-[#252923]/25 bg-transparent py-2.5 font-sans text-sm text-[#252923] placeholder:text-[#252923]/35 focus:border-[#07583F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="event-venue"
                      className="block font-sans text-[11px] tracking-[0.18em] text-[#252923]/75 uppercase"
                    >
                      City & Venue *
                    </label>
                    <input
                      id="event-venue"
                      type="text"
                      required
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      placeholder="e.g. Coimbatore / Kochi / Destination"
                      className="mt-2 w-full border-b border-[#252923]/25 bg-transparent py-2.5 font-sans text-sm text-[#252923] placeholder:text-[#252923]/35 focus:border-[#07583F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service-select"
                      className="block font-sans text-[11px] tracking-[0.18em] text-[#252923]/75 uppercase"
                    >
                      Coverage Interest
                    </label>
                    <select
                      id="service-select"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-2 w-full border-b border-[#252923]/25 bg-transparent py-2.5 font-sans text-sm text-[#252923] focus:border-[#07583F] focus:outline-none"
                    >
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.title} className="bg-[#FAF6EC]">
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="story-notes"
                    className="block font-sans text-[11px] tracking-[0.18em] text-[#252923]/75 uppercase"
                  >
                    Tell Us About Your Celebrations
                  </label>
                  <textarea
                    id="story-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your ceremony traditions, events, mood, or anything meaningful to you..."
                    className="mt-2 w-full resize-none border border-[#252923]/20 bg-[#F7F0DF]/55 p-3.5 font-sans text-sm text-[#252923] placeholder:text-[#252923]/35 focus:border-[#07583F] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="font-sans text-xs text-[#252923]/60">
                    Prepare your enquiry to copy or send directly via Instagram DM.
                  </p>
                  <button
                    type="submit"
                    className="border border-[#07583F] bg-[#07583F] px-8 py-3.5 font-sans text-xs font-medium tracking-[0.22em] text-[#F7F0DF] uppercase transition-colors duration-300 hover:bg-[#103B2E]"
                  >
                    Prepare Enquiry
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#B69A62]/25 pb-4">
                  <div>
                    <p className="font-sans text-[10px] tracking-[0.22em] text-[#07583F] uppercase">
                      Enquiry Ready
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-[#252923] sm:text-3xl">
                      Thank you, {names}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="font-sans text-xs tracking-[0.16em] text-[#07583F] underline underline-offset-4"
                  >
                    Edit Details
                  </button>
                </div>

                <p className="font-sans text-sm leading-relaxed text-[#252923]/80">
                  Copy your formatted brief below and send it directly to{' '}
                  <strong>{STUDIO_INFO.instagramHandle}</strong> so Nithesh can check date
                  availability and arrange a studio or call consultation.
                </p>

                <pre className="overflow-x-auto border border-[#B69A62]/30 bg-[#F7F0DF] p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#252923]">
                  {formattedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 border border-[#07583F] bg-[#07583F] px-6 py-3 font-sans text-xs font-medium tracking-[0.2em] text-[#F7F0DF] uppercase transition-colors hover:bg-[#103B2E]"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied ? 'Copied to Clipboard' : 'Copy Enquiry'}
                  </button>

                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#B69A62] px-6 py-3 font-sans text-xs font-medium tracking-[0.2em] text-[#252923] uppercase transition-colors hover:bg-[#B69A62] hover:text-[#103B2E]"
                  >
                    <Instagram className="h-4 w-4" />
                    Message {STUDIO_INFO.instagramHandle}
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
