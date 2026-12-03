export interface EnquiryPayload {
  name: string;
  countryCode: string;
  phone: string;
  email: string;
  eventType: string;
  location: string;
  website?: string; // honeypot
}

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryPayload, string>>;

export const EVENT_TYPES = [
  'Wedding',
  'Christian Wedding',
  'Engagement',
  'Pre-Wedding',
  'Reception',
  'Baby Shower',
  'Family Portraits',
  'Brand / Editorial Portraits',
  'Fashion & Documentary',
] as const;

export const COUNTRY_CODES = [
  { code: '+91', label: '+91 (IN)' },
  { code: '+971', label: '+971 (UAE)' },
  { code: '+65', label: '+65 (SG)' },
  { code: '+60', label: '+60 (MY)' },
  { code: '+44', label: '+44 (UK)' },
  { code: '+1', label: '+1 (US/CA)' },
  { code: '+61', label: '+61 (AU)' },
  { code: '+94', label: '+94 (LK)' },
  { code: '+49', label: '+49 (DE)' },
  { code: '+33', label: '+33 (FR)' },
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
    countryCode: String(input.countryCode ?? '+91').trim(),
    phone: sanitizePhoneDigits(String(input.phone ?? '')),
    email: String(input.email ?? '').trim().toLowerCase(),
    eventType: String(input.eventType ?? '').trim(),
    location: String(input.location ?? '').trim(),
    website: String(input.website ?? '').trim(),
  };

  const errors: EnquiryFieldErrors = {};

  if (!sanitized.name) {
    errors.name = 'Please enter your full name.';
  } else if (!NAME_RE.test(sanitized.name)) {
    errors.name = 'Please enter a valid name using letters and standard punctuation.';
  }

  if (!COUNTRY_CODE_RE.test(sanitized.countryCode)) {
    errors.countryCode = 'Select a valid country code.';
  }

  if (!sanitized.phone) {
    errors.phone = 'Please enter your mobile number.';
  } else if (!/^\d{7,15}$/.test(sanitized.phone) || /^(\d)\1{6,}$/.test(sanitized.phone)) {
    errors.phone = 'Enter a valid 7–15 digit mobile number.';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(sanitized.email) || sanitized.email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!sanitized.eventType || !(EVENT_TYPES as readonly string[]).includes(sanitized.eventType)) {
    errors.eventType = 'Please select an event type.';
  }

  if (!sanitized.location || sanitized.location.length < 2) {
    errors.location = 'Please enter your event location.';
  } else if (/^\d+$/.test(sanitized.location)) {
    errors.location = 'Please enter a valid venue or city name.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function buildWhatsAppEnquiryText(data: EnquiryPayload): string {
  const fullPhone = data.phone ? `${data.countryCode} ${data.phone}` : 'Not provided';
  return [
    'Hello Nithesh / OXYGEN Films,',
    '',
    'I would like to enquire about wedding photography & films:',
    `Full Name: ${data.name || '—'}`,
    `Mobile Number: ${fullPhone}`,
    `Email Address: ${data.email || '—'}`,
    `Event Type: ${data.eventType || '—'}`,
    `Event Location: ${data.location || '—'}`,
  ].join('\n');
}
