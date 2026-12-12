import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Copy,
  ExternalLink,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/oxygenData';
import {
  EVENT_TYPES,
  buildWhatsAppEnquiryText,
  getTodayIstDateString,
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
  eventDate: '',
  location: '',
  message: '',
  website: '',
};

const FIELD_CLASSES =
  'w-full rounded-xl border bg-[#F1F0EA] px-4 py-3 font-sans text-sm text-[#111315] placeholder:text-[#777872]/80 transition-colors focus:border-[#111315] focus:outline-none';

const buildPayloadSignature = (p: EnquiryPayload) =>
  `${p.email}|${p.phone}|${p.eventType}|${p.eventDate}|${p.location}|${p.message}`;

interface EnquirySectionProps {
  mode?: 'section' | 'page';
  onNavigate?: (path: string) => void;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  mode = 'section',
  onNavigate,
}) => {
  const isPage = mode === 'page';
  const minDate = useMemo(() => getTodayIstDateString(), []);
  const [form, setForm] = useState<EnquiryPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [lastSubmittedSig, setLastSubmittedSig] = useState<string | null>(null);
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
    if (submitStatus) setSubmitStatus(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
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

    const sig = buildPayloadSignature(check.sanitized);
    if (lastSubmittedSig === sig) {
      setSubmitStatus({
        type: 'error',
        message:
          'This exact enquiry was already sent just now. Update any field if you wish to submit again.',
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
            'Unable to send your enquiry right now. Your entered details are preserved — please retry or use Enquire via WhatsApp.',
        });
        return;
      }

      setErrors({});
      setLastSubmittedSig(sig);
      setSubmitStatus({
        type: 'success',
        message:
          payload.message ||
          'Thank you. Your enquiry has been received and a confirmation email has been sent to your inbox.',
      });
    } catch {
      const offline = typeof navigator !== 'undefined' && !navigator.onLine;
      setSubmitStatus({
        type: 'error',
        message: offline
          ? 'You appear to be offline. Your entered details are saved here—reconnect and submit again, or copy details via WhatsApp once online.'
          : 'Network error while sending enquiry. Your details are preserved — please retry or use Enquire via WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    setWhatsappFallback(null);
    if (form.phone.trim()) {
      const check = validateEnquiry(form);
      if (check.errors.phone || check.errors.countryCode) {
        setErrors((prev) => ({
          ...prev,
          ...(check.errors.phone ? { phone: check.errors.phone } : {}),
          ...(check.errors.countryCode ? { countryCode: check.errors.countryCode } : {}),
        }));
        return;
      }
    }
    const text = buildWhatsAppEnquiryText(form);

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
      className={`border-t border-[#D7D5CC] bg-[#F7F6F2] text-[#111315] ${
        isPage ? 'min-h-screen pt-24 pb-20 sm:pt-28 sm:pb-24' : 'py-16 sm:py-22'
      }`}
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8 lg:px-10">
        {isPage && onNavigate && (
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="group mb-5 inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] text-[#777872] uppercase transition-colors hover:text-[#111315]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Home</span>
          </a>
        )}

        {/* Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#D7D5CC] pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-[11px] tracking-[0.24em] text-[#777872] uppercase">
              {isPage ? 'Booking & Availability · Coimbatore' : '04 · Enquiry'}
            </p>
            {isPage ? (
              <h1 className="mt-2 font-serif text-4xl leading-[1.08] font-normal text-[#111315] sm:text-5xl">
                Let's create something unforgettable.
              </h1>
            ) : (
              <h2 className="mt-2 font-serif text-4xl leading-[1.08] font-normal text-[#111315] sm:text-5xl">
                Let's create something unforgettable.
              </h2>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <a
              href={STUDIO_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-sans text-xs tracking-[0.08em] text-[#111315] underline decoration-[#D7D5CC] underline-offset-4 transition-colors hover:text-[#777872]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#858E7C]" strokeWidth={1.7} />
              <span>R.S. Puram, Coimbatore</span>
              <ExternalLink className="h-3 w-3 text-[#777872]" />
            </a>

            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-sans text-xs tracking-[0.08em] text-[#111315] underline decoration-[#D7D5CC] underline-offset-4 transition-colors hover:text-[#777872]"
            >
              <Instagram className="h-3.5 w-3.5" strokeWidth={1.7} />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </a>

            <a
              href={STUDIO_INFO.emailHref}
              className="inline-flex items-center gap-1.5 font-sans text-xs tracking-[0.05em] text-[#111315] underline decoration-[#D7D5CC] underline-offset-4 transition-colors hover:text-[#777872]"
            >
              <Mail className="h-3.5 w-3.5 text-[#858E7C]" strokeWidth={1.7} />
              <span>{STUDIO_INFO.email}</span>
            </a>

            <a
              href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-sans text-xs tracking-[0.06em] text-[#111315] underline decoration-[#D7D5CC] underline-offset-4 transition-colors hover:text-[#777872]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#858E7C]" strokeWidth={1.7} />
              <span>{STUDIO_INFO.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        {/* 7-Field Editorial Enquiry Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-9 rounded-2xl border border-[#D7D5CC] bg-[#FFFFFF]/70 p-6 shadow-[0_18px_48px_-24px_rgba(17,19,21,0.12)] sm:rounded-3xl sm:p-9"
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

          <div className="grid gap-5 sm:grid-cols-2">
            {/* 1. Full Name */}
            <div>
              <label
                htmlFor="enquiry-name"
                className="mb-1.5 block font-sans text-[11px] font-medium tracking-[0.16em] text-[#111315] uppercase"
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
                  errors.name ? 'border-[#9B2C2C]' : 'border-[#D7D5CC]'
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
                className="mb-1.5 block font-sans text-[11px] font-medium tracking-[0.16em] text-[#111315] uppercase"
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
                  errors.email ? 'border-[#9B2C2C]' : 'border-[#D7D5CC]'
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 font-sans text-xs text-[#9B2C2C]">{errors.email}</p>
              )}
            </div>

            {/* 3. Indian Mobile Number (+91) */}
            <div>
              <label
                htmlFor="enquiry-phone"
                className="mb-1.5 block font-sans text-[11px] font-medium tracking-[0.16em] text-[#111315] uppercase"
              >
                Phone Number (+91) *
              </label>
              <div className="flex gap-2">
                <div
                  aria-label="Country code +91 India"
                  className="flex shrink-0 items-center rounded-xl border border-[#D7D5CC] bg-[#E8E6DF] px-3.5 py-3 font-sans text-sm font-medium text-[#111315]"
                >
                  +91 (IN)
                </div>

                <input
                  id="enquiry-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  required
                  maxLength={18}
                  placeholder="98765 43210"
                  value={form.phone}
                  onChange={(e) => updateField('phone', sanitizePhoneDigits(e.target.value))}
                  className={`${FIELD_CLASSES} ${
                    errors.phone || errors.countryCode ? 'border-[#9B2C2C]' : 'border-[#D7D5CC]'
                  }`}
                />
              </div>
              {(errors.phone || errors.countryCode) && (
                <p className="mt-1.5 font-sans text-xs text-[#9B2C2C]">
                  {errors.phone || errors.countryCode}
                </p>
              )}
            </div>

            {/* 4. Event Type */}
            <div>
              <label
                htmlFor="enquiry-event-type"
                className="mb-1.5 block font-sans text-[11px] font-medium tracking-[0.16em] text-[#111315] uppercase"
              >
                Event Type *
              </label>
              <select
                id="enquiry-event-type"
                required
                value={form.eventType}
                onChange={(e) => updateField('eventType', e.target.value)}
                className={`${FIELD_CLASSES} ${
                  errors.eventType ? 'border-[#9B2C2C]' : 'border-[#D7D5CC]'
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

            {/* 5. Event Date */}
            <div>
              <label
                htmlFor="enquiry-event-date"
                className="mb-1.5 block font-sans text-[11px] font-medium tracking-[0.16em] text-[#111315] uppercase"
              >
                Event Date *
              </label>
              <input
                id="enquiry-event-date"
                type="date"
                required
                min={minDate}
                value={form.eventDate}
                onChange={(e) => updateField('eventDate', e.target.value)}
                className={`${FIELD_CLASSES} ${
                  errors.eventDate ? 'border-[#9B2C2C]' : 'border-[#D7D5CC]'
                }`}
              />
              {errors.eventDate && (
                <p className="mt-1.5 font-sans text-xs text-[#9B2C2C]">{errors.eventDate}</p>
              )}
            </div>

            {/* 6. Event Location */}
            <div>
              <label
                htmlFor="enquiry-location"
                className="mb-1.5 block font-sans text-[11px] font-medium tracking-[0.16em] text-[#111315] uppercase"
              >
                Event Location *
              </label>
              <input
                id="enquiry-location"
                type="text"
                required
                placeholder="City or venue in India (e.g. Coimbatore, Chennai)"
                value={form.location}
                onChange={(e) => updateField('location', e.target.value)}
                className={`${FIELD_CLASSES} ${
                  errors.location ? 'border-[#9B2C2C]' : 'border-[#D7D5CC]'
                }`}
              />
              {errors.location && (
                <p className="mt-1.5 font-sans text-xs text-[#9B2C2C]">{errors.location}</p>
              )}
            </div>

            {/* 7. Message */}
            <div className="sm:col-span-2">
              <label
                htmlFor="enquiry-message"
                className="mb-1.5 block font-sans text-[11px] font-medium tracking-[0.16em] text-[#111315] uppercase"
              >
                Message / Event Notes <span className="font-normal text-[#777872]">(Optional)</span>
              </label>
              <textarea
                id="enquiry-message"
                rows={3}
                maxLength={1200}
                placeholder="Share your ceremony schedule, multi-day coverage notes, or questions..."
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                className={`${FIELD_CLASSES} resize-y ${
                  errors.message ? 'border-[#9B2C2C]' : 'border-[#D7D5CC]'
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 font-sans text-xs text-[#9B2C2C]">{errors.message}</p>
              )}
            </div>
          </div>

          {submitStatus && (
            <div
              role="status"
              className={`mt-6 flex items-start gap-3 rounded-xl border p-4 font-sans text-sm ${
                submitStatus.type === 'success'
                  ? 'border-[#858E7C] bg-[#F1F0EA] text-[#111315]'
                  : 'border-[#9B2C2C]/40 bg-[#9B2C2C]/6 text-[#9B2C2C]'
              }`}
            >
              {submitStatus.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#858E7C]" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <p className="leading-relaxed">{submitStatus.message}</p>
            </div>
          )}

          {whatsappFallback && (
            <div className="mt-6 rounded-xl border border-[#D7D5CC] bg-[#F1F0EA] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-sans text-xs font-medium tracking-[0.14em] text-[#111315] uppercase">
                  Formatted WhatsApp Message Ready
                </p>
                <button
                  type="button"
                  onClick={copyWhatsAppText}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#111315]/25 px-3.5 py-1.5 font-sans text-[11px] tracking-[0.14em] text-[#111315] uppercase transition-colors hover:bg-[#111315] hover:text-[#F1F0EA]"
                >
                  <Copy className="h-3 w-3" />
                  <span>{copiedWa ? 'Copied' : 'Copy Message'}</span>
                </button>
              </div>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#111315]/80">
                {whatsappFallback}
              </pre>
            </div>
          )}

          <div className="mt-7 flex flex-col items-stretch justify-between gap-4 border-t border-[#D7D5CC] pt-6 sm:flex-row sm:items-center">
            <p className="font-sans text-xs font-light leading-relaxed text-[#777872]">
              Currently accepting event enquiries across India (+91). Submitting sends an email
              receipt; dates are confirmed only after Nithesh reviews your celebration schedule.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
              <button
                type="button"
                onClick={handleWhatsApp}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#111315]/25 bg-transparent px-6 py-3 font-sans text-xs font-medium tracking-[0.14em] text-[#111315] uppercase transition-colors hover:border-[#111315]"
              >
                <MessageCircle className="h-4 w-4 text-[#858E7C]" strokeWidth={1.7} />
                <span>Enquire via WhatsApp</span>
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#111315] px-7 py-3 font-sans text-xs font-medium tracking-[0.16em] text-[#F1F0EA] uppercase transition-colors hover:bg-[#858E7C] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Enquiry</span>
                    <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
