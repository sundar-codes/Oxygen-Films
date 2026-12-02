export interface EnquiryPayload {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  eventType: string;
  eventDate: string;
  venue: string;
  city: string;
  services: string[];
  coverageType: string;
  preferences: string[];
  budget: string;
  message: string;
  website?: string; // honeypot
}

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryPayload, string>>;

export const VERIFIED_SERVICES = [
  'Candid & Documentary Photography',
  'Cinematic Wedding Films',
  'Traditional & Ritual Coverage',
  'Pre-Wedding & Couple Sessions',
  'Reception & Event Coverage',
  'Brand, Editorial & Family Portraits',
] as const;

export const EVENT_TYPES = [
  'Wedding',
  'Christian Wedding',
  'Engagement',
  'Pre-Wedding',
  'Reception',
  'Baby Shower',
  'Family Portraits',
  'Brand / Editorial Portraits',
] as const;

export const COVERAGE_TYPES = [
  'Photography & Cinema',
  'Photography Only',
  'Cinematography / Film Only',
] as const;

export const ADDITIONAL_PREFERENCES = [
  'Multi-Day Celebration',
  'Destination / Outstation Travel',
  'Fine-Art Printed Album',
] as const;

export const BUDGET_OPTIONS = [
  'Prefer to discuss',
  'Under ₹1,50,000',
  '₹1,50,000 – ₹3,00,000',
  '₹3,00,000 – ₹5,00,000',
  '₹5,00,000+',
] as const;

export const COUNTRY_CODES = [
  { code: '+91', label: '+91 (India)' },
  { code: '+971', label: '+971 (UAE)' },
  { code: '+65', label: '+65 (Singapore)' },
  { code: '+60', label: '+60 (Malaysia)' },
  { code: '+44', label: '+44 (UK)' },
  { code: '+1', label: '+1 (US / Canada)' },
  { code: '+61', label: '+61 (Australia)' },
  { code: '+94', label: '+94 (Sri Lanka)' },
  { code: '+49', label: '+49 (Germany)' },
  { code: '+33', label: '+33 (France)' },
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const COUNTRY_CODE_RE = /^\+\d{1,4}$/;
const NAME_RE = /^[\p{L}][\p{L}\p{M}\s.'&-]{1,99}$/u;

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/[\s()-]/g, '').trim();
}

export function validateEnquiry(input: EnquiryPayload): {
  valid: boolean;
  errors: EnquiryFieldErrors;
  sanitized: EnquiryPayload;
} {
  const sanitized: EnquiryPayload = {
    name: String(input.name ?? '').trim(),
    email: String(input.email ?? '').trim().toLowerCase(),
    countryCode: String(input.countryCode ?? '+91').trim(),
    phone: sanitizePhoneDigits(String(input.phone ?? '')),
    eventType: String(input.eventType ?? '').trim(),
    eventDate: String(input.eventDate ?? '').trim(),
    venue: String(input.venue ?? '').trim(),
    city: String(input.city ?? '').trim(),
    services: Array.isArray(input.services)
      ? input.services.map((s) => String(s).trim()).filter(Boolean)
      : [],
    coverageType: String(input.coverageType ?? '').trim(),
    preferences: Array.isArray(input.preferences)
      ? input.preferences.map((s) => String(s).trim()).filter(Boolean)
      : [],
    budget: String(input.budget ?? '').trim(),
    message: String(input.message ?? '').trim().slice(0, 2000),
    website: String(input.website ?? '').trim(),
  };

  const errors: EnquiryFieldErrors = {};

  if (!sanitized.name) {
    errors.name = 'Please enter your full name.';
  } else if (!NAME_RE.test(sanitized.name)) {
    errors.name = 'Please enter a valid name using letters and standard punctuation.';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(sanitized.email) || sanitized.email.length > 160) {
    errors.email = 'Please enter a valid email address (e.g. name@domain.com).';
  }

  if (!COUNTRY_CODE_RE.test(sanitized.countryCode)) {
    errors.countryCode = 'Select a valid country code.';
  }

  if (!sanitized.phone) {
    errors.phone = 'Please enter your mobile number.';
  } else if (!/^\d{7,15}$/.test(sanitized.phone) || /^(\d)\1{6,}$/.test(sanitized.phone)) {
    errors.phone = 'Enter a valid 7–15 digit mobile number without spaces or symbols.';
  }

  if (!sanitized.eventType) {
    errors.eventType = 'Please select an event type.';
  }

  if (!sanitized.eventDate) {
    errors.eventDate = 'Please choose your event date.';
  } else {
    const parsed = new Date(`${sanitized.eventDate}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime()) || !/^\d{4}-\d{2}-\d{2}$/.test(sanitized.eventDate)) {
      errors.eventDate = 'Please select a valid date.';
    } else {
      const year = parsed.getUTCFullYear();
      if (year < 2024 || year > 2035) {
        errors.eventDate = 'Event year must be between 2024 and 2035.';
      }
    }
  }

  if (!sanitized.venue || sanitized.venue.length < 2) {
    errors.venue = 'Please enter your event location or venue.';
  }

  if (!sanitized.city || sanitized.city.length < 2) {
    errors.city = 'Please enter your city.';
  }

  if (sanitized.services.length === 0) {
    errors.services = 'Select at least one service required.';
  }

  if (!sanitized.coverageType) {
    errors.coverageType = 'Please choose your preferred coverage type.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function buildWhatsAppEnquiryText(data: EnquiryPayload): string {
  const fullPhone = data.phone ? `${data.countryCode} ${data.phone}` : 'Not provided';
  const lines = [
    'Hello Nithesh / OXYGEN Films,',
    '',
    'I would like to enquire about photography & filmmaking:',
    `Name: ${data.name || '—'}`,
    `Email: ${data.email || '—'}`,
    `Mobile: ${fullPhone}`,
    `Event Type: ${data.eventType || '—'}`,
    `Event Date: ${data.eventDate || '—'}`,
    `Location / Venue: ${data.venue || '—'}`,
    `City: ${data.city || '—'}`,
    `Services: ${data.services.length ? data.services.join(', ') : '—'}`,
    `Coverage: ${data.coverageType || '—'}`,
    data.preferences.length ? `Preferences: ${data.preferences.join(', ')}` : '',
    data.budget && data.budget !== 'Prefer to discuss' ? `Budget Range: ${data.budget}` : '',
    data.message ? `Notes: ${data.message}` : '',
  ].filter(Boolean);

  return lines.join('\n');
}
