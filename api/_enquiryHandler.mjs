const STUDIO_EMAIL = 'Oxygenfilms93@gmail.com';
const STUDIO_WHATSAPP = '+91 97503 82024';
const STUDIO_ADDRESS = 'SKM Illam, 95/64, Ramangalam Rd, R.S. Puram, Coimbatore, Tamil Nadu 641002';
const EMAIL_LOGO_URL = 'https://oxygen-films.vercel.app/brand/oxygen-logo-white.png';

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

const RATE_WINDOW_SEC = 10 * 60;
const RATE_MAX_REQUESTS = 6;
const DEDUP_WINDOW_MS = 5 * 60 * 1000;
const ipHits = new Map();
const recentSubmissions = new Map();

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
    location: String(input?.location ?? '').trim(),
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

async function checkRateLimit(ip, env) {
  const redisUrl = env.UPSTASH_REDIS_REST_URL;
  const redisToken = env.UPSTASH_REDIS_REST_TOKEN;
  if (redisUrl && redisToken) {
    try {
      const key = `oxygen:ratelimit:enquiry:${ip}`;
      const pipe = await fetch(`${redisUrl.replace(/\/$/, '')}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redisToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          ['INCR', key],
          ['EXPIRE', key, RATE_WINDOW_SEC, 'NX'],
        ]),
      });
      if (pipe.ok) {
        const result = await pipe.json();
        const count = Number(result?.[0]?.result ?? 0);
        if (Number.isFinite(count) && count > RATE_MAX_REQUESTS) {
          return true;
        }
        return false;
      }
    } catch {
      // Fall back safely to in-memory window if Redis REST is momentarily unreachable
    }
  }

  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_SEC * 1000 });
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
  const key = `${d.email}|${d.phone}|${d.eventType}|${d.location}`;
  if (recentSubmissions.has(key)) return true;
  recentSubmissions.set(key, now + DEDUP_WINDOW_MS);
  return false;
}

function generateEnquiryReference() {
  const now = new Date();
  const yy = String(now.getUTCFullYear()).slice(-2);
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(now.getUTCDate()).padStart(2, '0');
  const bytes = new Uint8Array(2);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    bytes[0] = Math.floor(Math.random() * 256);
    bytes[1] = Math.floor(Math.random() * 256);
  }
  const suffix = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  return `OXY-${yy}${mm}${dd}-${suffix}`;
}

function extractAddress(fromRaw) {
  const raw = String(fromRaw || '').trim();
  const match = raw.match(/<([^>]+)>/);
  return (match ? match[1] : raw).trim();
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
          <td style="padding:11px 14px;border-bottom:1px solid #D8CEBC;color:#435A50;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;width:36%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:11px 14px;border-bottom:1px solid #D8CEBC;color:#18251F;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;vertical-align:top;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');
}

function buildOwnerHtml(data, reference, submittedAtIso) {
  const istTime = new Date(submittedAtIso).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const rows = buildRowsHtml([
    ['Enquiry Reference', reference],
    ['Customer Name', data.name],
    ['Mobile Number', `${data.countryCode} ${data.phone}`],
    ['Email Address', data.email],
    ['Event Type', data.eventType],
    ['Event Location', data.location],
    ['Submitted At', `${istTime} IST (${submittedAtIso})`],
  ]);

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px 12px;background:#12382E;font-family:Arial,Helvetica,sans-serif;color:#18251F;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background:#F3EBDD;border:1px solid #C6A66B;">
      <tr>
        <td style="background:#075B43;padding:28px 32px;text-align:center;border-bottom:2px solid #C6A66B;">
          <img src="${EMAIL_LOGO_URL}" alt="OXYGEN — Weddings · Films · Stories" width="184" style="display:inline-block;max-width:184px;height:auto;border:0;" />
          <div style="margin-top:16px;font-size:11px;letter-spacing:0.2em;color:#C6A66B;text-transform:uppercase;">New Website Enquiry · ${escapeHtml(reference)}</div>
          <div style="margin-top:6px;font-family:Georgia,'Times New Roman',serif;font-size:24px;color:#F3EBDD;font-weight:400;">${escapeHtml(data.name)} — ${escapeHtml(data.eventType)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 28px 24px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background:#FFFFFF;border:1px solid #D8CEBC;">
            ${rows}
          </table>
          <p style="margin:20px 0 0;font-size:12px;line-height:1.6;color:#435A50;">
            Reply directly to this email to respond to ${escapeHtml(data.name)} (${escapeHtml(data.email)}).
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildCustomerHtml(data, reference) {
  const rows = buildRowsHtml([
    ['Enquiry Reference', reference],
    ['Full Name', data.name],
    ['Mobile Number', `${data.countryCode} ${data.phone}`],
    ['Email Address', data.email],
    ['Event Type', data.eventType],
    ['Event Location', data.location],
  ]);

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:28px 12px;background:#F3EBDD;font-family:Arial,Helvetica,sans-serif;color:#18251F;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #D8CEBC;">
      <tr>
        <td style="background:#075B43;padding:30px 32px;text-align:center;border-bottom:2px solid #C6A66B;">
          <img src="${EMAIL_LOGO_URL}" alt="OXYGEN — Weddings · Films · Stories" width="192" style="display:inline-block;max-width:192px;height:auto;border:0;" />
        </td>
      </tr>
      <tr>
        <td style="padding:32px 28px;">
          <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.2em;color:#075B43;text-transform:uppercase;">Enquiry Reference · ${escapeHtml(reference)}</p>
          <h1 style="margin:0 0 14px;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.2;font-weight:400;color:#18251F;">
            Thank you for reaching out, ${escapeHtml(data.name)}.
          </h1>
          <p style="margin:0 0 20px;font-size:14px;line-height:1.7;color:#18251F;">
            We have received your wedding photography &amp; film enquiry. Nithesh and our studio team will review your details and get in touch with you shortly. Please note this email confirms receipt of your enquiry only and does not yet confirm a wedding booking.
          </p>
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background:#F9F5EC;border:1px solid #D8CEBC;margin:20px 0;">
            ${rows}
          </table>
          <div style="margin-top:24px;padding-top:18px;border-top:1px solid #D8CEBC;font-size:12px;line-height:1.8;color:#435A50;">
            <strong style="color:#075B43;letter-spacing:0.08em;text-transform:uppercase;">Oxygen Films</strong><br/>
            ${escapeHtml(STUDIO_ADDRESS)}<br/>
            Email: <a href="mailto:${STUDIO_EMAIL}" style="color:#18251F;text-decoration:underline;">${STUDIO_EMAIL}</a> · WhatsApp / Phone: ${escapeHtml(STUDIO_WHATSAPP)}
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function sendResendEmail({ apiKey, from, to, replyTo, subject, html, text }) {
  const resp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from,
      to: [to],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      html,
      text,
    }),
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    return { ok: false, status: resp.status, error: errText.slice(0, 240) };
  }
  const json = await resp.json().catch(() => ({}));
  return { ok: true, id: json?.id || null };
}

export async function handleEnquiryRequest(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const env = typeof process !== 'undefined' && process.env ? process.env : {};
  const ip = getClientIp(req);
  if (await checkRateLimit(ip, env)) {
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

  const apiKey = env.RESEND_API_KEY || env.EMAIL_API_KEY || '';
  const ownerEmail = env.OXYGEN_OWNER_EMAIL || env.OWNER_EMAIL || STUDIO_EMAIL;
  const fromEmailRaw = env.OXYGEN_FROM_EMAIL || env.FROM_EMAIL || '';
  const replyToOwner = env.OXYGEN_REPLY_TO || ownerEmail;

  const missing = [];
  if (!apiKey) missing.push('RESEND_API_KEY');
  if (!fromEmailRaw) missing.push('OXYGEN_FROM_EMAIL');

  if (missing.length > 0) {
    console.warn('[enquiry] Missing email configuration:', missing.join(', '));
    sendJson(res, 503, {
      ok: false,
      error: `Email delivery is awaiting server credentials (${missing.join(', ')}). Your details remain saved — please use Enquire via WhatsApp or email ${STUDIO_EMAIL}.`,
      missingEnv: missing,
    });
    return;
  }

  const d = validation.sanitized;
  if (isDuplicateSubmission(d)) {
    sendJson(res, 409, {
      ok: false,
      error: 'This enquiry was just submitted moments ago. Our studio team will respond shortly.',
    });
    return;
  }

  const senderEmail = extractAddress(fromEmailRaw);
  const reference = generateEnquiryReference();
  const submittedAtIso = new Date().toISOString();

  const summaryPlain = [
    `Enquiry Reference: ${reference}`,
    `Full Name: ${d.name}`,
    `Mobile Number: ${d.countryCode} ${d.phone}`,
    `Email Address: ${d.email}`,
    `Event Type: ${d.eventType}`,
    `Event Location: ${d.location}`,
  ].join('\n');

  try {
    // 1. Send Owner Notification FIRST
    const ownerResult = await sendResendEmail({
      apiKey,
      from: `Oxygen Films Website <${senderEmail}>`,
      to: ownerEmail,
      replyTo: d.email,
      subject: `New Website Enquiry — ${d.name}`,
      html: buildOwnerHtml(d, reference, submittedAtIso),
      text: `New Website Enquiry (${reference})\n\n${summaryPlain}\nSubmitted: ${submittedAtIso}`,
    });

    console.info(
      '[enquiry:owner]',
      JSON.stringify({ reference, ok: ownerResult.ok, id: ownerResult.id ?? null, status: ownerResult.status ?? 200 })
    );

    if (!ownerResult.ok) {
      sendJson(res, 502, {
        ok: false,
        ownerEmailSent: false,
        customerEmailSent: false,
        reference,
        error:
          'We could not complete sending your enquiry right now. Your details remain saved — please retry or use Enquire via WhatsApp.',
      });
      return;
    }

    // 2. Notify Customer ONLY after Owner notification is accepted by Resend
    const customerResult = await sendResendEmail({
      apiKey,
      from: `Oxygen Films <${senderEmail}>`,
      to: d.email,
      replyTo: replyToOwner,
      subject: "We've received your enquiry — Oxygen Films",
      html: buildCustomerHtml(d, reference),
      text: `Thank you for contacting Oxygen Films.\n\nWe have received your enquiry (this receipt does not yet confirm a wedding booking). Nithesh and our studio team will review your details and contact you soon.\n\n${summaryPlain}\n\nOxygen Films · ${STUDIO_ADDRESS}\nEmail: ${STUDIO_EMAIL} · WhatsApp: ${STUDIO_WHATSAPP}`,
    });

    console.info(
      '[enquiry:customer]',
      JSON.stringify({
        reference,
        ok: customerResult.ok,
        id: customerResult.id ?? null,
        status: customerResult.status ?? 200,
      })
    );

    if (!customerResult.ok) {
      sendJson(res, 200, {
        ok: true,
        ownerEmailSent: true,
        customerEmailSent: false,
        reference,
        submittedAt: submittedAtIso,
        warning: `Your enquiry (${reference}) was delivered to Nithesh at Oxygen Films, though we could not send the confirmation copy to your email address right now.`,
      });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      ownerEmailSent: true,
      customerEmailSent: true,
      reference,
      submittedAt: submittedAtIso,
      message: "Thank you. We've received your enquiry and sent a confirmation email to your inbox.",
    });
  } catch (err) {
    console.error('[enquiry:error]', JSON.stringify({ reference, error: String(err?.message || err) }));
    sendJson(res, 502, {
      ok: false,
      ownerEmailSent: false,
      customerEmailSent: false,
      error: 'Email service is temporarily unreachable. Please use Enquire via WhatsApp or try again shortly.',
    });
  }
}
