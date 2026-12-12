const STUDIO_EMAIL = 'Oxygenfilms93@gmail.com';
const STUDIO_WHATSAPP = '+91 97503 82024';
const STUDIO_ADDRESS = 'SKM Illam, 95/64, Ramangalam Rd, R.S. Puram, Coimbatore, Tamil Nadu 641002';

const EVENT_TYPES = new Set([
  'Wedding',
  'Christian Wedding',
  'Engagement',
  'Pre-Wedding',
  'Reception',
  'Baby Shower',
  'Family Portraits',
  'Brand / Editorial Portraits',
  'Fashion & Documentary',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_RE = /^[6-9]\d{9}$/;
const NAME_RE = /^[\p{L}][\p{L}\p{M}\s.'&-]{1,99}$/u;
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;
const DEDUP_WINDOW_MS = 5 * 60 * 1000;
const ipHits = new Map();
const recentSubmissions = new Map();

function getTodayIstDateString() {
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

function isValidEventDate(rawDate) {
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

function normalizeIndianMobile(raw) {
  let digits = String(raw || '').trim().replace(/[\s()-]/g, '');
  if (digits.startsWith('+91')) digits = digits.slice(3);
  else if (digits.startsWith('91') && digits.length === 12) digits = digits.slice(2);
  return digits.replace(/[^\d]/g, '');
}

function validatePayload(input) {
  const sanitized = {
    name: String(input?.name ?? '').trim(),
    countryCode: String(input?.countryCode ?? '+91').trim() || '+91',
    phone: normalizeIndianMobile(input?.phone),
    email: String(input?.email ?? '').trim().toLowerCase(),
    eventType: String(input?.eventType ?? '').trim(),
    eventDate: String(input?.eventDate ?? '').trim(),
    location: String(input?.location ?? '').trim(),
    message: String(input?.message ?? '').trim().slice(0, 1200),
    website: String(input?.website ?? '').trim(),
  };

  const errors = {};
  if (!sanitized.name) errors.name = 'Please enter your full name.';
  else if (!NAME_RE.test(sanitized.name)) {
    errors.name = 'Please enter a valid name using letters and standard punctuation.';
  }

  if (sanitized.countryCode !== '+91') {
    errors.countryCode = 'Enquiries are currently supported within India (+91) only.';
  }

  if (!sanitized.phone) {
    errors.phone = 'Please enter your 10-digit Indian mobile number.';
  } else if (!INDIAN_MOBILE_RE.test(sanitized.phone) || /^(\d)\1{9}$/.test(sanitized.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (with optional +91 prefix).';
  }

  if (!sanitized.email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(sanitized.email) || sanitized.email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!sanitized.eventType || !EVENT_TYPES.has(sanitized.eventType)) {
    errors.eventType = 'Please select an event type.';
  }

  if (!sanitized.eventDate) errors.eventDate = 'Please choose your event date.';
  else if (!isValidEventDate(sanitized.eventDate)) {
    errors.eventDate = 'Please select today or an upcoming event date.';
  }

  if (!sanitized.location || sanitized.location.length < 2 || /^\d+$/.test(sanitized.location)) {
    errors.location = 'Please enter a valid venue or city in India.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req) {
  const fwd = req.headers?.['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) return fwd.split(',')[0].trim();
  if (Array.isArray(fwd) && fwd.length > 0) return fwd[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
}

function isDuplicateSubmission(d) {
  const now = Date.now();
  for (const [k, expiresAt] of recentSubmissions.entries()) {
    if (now > expiresAt) recentSubmissions.delete(k);
  }
  const key = `${d.email}|${d.phone}|${d.eventType}|${d.eventDate}|${d.location}|${d.message}`;
  if (recentSubmissions.has(key)) return true;
  recentSubmissions.set(key, now + DEDUP_WINDOW_MS);
  return false;
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (!req[Symbol.asyncIterator]) return {};

  const decoder = new TextDecoder();
  let raw = '';
  for await (const chunk of req) {
    raw += typeof chunk === 'string' ? chunk : decoder.decode(chunk, { stream: true });
    if (raw.length > 32768) throw new Error('Payload too large');
  }
  raw += decoder.decode();
  const trimmed = raw.trim();
  if (!trimmed) return {};
  return JSON.parse(trimmed);
}

function buildRowsHtml(rows) {
  return rows
    .filter(([, v]) => Boolean(v))
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e5dfd2;color:#777872;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;width:36%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e5dfd2;color:#111315;font-size:14px;line-height:1.5;vertical-align:top;white-space:pre-line;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');
}

function buildCustomerHtml(data) {
  const rows = buildRowsHtml([
    ['Full Name', data.name],
    ['Phone Number', `${data.countryCode} ${data.phone}`],
    ['Email Address', data.email],
    ['Event Type', data.eventType],
    ['Event Date', data.eventDate],
    ['Event Location', data.location],
    ['Message', data.message || '—'],
  ]);

  return `<!doctype html>
<html>
  <body style="margin:0;padding:32px 16px;background:#F1F0EA;font-family:Georgia,serif;color:#111315;">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #D7D5CC;">
      <div style="background:#111315;padding:28px 32px;text-align:center;color:#F1F0EA;">
        <div style="font-size:24px;letter-spacing:0.28em;font-weight:400;">OXYGEN</div>
        <div style="margin-top:6px;font-family:Arial,sans-serif;font-size:10px;letter-spacing:0.26em;color:#D7D5CC;">WEDDINGS - FILMS - STORIES</div>
      </div>
      <div style="padding:32px;font-family:Arial,sans-serif;">
        <h1 style="margin:0 0 12px;font-family:Georgia,serif;font-size:26px;font-weight:400;color:#111315;">
          Thank you for contacting OXYGEN Films, ${escapeHtml(data.name)}.
        </h1>
        <p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:#333;">
          We have received your enquiry. Please note this email confirms receipt of your request only and does not confirm booking availability until Nithesh and the team respond.
        </p>
        <table style="width:100%;border-collapse:collapse;margin:24px 0;background:#F7F6F2;border:1px solid #D7D5CC;">
          ${rows}
        </table>
        <div style="margin-top:24px;padding-top:16px;border-top:1px solid #D7D5CC;font-size:12px;line-height:1.7;color:#777872;">
          <strong style="color:#111315;">OXYGEN Films</strong><br/>
          ${escapeHtml(STUDIO_ADDRESS)}<br/>
          Phone / WhatsApp: ${escapeHtml(STUDIO_WHATSAPP)} · Email: ${escapeHtml(STUDIO_EMAIL)}
        </div>
      </div>
    </div>
  </body>
</html>`;
}

function buildOwnerHtml(data, submittedAtIso) {
  const istTime = new Date(submittedAtIso).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const rows = buildRowsHtml([
    ['Visitor Name', data.name],
    ['Email Address', data.email],
    ['Phone Number', `${data.countryCode} ${data.phone}`],
    ['Event Type', data.eventType],
    ['Event Date', data.eventDate],
    ['Event Location', data.location],
    ['Message', data.message || '—'],
    ['Submitted At', `${istTime} IST (${submittedAtIso})`],
  ]);

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px 12px;background:#111315;font-family:Arial,sans-serif;color:#111315;">
    <div style="max-width:600px;margin:0 auto;background:#F7F6F2;border:1px solid #858E7C;">
      <div style="background:#111315;padding:22px 28px;border-bottom:2px solid #858E7C;color:#F1F0EA;">
        <div style="font-size:11px;letter-spacing:0.22em;color:#858E7C;text-transform:uppercase;">New Wedding &amp; Film Enquiry</div>
        <div style="margin-top:6px;font-family:Georgia,serif;font-size:24px;">${escapeHtml(data.name)} — ${escapeHtml(data.eventType)}</div>
      </div>
      <div style="padding:24px 28px;">
        <table style="width:100%;border-collapse:collapse;background:#FFFFFF;border:1px solid #D7D5CC;">
          ${rows}
        </table>
      </div>
    </div>
  </body>
</html>`;
}

async function sendTransactionalEmail(params) {
  if (params.provider === 'brevo') {
    const emailOnlyMatch = params.from.match(/<([^>]+)>/);
    const senderEmail = emailOnlyMatch ? emailOnlyMatch[1].trim() : params.from.trim();
    const senderName = emailOnlyMatch
      ? params.from.replace(/<[^>]+>/, '').trim() || 'OXYGEN Films'
      : 'OXYGEN Films';

    const resp = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': params.apiKey,
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: params.to }],
        ...(params.replyTo ? { replyTo: { email: params.replyTo } } : {}),
        subject: params.subject,
        htmlContent: params.html,
        textContent: params.text,
      }),
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      return { ok: false, error: `Brevo ${resp.status}: ${errText.slice(0, 220)}` };
    }
    return { ok: true };
  }

  const resp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${params.apiKey}`,
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      ...(params.replyTo ? { reply_to: params.replyTo } : {}),
      subject: params.subject,
      html: params.html,
      text: params.text,
    }),
  });
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    return { ok: false, error: `Resend ${resp.status}: ${errText.slice(0, 220)}` };
  }
  return { ok: true };
}

export async function handleEnquiryRequest(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    sendJson(res, 429, {
      ok: false,
      error: 'Too many enquiries sent from this device. Please wait a few minutes and try again.',
    });
    return;
  }

  let body;
  try {
    body = await readBody(req);
  } catch {
    sendJson(res, 400, { ok: false, error: 'Invalid JSON request payload.' });
    return;
  }

  const validation = validatePayload(body);
  if (validation.sanitized.website) {
    sendJson(res, 400, { ok: false, error: 'Unable to process enquiry submission.' });
    return;
  }

  if (!validation.valid) {
    sendJson(res, 400, {
      ok: false,
      error: 'Please review the highlighted fields and try again.',
      fieldErrors: validation.errors,
    });
    return;
  }

  const d = validation.sanitized;

  const env = typeof process !== 'undefined' && process.env ? process.env : {};
  const apiKey = env.EMAIL_API_KEY || env.RESEND_API_KEY || env.BREVO_API_KEY || '';
  const ownerEmail = env.OWNER_EMAIL || STUDIO_EMAIL;
  const fromEmail = env.FROM_EMAIL || '';
  const missing = [];
  if (!apiKey) missing.push('EMAIL_API_KEY');
  if (!fromEmail) missing.push('FROM_EMAIL');

  if (missing.length > 0) {
    sendJson(res, 503, {
      ok: false,
      error: `Email delivery is awaiting server credentials (${missing.join(', ')}). Your details above are still preserved — please use Enquire via WhatsApp or write to ${STUDIO_EMAIL}.`,
      missingEnv: missing,
    });
    return;
  }

  if (isDuplicateSubmission(d)) {
    sendJson(res, 409, {
      ok: false,
      error: 'We have already received this exact enquiry a moment ago. Please allow our team time to respond.',
    });
    return;
  }

  const providerEnv = (env.EMAIL_PROVIDER || '').toLowerCase();
  const provider =
    providerEnv === 'brevo' || (!providerEnv && apiKey.startsWith('xkeysib-'))
      ? 'brevo'
      : 'resend';

  const submittedAtIso = new Date().toISOString();
  const summaryPlain = [
    `Full Name: ${d.name}`,
    `Phone Number: ${d.countryCode} ${d.phone}`,
    `Email Address: ${d.email}`,
    `Event Type: ${d.eventType}`,
    `Event Date: ${d.eventDate}`,
    `Event Location: ${d.location}`,
    ...(d.message ? [`Message: ${d.message}`] : []),
  ].join('\n');

  try {
    const [customerResult, ownerResult] = await Promise.all([
      sendTransactionalEmail({
        provider,
        apiKey,
        from: fromEmail,
        to: d.email,
        replyTo: ownerEmail,
        subject: `We received your enquiry — OXYGEN Films (${d.eventType})`,
        html: buildCustomerHtml(d),
        text: `Thank you for contacting OXYGEN Films.\n\nWe have received your enquiry (this confirms receipt only, not a confirmed booking). Our team will review your schedule and respond shortly.\n\n${summaryPlain}\n\nOXYGEN Films · ${STUDIO_ADDRESS}\nPhone / WhatsApp: ${STUDIO_WHATSAPP} · Email: ${STUDIO_EMAIL}`,
      }),
      sendTransactionalEmail({
        provider,
        apiKey,
        from: fromEmail,
        to: ownerEmail,
        replyTo: d.email,
        subject: `New Enquiry: ${d.name} · ${d.eventType} (${d.eventDate} · ${d.location})`,
        html: buildOwnerHtml(d, submittedAtIso),
        text: `New OXYGEN Films Enquiry\n\n${summaryPlain}\n\nSubmitted: ${submittedAtIso}`,
      }),
    ]);

    if (!customerResult.ok || !ownerResult.ok) {
      sendJson(res, 502, {
        ok: false,
        error:
          'We could not complete email delivery right now. Your details are preserved — please retry or use Enquire via WhatsApp.',
        details: {
          customerSent: customerResult.ok,
          ownerSent: ownerResult.ok,
        },
      });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      customerEmailSent: true,
      ownerEmailSent: true,
      submittedAt: submittedAtIso,
      message: 'Thank you. Your enquiry was received and a confirmation email has been sent to your inbox.',
    });
  } catch {
    sendJson(res, 502, {
      ok: false,
      error: 'Email service is temporarily unreachable. Please use Enquire via WhatsApp or try again shortly.',
    });
  }
}
