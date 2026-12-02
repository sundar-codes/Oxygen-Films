import React, { useState } from 'react';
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
  ADDITIONAL_PREFERENCES,
  BUDGET_OPTIONS,
  COUNTRY_CODES,
  COVERAGE_TYPES,
  EVENT_TYPES,
  VERIFIED_SERVICES,
  buildWhatsAppEnquiryText,
  sanitizePhoneDigits,
  validateEnquiry,
  type EnquiryFieldErrors,
  type EnquiryPayload,
} from '../utils/enquiryValidation';

const INITIAL_FORM: EnquiryPayload = {
  name: '',
  email: '',
  countryCode: '+91',
  phone: '',
  eventType: EVENT_TYPES[0],
  eventDate: '',
  venue: '',
  city: '',
  services: [VERIFIED_SERVICES[0], VERIFIED_SERVICES[1]],
  coverageType: COVERAGE_TYPES[0],
  preferences: [],
  budget: BUDGET_OPTIONS[0],
  message: '',
  website: '',
};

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

  const toggleArrayItem = (key: 'services' | 'preferences', item: string) => {
    setForm((prev) => {
      const exists = prev[key].includes(item);
      const next = exists ? prev[key].filter((v) => v !== item) : [...prev[key], item];
      return { ...prev, [key]: next };
    });
    if (key === 'services' && errors.services) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.services;
        return next;
      });
    }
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
            'Unable to send your enquiry right now. Please try WhatsApp or Instagram DM.',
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
          'Network error while sending enquiry. Please check your connection or enquire via WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    setWhatsappFallback(null);
    const sanitized = {
      ...form,
      phone: sanitizePhoneDigits(form.phone),
    };
    const encoded = encodeURIComponent(buildWhatsAppEnquiryText(sanitized));

    if (STUDIO_INFO.whatsappNumber) {
      const url = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encoded}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    // No invented phone number: show transparent configuration note + pre-formatted message
    setWhatsappFallback(buildWhatsAppEnquiryText(sanitized));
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
      className="border-t border-[#0B0B0D]/12 bg-[#FAF8F4] py-18 text-[#0B0B0D] sm:py-26"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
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

          <div className="flex flex-wrap gap-3">
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#0B0B0D]/25 px-4 py-2.5 font-sans text-xs tracking-[0.14em] text-[#0B0B0D] transition-colors hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#F4F0E8]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#C5A477]" />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </a>

            <a
              href={STUDIO_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#C5A477]/60 px-4 py-2.5 font-sans text-xs tracking-[0.14em] text-[#0B0B0D] transition-colors hover:border-[#0B0B0D]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#C5A477]" />
              <span>R.S. Puram, Coimbatore</span>
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
          </div>
        </div>

        {/* Complete Validated Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 border border-[#C5A477]/45 bg-[#F4F0E8] p-6 sm:p-10"
        >
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website-field">Website</label>
            <input
              id="website-field"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => updateField('website', e.target.value)}
            />
          </div>

          {/* 1. Personal Details */}
          <div>
            <h3 className="border-b border-[#0B0B0D]/12 pb-2.5 font-sans text-xs font-medium tracking-[0.22em] text-[#0B0B0D] uppercase">
              01 · Personal Details
            </h3>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label
                  htmlFor="enq-name"
                  className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase"
                >
                  Full Name *
                </label>
                <input
                  id="enq-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="e.g. Ananya Krishnan"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-2 w-full border-b border-[#0B0B0D]/25 bg-transparent py-2.5 font-sans text-sm text-[#0B0B0D] placeholder:text-[#8C8982]/70 focus:border-[#C5A477] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 font-sans text-xs text-red-700">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enq-email"
                  className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase"
                >
                  Email Address *
                </label>
                <input
                  id="enq-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="name@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-2 w-full border-b border-[#0B0B0D]/25 bg-transparent py-2.5 font-sans text-sm text-[#0B0B0D] placeholder:text-[#8C8982]/70 focus:border-[#C5A477] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 font-sans text-xs text-red-700">{errors.email}</p>
                )}
              </div>

              <div className="sm:col-span-2 lg:col-span-1">
                <label
                  htmlFor="enq-phone"
                  className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase"
                >
                  Mobile Number *
                </label>
                <div className="mt-2 flex items-end gap-2">
                  <select
                    aria-label="Country code"
                    value={form.countryCode}
                    onChange={(e) => updateField('countryCode', e.target.value)}
                    className="w-28 shrink-0 border-b border-[#0B0B0D]/25 bg-transparent py-2.5 font-sans text-sm text-[#0B0B0D] focus:border-[#C5A477] focus:outline-none"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code} className="bg-[#FAF8F4]">
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    id="enq-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      updateField('phone', e.target.value.replace(/[^\d\s()-]/g, ''))
                    }
                    placeholder="9876543210"
                    aria-invalid={Boolean(errors.phone)}
                    className="min-w-0 flex-1 border-b border-[#0B0B0D]/25 bg-transparent py-2.5 font-sans text-sm text-[#0B0B0D] placeholder:text-[#8C8982]/70 focus:border-[#C5A477] focus:outline-none"
                  />
                </div>
                {(errors.countryCode || errors.phone) && (
                  <p className="mt-1.5 font-sans text-xs text-red-700">
                    {errors.countryCode || errors.phone}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 2. Event Details */}
          <div className="mt-10">
            <h3 className="border-b border-[#0B0B0D]/12 pb-2.5 font-sans text-xs font-medium tracking-[0.22em] text-[#0B0B0D] uppercase">
              02 · Event Details
            </h3>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label
                  htmlFor="enq-event-type"
                  className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase"
                >
                  Event Type *
                </label>
                <select
                  id="enq-event-type"
                  value={form.eventType}
                  onChange={(e) => updateField('eventType', e.target.value)}
                  className="mt-2 w-full border-b border-[#0B0B0D]/25 bg-transparent py-2.5 font-sans text-sm text-[#0B0B0D] focus:border-[#C5A477] focus:outline-none"
                >
                  {EVENT_TYPES.map((ev) => (
                    <option key={ev} value={ev} className="bg-[#FAF8F4]">
                      {ev}
                    </option>
                  ))}
                </select>
                {errors.eventType && (
                  <p className="mt-1.5 font-sans text-xs text-red-700">{errors.eventType}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enq-date"
                  className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase"
                >
                  Event Date *
                </label>
                <input
                  id="enq-date"
                  type="date"
                  required
                  value={form.eventDate}
                  onChange={(e) => updateField('eventDate', e.target.value)}
                  aria-invalid={Boolean(errors.eventDate)}
                  className="mt-2 w-full border-b border-[#0B0B0D]/25 bg-transparent py-2.5 font-sans text-sm text-[#0B0B0D] focus:border-[#C5A477] focus:outline-none"
                />
                {errors.eventDate && (
                  <p className="mt-1.5 font-sans text-xs text-red-700">{errors.eventDate}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enq-venue"
                  className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase"
                >
                  Event Venue / Location *
                </label>
                <input
                  id="enq-venue"
                  type="text"
                  required
                  value={form.venue}
                  onChange={(e) => updateField('venue', e.target.value)}
                  placeholder="Venue or mandapam name"
                  aria-invalid={Boolean(errors.venue)}
                  className="mt-2 w-full border-b border-[#0B0B0D]/25 bg-transparent py-2.5 font-sans text-sm text-[#0B0B0D] placeholder:text-[#8C8982]/70 focus:border-[#C5A477] focus:outline-none"
                />
                {errors.venue && (
                  <p className="mt-1.5 font-sans text-xs text-red-700">{errors.venue}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enq-city"
                  className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase"
                >
                  City *
                </label>
                <input
                  id="enq-city"
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="e.g. Coimbatore, Chennai"
                  aria-invalid={Boolean(errors.city)}
                  className="mt-2 w-full border-b border-[#0B0B0D]/25 bg-transparent py-2.5 font-sans text-sm text-[#0B0B0D] placeholder:text-[#8C8982]/70 focus:border-[#C5A477] focus:outline-none"
                />
                {errors.city && (
                  <p className="mt-1.5 font-sans text-xs text-red-700">{errors.city}</p>
                )}
              </div>
            </div>

            {/* Services required checkboxes */}
            <div className="mt-7">
              <span className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase">
                Services Required *
              </span>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {VERIFIED_SERVICES.map((srv) => {
                  const checked = form.services.includes(srv);
                  return (
                    <label
                      key={srv}
                      className={`flex cursor-pointer items-center gap-3 border px-3.5 py-2.5 font-sans text-xs transition-colors ${
                        checked
                          ? 'border-[#0B0B0D] bg-[#0B0B0D] text-[#F4F0E8]'
                          : 'border-[#0B0B0D]/15 bg-[#FAF8F4] text-[#0B0B0D]/85 hover:border-[#C5A477]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleArrayItem('services', srv)}
                        className="accent-[#C5A477]"
                      />
                      <span>{srv}</span>
                    </label>
                  );
                })}
              </div>
              {errors.services && (
                <p className="mt-1.5 font-sans text-xs text-red-700">{errors.services}</p>
              )}
            </div>
          </div>

          {/* 3. Requirements */}
          <div className="mt-10">
            <h3 className="border-b border-[#0B0B0D]/12 pb-2.5 font-sans text-xs font-medium tracking-[0.22em] text-[#0B0B0D] uppercase">
              03 · Coverage & Requirements
            </h3>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enq-coverage"
                  className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase"
                >
                  Type of Coverage Required *
                </label>
                <select
                  id="enq-coverage"
                  value={form.coverageType}
                  onChange={(e) => updateField('coverageType', e.target.value)}
                  className="mt-2 w-full border-b border-[#0B0B0D]/25 bg-transparent py-2.5 font-sans text-sm text-[#0B0B0D] focus:border-[#C5A477] focus:outline-none"
                >
                  {COVERAGE_TYPES.map((cov) => (
                    <option key={cov} value={cov} className="bg-[#FAF8F4]">
                      {cov}
                    </option>
                  ))}
                </select>
                {errors.coverageType && (
                  <p className="mt-1.5 font-sans text-xs text-red-700">{errors.coverageType}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enq-budget"
                  className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase"
                >
                  Budget Range (Optional)
                </label>
                <select
                  id="enq-budget"
                  value={form.budget}
                  onChange={(e) => updateField('budget', e.target.value)}
                  className="mt-2 w-full border-b border-[#0B0B0D]/25 bg-transparent py-2.5 font-sans text-sm text-[#0B0B0D] focus:border-[#C5A477] focus:outline-none"
                >
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b} value={b} className="bg-[#FAF8F4]">
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Additional preferences */}
            <div className="mt-6">
              <span className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase">
                Additional Preferences
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {ADDITIONAL_PREFERENCES.map((pref) => {
                  const checked = form.preferences.includes(pref);
                  return (
                    <label
                      key={pref}
                      className={`inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 font-sans text-xs transition-colors ${
                        checked
                          ? 'border-[#C5A477] bg-[#0B0B0D] text-[#F4F0E8]'
                          : 'border-[#0B0B0D]/15 bg-[#FAF8F4] text-[#0B0B0D]/80 hover:border-[#C5A477]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleArrayItem('preferences', pref)}
                        className="accent-[#C5A477]"
                      />
                      <span>{pref}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="enq-message"
                className="block font-sans text-[11px] tracking-[0.16em] text-[#0B0B0D]/80 uppercase"
              >
                Additional Information / Story Notes (Optional)
              </label>
              <textarea
                id="enq-message"
                rows={3}
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder="Tell us about your ceremony traditions, schedule, or vision..."
                className="mt-2 w-full resize-y border border-[#0B0B0D]/20 bg-[#FAF8F4] p-3.5 font-sans text-sm text-[#0B0B0D] placeholder:text-[#8C8982]/75 focus:border-[#C5A477] focus:outline-none"
              />
            </div>
          </div>

          {/* Backend Status Banner */}
          {submitStatus && (
            <div
              role="status"
              className={`mt-6 flex items-start gap-3 border p-4 font-sans text-sm ${
                submitStatus.type === 'success'
                  ? 'border-[#0B0B0D] bg-[#0B0B0D] text-[#F4F0E8]'
                  : 'border-red-700/40 bg-red-50 text-red-900'
              }`}
            >
              {submitStatus.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A477]" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
              )}
              <div>
                <p className="leading-relaxed">{submitStatus.message}</p>
                {submitStatus.type === 'success' && (
                  <p className="mt-1 text-xs text-[#C5A477]">
                    Enquiry confirmation sent to {form.email} (submission receipt only, not a
                    confirmed booking).
                  </p>
                )}
              </div>
            </div>
          )}

          {/* WhatsApp unconfigured fallback preview (never invents phone number) */}
          {whatsappFallback !== null && (
            <div className="mt-6 border border-[#C5A477]/60 bg-[#FAF8F4] p-4 font-sans text-xs text-[#0B0B0D]">
              <p className="font-medium text-[#0B0B0D]">
                WhatsApp direct launch requires <code className="bg-[#0B0B0D]/10 px-1">VITE_OWNER_WHATSAPP_NUMBER</code> in environment settings.
              </p>
              <p className="mt-1 text-[#8C8982]">
                Copy your pre-formatted enquiry below or message {STUDIO_INFO.instagramHandle} directly:
              </p>
              <pre className="mt-3 max-h-48 overflow-auto border border-[#0B0B0D]/15 bg-[#F4F0E8] p-3 text-xs whitespace-pre-wrap">
                {whatsappFallback}
              </pre>
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={copyWhatsAppText}
                  className="inline-flex items-center gap-1.5 border border-[#0B0B0D] bg-[#0B0B0D] px-4 py-2 text-xs tracking-[0.14em] text-[#F4F0E8] uppercase"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copiedWa ? 'Copied' : 'Copy Message'}</span>
                </button>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#C5A477] px-4 py-2 text-xs tracking-[0.14em] text-[#0B0B0D] uppercase"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Instagram DM</span>
                </a>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B0B0D]/12 pt-6">
            <p className="font-sans text-xs text-[#8C8982]">
              Submitting sends an enquiry confirmation email to you and notifies Nithesh.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-2.5 border border-[#0B0B0D]/30 bg-transparent px-6 py-3.5 font-sans text-xs font-medium tracking-[0.18em] text-[#0B0B0D] uppercase transition-colors hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#F4F0E8]"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A477]" />
                <span>Enquire via WhatsApp</span>
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2.5 border border-[#0B0B0D] bg-[#0B0B0D] px-8 py-3.5 font-sans text-xs font-medium tracking-[0.2em] text-[#F4F0E8] uppercase transition-colors hover:border-[#C5A477] hover:bg-[#C5A477] hover:text-[#0B0B0D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Enquiry</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
