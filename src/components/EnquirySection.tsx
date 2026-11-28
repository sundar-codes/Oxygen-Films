import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Instagram, MapPin } from 'lucide-react';
import { EXPERIENCE_SERVICES, STUDIO_INFO } from '../data/oxygenData';

interface EnquirySectionProps {
  preselectedService?: string;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({ preselectedService }) => {
  const [name, setName] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [cityVenue, setCityVenue] = useState('');
  const [service, setService] = useState(EXPERIENCE_SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (preselectedService) setService(preselectedService);
  }, [preselectedService]);

  const briefText = [
    `Hello ${STUDIO_INFO.owner} / OXYGEN,`,
    `Name: ${name || '—'}`,
    `Wedding Date: ${weddingDate || 'Flexible'}`,
    `City / Venue: ${cityVenue || '—'}`,
    `Service: ${service}`,
    message ? `Message: ${message}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !cityVenue.trim()) {
      setError('Please enter your name and city or venue.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#B69A62]/25 bg-[#FAF6EC] py-16 text-[#252923] sm:py-22"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Concise Enquiry Header & Direct Verified Links */}
          <div className="lg:col-span-5">
            <p className="font-sans text-xs tracking-[0.24em] text-[#07583F] uppercase">
              Enquiry
            </p>
            <h2 className="mt-2.5 font-serif text-4xl leading-[1.08] font-normal text-[#252923] sm:text-[2.85rem]">
              Let's create something unforgettable.
            </h2>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#07583F]/35 px-4 py-2.5 font-sans text-xs tracking-[0.14em] text-[#07583F] transition-colors hover:border-[#07583F] hover:bg-[#07583F] hover:text-[#F7F0DF]"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{STUDIO_INFO.instagramHandle}</span>
              </a>

              <a
                href={STUDIO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#B69A62]/50 px-4 py-2.5 font-sans text-xs tracking-[0.14em] text-[#252923] transition-colors hover:border-[#07583F] hover:text-[#07583F]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#B69A62]" />
                <span>Google Maps</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            </div>
          </div>

          {/* Compact Short Enquiry Form */}
          <div className="border border-[#B69A62]/35 bg-[#F7F0DF] p-6 sm:p-8 lg:col-span-7">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {error && (
                  <p
                    role="alert"
                    className="border border-[#07583F]/35 bg-[#07583F]/8 px-3.5 py-2.5 font-sans text-xs text-[#07583F]"
                  >
                    {error}
                  </p>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block font-sans text-[11px] tracking-[0.18em] text-[#252923]/75 uppercase"
                    >
                      Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your names"
                      className="mt-1.5 w-full border-b border-[#252923]/25 bg-transparent py-2 font-sans text-sm text-[#252923] placeholder:text-[#252923]/35 focus:border-[#07583F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-date"
                      className="block font-sans text-[11px] tracking-[0.18em] text-[#252923]/75 uppercase"
                    >
                      Wedding Date
                    </label>
                    <input
                      id="enquiry-date"
                      type="text"
                      value={weddingDate}
                      onChange={(e) => setWeddingDate(e.target.value)}
                      placeholder="Month / dates"
                      className="mt-1.5 w-full border-b border-[#252923]/25 bg-transparent py-2 font-sans text-sm text-[#252923] placeholder:text-[#252923]/35 focus:border-[#07583F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-venue"
                      className="block font-sans text-[11px] tracking-[0.18em] text-[#252923]/75 uppercase"
                    >
                      City / Venue *
                    </label>
                    <input
                      id="enquiry-venue"
                      type="text"
                      required
                      value={cityVenue}
                      onChange={(e) => setCityVenue(e.target.value)}
                      placeholder="Coimbatore, Kochi, etc."
                      className="mt-1.5 w-full border-b border-[#252923]/25 bg-transparent py-2 font-sans text-sm text-[#252923] placeholder:text-[#252923]/35 focus:border-[#07583F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block font-sans text-[11px] tracking-[0.18em] text-[#252923]/75 uppercase"
                    >
                      Service
                    </label>
                    <select
                      id="enquiry-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full border-b border-[#252923]/25 bg-transparent py-2 font-sans text-sm text-[#252923] focus:border-[#07583F] focus:outline-none"
                    >
                      {EXPERIENCE_SERVICES.map((item) => (
                        <option key={item.id} value={item.title} className="bg-[#F7F0DF]">
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block font-sans text-[11px] tracking-[0.18em] text-[#252923]/75 uppercase"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Events, traditions, or anything you'd like to share..."
                    className="mt-1.5 w-full resize-none border border-[#252923]/20 bg-[#FAF6EC] p-3 font-sans text-sm text-[#252923] placeholder:text-[#252923]/35 focus:border-[#07583F] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="border border-[#07583F] bg-[#07583F] px-7 py-3 font-sans text-xs font-medium tracking-[0.2em] text-[#F7F0DF] uppercase transition-colors hover:bg-[#103B2E]"
                  >
                    Prepare Enquiry
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-[#B69A62]/30 pb-3">
                  <h3 className="font-serif text-2xl text-[#252923]">Thank you, {name}</h3>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="font-sans text-xs text-[#07583F] underline underline-offset-4"
                  >
                    Edit
                  </button>
                </div>

                <pre className="border border-[#B69A62]/30 bg-[#FAF6EC] p-3.5 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#252923]">
                  {briefText}
                </pre>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 border border-[#07583F] bg-[#07583F] px-5 py-2.5 font-sans text-xs font-medium tracking-[0.18em] text-[#F7F0DF] uppercase transition-colors hover:bg-[#103B2E]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy Brief'}
                  </button>
                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#B69A62] px-5 py-2.5 font-sans text-xs font-medium tracking-[0.18em] text-[#252923] uppercase transition-colors hover:bg-[#B69A62] hover:text-[#103B2E]"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    Send on Instagram
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
