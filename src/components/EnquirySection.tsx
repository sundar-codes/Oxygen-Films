import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Instagram,
  Loader2,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/oxygenData';
import {
  COUNTRY_CODES,
  EVENT_TYPES,
  buildWhatsAppEnquiryText,
  sanitizePhoneDigits,
  validateEnquiry,
  type EnquiryFieldErrors,
  type EnquiryPayload,
} from '../utils/enquiryValidation';

const INITIAL_FORM: EnquiryPayload = {
  name: '',
  countryCode: '+91',
  phone: '',
  email: '',
  eventType: EVENT_TYPES[0],
  location: '',
  website: '',
};

const FIELD_CLASSES =
  'w-full rounded-2xl border bg-[#FAF8F4] px-4 py-3.5 font-sans text-sm text-[#0B0B0D] placeholder:text-[#8C8982]/75 transition-colors focus:border-[#0B0B0D] focus:outline-none';

export const EnquirySection: React.FC = () => {
  const [form, setForm] = useState<EnquiryPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [whatsappFallback, setWhatsappFallback] = useState<string | null>(null);
  const [copiedWa, setCopiedWa] = useState(false);

  const updateField = <K extends keyof EnquiryPayload>(key: K, value: EnquiryPayload[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitStatus?.type === 'error') setSubmitStatus(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    const check = validateEnquiry(form);
    if (!check.valid) {
      setErrors(check.errors);
      setSubmitStatus({
        type: 'error',
        message: 'Please review the highlighted fields before sending your enquiry.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(check.sanitized),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: EnquiryFieldErrors;
        customerEmailSent?: boolean;
        ownerEmailSent?: boolean;
      };

      if (!res.ok || !payload.ok || !payload.customerEmailSent || !payload.ownerEmailSent) {
        if (payload.fieldErrors) setErrors(payload.fieldErrors);
        setSubmitStatus({
          type: 'error',
          message:
            payload.error ||
            'Unable to send your enquiry right now. Please try Enquire via WhatsApp or Instagram DM.',
        });
        return;
      }

      setErrors({});
      setSubmitStatus({
        type: 'success',
        message:
          payload.message ||
          'Thank you. Your enquiry has been received and a confirmation email has been sent to your inbox.',
      });
    } catch {
      setSubmitStatus({
        type: 'error',
        message:
          'Network error while sending enquiry. Please check your connection or use Enquire via WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    setWhatsappFallback(null);
    const sanitized: EnquiryPayload = {
      ...form,
      phone: sanitizePhoneDigits(form.phone),
    };
    const text = buildWhatsAppEnquiryText(sanitized);

    if (STUDIO_INFO.whatsappNumber) {
      const url = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    setWhatsappFallback(text);
  };

  const copyWhatsAppText = async () => {
    if (!whatsappFallback) return;
    try {
      await navigator.clipboard.writeText(whatsappFallback);
      setCopiedWa(true);
      window.setTimeout(() => setCopiedWa(false), 2500);
    } catch {
      setCopiedWa(false);
    }
  };

  return (
    <section
      id="enquiry"
      className="border-t border-[#0B0B0D]/12 bg-[#FAF8F4] py-16 text-[#0B0B0D] sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0B0B0D]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-xs tracking-[0.24em] text-[#8C8982] uppercase">
              Enquiry
            </p>
            <h2 className="mt-2.5 font-serif text-4xl leading-[1.08] font-normal text-[#0B0B0D] sm:text-5xl">
              Let's create something unforgettable.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              href={STUDIO_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full border border-[#0B0B0D]/20 bg-[#F4F0E8] px-4 py-2.5 font-sans text-xs tracking-[0.12em] text-[#0B0B0D] transition-colors hover:border-[#C5A477]"
            >
              <MapPin
                className="h-3.5 w-3.5 text-[#C5A477] transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.7}
              />
              <span>R.S. Puram, Coimbatore</span>
              <ExternalLink className="h-3 w-3 text-[#8C8982]" />
            </motion.a>

            <motion.a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full border border-[#0B0B0D]/20 bg-[#F4F0E8] px-4 py-2.5 font-sans text-xs tracking-[0.12em] text-[#0B0B0D] transition-colors hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#F4F0E8]"
            >
              <Instagram
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-6"
                strokeWidth={1.7}
              />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </motion.a>
          </div>
        </div>

        {/* Clean 5-Field Form Container */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 rounded-3xl border border-[#C5A477]/35 bg-[#F4F0E8] p-6 shadow-[0_24px_60px_-20px_rgba(11,11,13,0.1)] sm:p-10"
        >
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="enquiry-website">Website</label>
            <input
              id="enquiry-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website || ''}
              onChange={(e) => updateField('website', e.target.value)}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {/* 1. Full Name */}
            <div>
              <label
                htmlFor="enquiry-name"
                className="mb-2 block font-sans text-[11px] font-medium tracking-[0.18em] text-[#0B0B0D] uppercase"
              >
                Full Name *
              </label>
              <input
                id="enquiry-name"
                type="text"
                autoComplete="name"
                required
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                className={`${FIELD_CLASSES} ${
                  errors.name ? 'border-[#9B2C2C]' : 'border-[#0B0B0D]/15'
                }`}
              />
              {errors.name && (
                <p className="mt-1.5 font-sans text-xs text-[#9B2C2C]">{errors.name}</p>
              )}
            </div>

            {/* 2. Email Address */}
            <div>
              <label
                htmlFor="enquiry-email"
                className="mb-2 block font-sans text-[11px] font-medium tracking-[0.18em] text-[#0B0B0D] uppercase"
              >
                Email Address *
              </label>
              <input
                id="enquiry-email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className={`${FIELD_CLASSES} ${
                  errors.email ? 'border-[#9B2C2C]' : 'border-[#0B0B0D]/15'
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 font-sans text-xs text-[#9B2C2C]">{errors.email}</p>
              )}
            </div>

            {/* 3. Mobile Number (Country code + digits) */}
            <div>
              <label
                htmlFor="enquiry-phone"
                className="mb-2 block font-sans text-[11px] font-medium tracking-[0.18em] text-[#0B0B0D] uppercase"
              >
                Mobile Number *
              </label>
              <div className="flex gap-2.5">
                <select
                  aria-label="Country code"
                  value={form.countryCode}
                  onChange={(e) => updateField('countryCode', e.target.value)}
                  className="w-[108px] shrink-0 rounded-2xl border border-[#0B0B0D]/15 bg-[#FAF8F4] px-3 py-3.5 font-sans text-sm text-[#0B0B0D] transition-colors focus:border-[#0B0B0D] focus:outline-none"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>

                <input
                  id="enquiry-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  required
                  placeholder="98765 43210"
                  value={form.phone}
                  onChange={(e) => updateField('phone', sanitizePhoneDigits(e.target.value))}
                  className={`${FIELD_CLASSES} ${
                    errors.phone ? 'border-[#9B2C2C]' : 'border-[#0B0B0D]/15'
                  }`}
                />
              </div>
              {errors.phone && (
                <p className="mt-1.5 font-sans text-xs text-[#9B2C2C]">{errors.phone}</p>
              )}
            </div>

            {/* 4. Event Type */}
            <div>
              <label
                htmlFor="enquiry-event-type"
                className="mb-2 block font-sans text-[11px] font-medium tracking-[0.18em] text-[#0B0B0D] uppercase"
              >
                Event Type *
              </label>
              <select
                id="enquiry-event-type"
                required
                value={form.eventType}
                onChange={(e) => updateField('eventType', e.target.value)}
                className={`${FIELD_CLASSES} ${
                  errors.eventType ? 'border-[#9B2C2C]' : 'border-[#0B0B0D]/15'
                }`}
              >
                {EVENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.eventType && (
                <p className="mt-1.5 font-sans text-xs text-[#9B2C2C]">{errors.eventType}</p>
              )}
            </div>

            {/* 5. Event Location */}
            <div className="sm:col-span-2">
              <label
                htmlFor="enquiry-location"
                className="mb-2 block font-sans text-[11px] font-medium tracking-[0.18em] text-[#0B0B0D] uppercase"
              >
                Event Location *
              </label>
              <input
                id="enquiry-location"
                type="text"
                required
                placeholder="City, venue or destination (e.g. Coimbatore, Chennai, destination wedding)"
                value={form.location}
                onChange={(e) => updateField('location', e.target.value)}
                className={`${FIELD_CLASSES} ${
                  errors.location ? 'border-[#9B2C2C]' : 'border-[#0B0B0D]/15'
                }`}
              />
              {errors.location && (
                <p className="mt-1.5 font-sans text-xs text-[#9B2C2C]">{errors.location}</p>
              )}
            </div>
          </div>

          {/* Feedback banner */}
          {submitStatus && (
            <div
              role="status"
              className={`mt-6 flex items-start gap-3 rounded-2xl border p-4 font-sans text-sm ${
                submitStatus.type === 'success'
                  ? 'border-[#C5A477] bg-[#FAF8F4] text-[#0B0B0D]'
                  : 'border-[#9B2C2C]/40 bg-[#9B2C2C]/8 text-[#9B2C2C]'
              }`}
            >
              {submitStatus.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A477]" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <p className="leading-relaxed">{submitStatus.message}</p>
            </div>
          )}

          {/* WhatsApp fallback preview when WhatsApp number env var is unset */}
          {whatsappFallback && (
            <div className="mt-6 rounded-2xl border border-[#C5A477]/50 bg-[#FAF8F4] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-sans text-xs font-medium tracking-[0.16em] text-[#0B0B0D] uppercase">
                  Studio WhatsApp Number Not Yet Linked — Formatted Message Ready
                </p>
                <button
                  type="button"
                  onClick={copyWhatsAppText}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0B0B0D]/25 px-3.5 py-1.5 font-sans text-[11px] tracking-[0.14em] text-[#0B0B0D] uppercase transition-colors hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#F4F0E8]"
                >
                  <Copy className="h-3 w-3" />
                  <span>{copiedWa ? 'Copied' : 'Copy Message'}</span>
                </button>
              </div>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#0B0B0D]/80">
                {whatsappFallback}
              </pre>
            </div>
          )}

          {/* Actions Row */}
          <div className="mt-8 flex flex-col items-stretch justify-between gap-4 border-t border-[#0B0B0D]/12 pt-6 sm:flex-row sm:items-center">
            <p className="font-sans text-xs font-light leading-relaxed text-[#8C8982]">
              Submitting sends an acknowledgement to your email; availability is confirmed separately
              after Nithesh reviews your celebration details.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
              <motion.button
                type="button"
                onClick={handleWhatsApp}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#0B0B0D]/30 bg-[#FAF8F4] px-6 py-3.5 font-sans text-xs font-medium tracking-[0.16em] text-[#0B0B0D] uppercase transition-colors hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#F4F0E8]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#C5A477] transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.7}
                />
                <span>Enquire via WhatsApp</span>
              </motion.button>

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={submitting ? undefined : { y: -2 }}
                whileTap={submitting ? undefined : { scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#0B0B0D] bg-[#0B0B0D] px-8 py-3.5 font-sans text-xs font-medium tracking-[0.18em] text-[#F4F0E8] uppercase transition-colors hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Enquiry</span>
                    <Send
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.7}
                    />
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
