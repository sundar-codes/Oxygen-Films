export interface EnquiryPayload {
  name: string;
  countryCode: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  location: string;
  message: string;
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
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function getTodayIstDateString(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function isValidFutureOrTodayDate(rawDate: string): boolean {
  const m = ISO_DATE_RE.exec(rawDate);
  if (!m) return false;
  const year = Number.parseInt(m[1], 10);
  const month = Number.parseInt(m[2], 10);
  const day = Number.parseInt(m[3], 10);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return false;
  }
  const today = getTodayIstDateString();
  const maxYear = Number.parseInt(today.slice(0, 4), 10) + 5;
  return rawDate >= today && year <= maxYear;
}

export function sanitizePhoneDigits(raw: string): string {
  const cleaned = raw.trim().replace(/[\s()-]/g, '');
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
    eventDate: String(input.eventDate ?? '').trim(),
    location: String(input.location ?? '').trim(),
    message: String(input.message ?? '').trim().slice(0, 1200),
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

  if (!sanitized.eventDate) {
    errors.eventDate = 'Please choose your event date.';
  } else if (!isValidFutureOrTodayDate(sanitized.eventDate)) {
    errors.eventDate = 'Please select today or an upcoming event date.';
  }

  if (!sanitized.location || sanitized.location.length < 2) {
    errors.location = 'Please enter your event location within India.';
  } else if (/^\d+$/.test(sanitized.location)) {
    errors.location = 'Please enter a valid venue or city in India.';
  }

  if (sanitized.message.length > 1200) {
    errors.message = 'Please keep your message within 1,200 characters.';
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
  const lines = [
    'Hello Nithesh / OXYGEN Films,',
    '',
    'I would like to enquire about wedding photography & films (India):',
    `Full Name: ${data.name || '—'}`,
    `Mobile Number: ${fullPhone}`,
    `Email Address: ${data.email || '—'}`,
    `Event Type: ${data.eventType || '—'}`,
    `Event Date: ${data.eventDate || '—'}`,
    `Event Location: ${data.location || '—'}`,
  ];
  if (data.message?.trim()) {
    lines.push(`Message: ${data.message.trim()}`);
  }
  return lines.join('\n');
}
