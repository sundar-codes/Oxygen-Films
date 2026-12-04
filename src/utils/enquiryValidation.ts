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

export const COUNTRY_CODES = [{ code: '+91', label: '+91 (IN)' }] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_RE = /^[6-9]\d{9}$/;
const NAME_RE = /^[\p{L}][\p{L}\p{M}\s.'&-]{1,99}$/u;

export function sanitizePhoneDigits(raw: string): string {
  const cleaned = raw.trim().replace(/[\s()-]/g, '');
  // Preserve leading '+' only if user types '+91...' so we can strip +91 cleanly
  return cleaned.replace(/(?!^\+)[^\d]/g, '');
}

export function normalizeIndianMobile(raw: string): string {
  let digits = raw.trim().replace(/[\s()-]/g, '');
  if (digits.startsWith('+91')) {
    digits = digits.slice(3);
  } else if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  }
  return digits.replace(/[^\d]/g, '');
}

export function validateEnquiry(input: EnquiryPayload): {
  valid: boolean;
  errors: EnquiryFieldErrors;
  sanitized: EnquiryPayload;
} {
  const normalizedPhone = normalizeIndianMobile(String(input.phone ?? ''));
  const sanitized: EnquiryPayload = {
    name: String(input.name ?? '').trim(),
    countryCode: String(input.countryCode ?? '+91').trim() || '+91',
    phone: normalizedPhone,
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

  if (sanitized.countryCode !== '+91') {
    errors.countryCode = 'Enquiries are currently supported within India (+91) only.';
  }

  if (!sanitized.phone) {
    errors.phone = 'Please enter your 10-digit Indian mobile number.';
  } else if (
    !INDIAN_MOBILE_RE.test(sanitized.phone) ||
    /^(\d)\1{9}$/.test(sanitized.phone)
  ) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (with optional +91 prefix).';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(sanitized.email) || sanitized.email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  if (
    !sanitized.eventType ||
    !(EVENT_TYPES as readonly string[]).includes(sanitized.eventType)
  ) {
    errors.eventType = 'Please select an event type.';
  }

  if (!sanitized.location || sanitized.location.length < 2) {
    errors.location = 'Please enter your event location within India.';
  } else if (/^\d+$/.test(sanitized.location)) {
    errors.location = 'Please enter a valid venue or city in India.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function buildWhatsAppEnquiryText(data: EnquiryPayload): string {
  const digits = normalizeIndianMobile(data.phone || '');
  const fullPhone = digits ? `+91 ${digits}` : 'Not provided';
  return [
    'Hello Nithesh / OXYGEN Films,',
    '',
    'I would like to enquire about wedding photography & films (India):',
    `Full Name: ${data.name || '—'}`,
    `Mobile Number: ${fullPhone}`,
    `Email Address: ${data.email || '—'}`,
    `Event Type: ${data.eventType || '—'}`,
    `Event Location: ${data.location || '—'}`,
  ].join('\n');
}
