import { validateEnquiry, type EnquiryPayload } from '../src/utils/enquiryValidation';

interface NodeLikeReq {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  [Symbol.asyncIterator]?: () => AsyncIterator<Uint8Array | string>;
}

interface NodeLikeRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (data?: string) => void;
  status?: (code: number) => NodeLikeRes;
  json?: (payload: unknown) => void;
}

declare const process: { env: Record<string, string | undefined> };

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function sendJson(res: NodeLikeRes, statusCode: number, payload: unknown): void {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: NodeLikeReq): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) return fwd.split(',')[0].trim();
  if (Array.isArray(fwd) && fwd.length > 0) return fwd[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
}

async function readBody(req: NodeLikeReq): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (!req[Symbol.asyncIterator]) return {};

  const decoder = new TextDecoder();
  let raw = '';
  for await (const chunk of req as AsyncIterable<Uint8Array | string>) {
    raw += typeof chunk === 'string' ? chunk : decoder.decode(chunk, { stream: true });
  }
  raw += decoder.decode();
  const trimmed = raw.trim();
  if (!trimmed) return {};
  return JSON.parse(trimmed) as Record<string, unknown>;
}

function buildRowsHtml(rows: Array<[string, string]>): string {
  return rows
    .filter(([, v]) => Boolean(v))
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e5dfd2;color:#8C8982;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;width:36%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e5dfd2;color:#0B0B0D;font-size:14px;line-height:1.5;vertical-align:top;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');
}

function buildCustomerHtml(data: EnquiryPayload): string {
  const rows = buildRowsHtml([
    ['Name', data.name],
    ['Mobile', `${data.countryCode} ${data.phone}`],
    ['Event Type', data.eventType],
    ['Event Date', data.eventDate],
    ['Location / Venue', data.venue],
    ['City', data.city],
    ['Services Requested', data.services.join(', ')],
    ['Coverage Type', data.coverageType],
    ['Additional Preferences', data.preferences.join(', ')],
    ['Budget Range', data.budget && data.budget !== 'Prefer to discuss' ? data.budget : ''],
    ['Notes', data.message],
  ]);

  return `<!doctype html>
<html>
  <body style="margin:0;padding:32px 16px;background:#F4F0E8;font-family:Georgia,serif;color:#0B0B0D;">
    <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #C5A477;">
      <div style="background:#0B0B0D;padding:28px 32px;text-align:center;color:#F4F0E8;">
        <div style="font-size:24px;letter-spacing:0.28em;font-weight:400;">OXYGEN</div>
        <div style="margin-top:6px;font-family:Arial,sans-serif;font-size:10px;letter-spacing:0.26em;color:#C5A477;">WEDDINGS - FILMS - STORIES</div>
      </div>
      <div style="padding:32px;font-family:Arial,sans-serif;">
        <h1 style="margin:0 0 12px;font-family:Georgia,serif;font-size:26px;font-weight:400;color:#0B0B0D;">
          Thank you for reaching out, ${escapeHtml(data.name)}.
        </h1>
        <p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:#333;">
          We have received your enquiry at <strong>OXYGEN Films</strong>. Please note that this email confirms receipt of your requirements only—it is not yet a confirmed booking. Nithesh and our studio team will review your dates and get in touch with you shortly.
        </p>
        <table style="width:100%;border-collapse:collapse;margin:24px 0;background:#FAF8F4;border:1px solid #e5dfd2;">
          ${rows}
        </table>
        <p style="margin:24px 0 0;font-size:12px;line-height:1.6;color:#8C8982;">
          OXYGEN Films · SKM Illam, 95/64, Ramangalam Rd, R.S. Puram, Coimbatore, Tamil Nadu 641002
        </p>
      </div>
    </div>
  </body>
</html>`;
}

function buildOwnerHtml(data: EnquiryPayload, submittedAtIso: string): string {
  const istTime = new Date(submittedAtIso).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const rows = buildRowsHtml([
    ['Customer Name', data.name],
    ['Email Address', data.email],
    ['Mobile Number', `${data.countryCode} ${data.phone}`],
    ['Event Type', data.eventType],
    ['Event Date', data.eventDate],
    ['Venue / Location', data.venue],
    ['City', data.city],
    ['Selected Services', data.services.join(', ')],
    ['Coverage Type', data.coverageType],
    ['Additional Preferences', data.preferences.join(', ')],
    ['Budget Range', data.budget || 'Not specified'],
    ['Message / Notes', data.message || 'None provided'],
    ['Submitted At', `${istTime} IST (${submittedAtIso})`],
  ]);

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px 12px;background:#0B0B0D;font-family:Arial,sans-serif;color:#0B0B0D;">
    <div style="max-width:640px;margin:0 auto;background:#FAF8F4;border:1px solid #C5A477;">
      <div style="background:#0B0B0D;padding:22px 28px;border-bottom:2px solid #C5A477;color:#F4F0E8;">
        <div style="font-size:11px;letter-spacing:0.22em;color:#C5A477;text-transform:uppercase;">New Wedding & Film Enquiry</div>
        <div style="margin-top:6px;font-family:Georgia,serif;font-size:24px;">${escapeHtml(data.name)} — ${escapeHtml(data.eventType)}</div>
      </div>
      <div style="padding:24px 28px;">
        <table style="width:100%;border-collapse:collapse;background:#FFFFFF;border:1px solid #e5dfd2;">
          ${rows}
        </table>
      </div>
    </div>
  </body>
</html>`;
}

async function sendTransactionalEmail(params: {
  provider: 'resend' | 'brevo';
  apiKey: string;
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}): Promise<{ ok: boolean; error?: string }> {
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

export default async function handler(req: NodeLikeReq, res: NodeLikeRes): Promise<void> {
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

  let body: Record<string, unknown>;
  try {
    body = await readBody(req);
  } catch {
    sendJson(res, 400, { ok: false, error: 'Invalid JSON request payload.' });
    return;
  }

  const validation = validateEnquiry(body as unknown as EnquiryPayload);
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

  const env = typeof process !== 'undefined' ? process.env : {};
  const apiKey = env.EMAIL_API_KEY || env.RESEND_API_KEY || env.BREVO_API_KEY || '';
  const ownerEmail = env.OWNER_EMAIL || '';
  const fromEmail = env.FROM_EMAIL || '';
  const missing: string[] = [];
  if (!apiKey) missing.push('EMAIL_API_KEY');
  if (!ownerEmail) missing.push('OWNER_EMAIL');
  if (!fromEmail) missing.push('FROM_EMAIL');

  if (missing.length > 0) {
    sendJson(res, 503, {
      ok: false,
      error: `Email delivery is not configured on the server yet (missing: ${missing.join(', ')}). Please enquire via WhatsApp or Instagram DM @oxygen_films_.`,
      missingEnv: missing,
    });
    return;
  }

  const providerEnv = (env.EMAIL_PROVIDER || '').toLowerCase();
  const provider: 'resend' | 'brevo' =
    providerEnv === 'brevo' || (!providerEnv && apiKey.startsWith('xkeysib-'))
      ? 'brevo'
      : 'resend';

  const d = validation.sanitized;
  const submittedAtIso = new Date().toISOString();

  const summaryPlain = [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Mobile: ${d.countryCode} ${d.phone}`,
    `Event Type: ${d.eventType}`,
    `Event Date: ${d.eventDate}`,
    `Venue: ${d.venue}`,
    `City: ${d.city}`,
    `Services: ${d.services.join(', ')}`,
    `Coverage: ${d.coverageType}`,
    d.preferences.length ? `Preferences: ${d.preferences.join(', ')}` : '',
    d.budget ? `Budget: ${d.budget}` : '',
    d.message ? `Message: ${d.message}` : '',
  ]
    .filter(Boolean)
    .join('\n');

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
        text: `Thank you for contacting OXYGEN Films.\n\nWe have received your enquiry (please note this is an enquiry confirmation, not a confirmed booking). Our team will review your details and respond shortly.\n\n${summaryPlain}\n\nOXYGEN Films · R.S. Puram, Coimbatore`,
      }),
      sendTransactionalEmail({
        provider,
        apiKey,
        from: fromEmail,
        to: ownerEmail,
        replyTo: d.email,
        subject: `New Enquiry: ${d.name} · ${d.eventType} (${d.eventDate})`,
        html: buildOwnerHtml(d, submittedAtIso),
        text: `New OXYGEN Films Enquiry\n\n${summaryPlain}\n\nSubmitted: ${submittedAtIso}`,
      }),
    ]);

    if (!customerResult.ok || !ownerResult.ok) {
      sendJson(res, 502, {
        ok: false,
        error:
          'We could not complete email delivery right now. Please try again or reach out directly via WhatsApp / Instagram.',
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
      message: 'Enquiry received. A confirmation email has been sent to your inbox.',
    });
  } catch {
    sendJson(res, 502, {
      ok: false,
      error: 'Email service is temporarily unreachable. Please use WhatsApp or try again shortly.',
    });
  }
}
