const nodemailer = require('nodemailer');

const ALLOWED_ORIGINS = [
  'https://www.rapdfly.com',
  'https://rapdfly.com',
  'https://rapdflyui.vercel.app',
];

const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MIN_FILL_TIME_MS = 3000;

const FIELD_LIMITS = {
  name: 120,
  email: 160,
  company: 160,
  phone: 40,
  engagementModel: 80,
  service: 120,
  message: 5000,
};

const SPAM_PATTERNS = [
  /\b(seo|backlink|link ?building|guest post)\b.{0,40}\b(service|offer|package|rank)\b/i,
  /\b(casino|poker|betting|gambling)\b/i,
  /\b(viagra|cialis|pharmacy)\b/i,
  /\b(crypto|bitcoin|forex|binary option)\b.{0,40}\b(invest|profit|earn|double)\b/i,
  /\b(loan|credit)\b.{0,30}\b(approve|guarantee|bad credit)\b/i,
  /\b(work from home|make money fast|earn \$\d+)\b/i,
  /\b(telegram|whatsapp)\b.{0,20}(\+?\d{8,})/i,
];

const hits = new Map();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length) return fwd.split(',')[0].trim();
  return req.headers['x-real-ip'] || 'unknown';
}

function rateLimited(ip) {
  const now = Date.now();
  const log = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (log.length >= RATE_LIMIT_MAX) {
    hits.set(ip, log);
    return true;
  }
  log.push(now);
  hits.set(ip, log);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < RATE_LIMIT_WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

function validEmail(email) {
  if (typeof email !== 'string') return false;
  if (email.length > FIELD_LIMITS.email) return false;
  if (/[\r\n]/.test(email)) return false;
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email);
}

function spamScore(payload) {
  const message = String(payload.message || '');
  const blob = [payload.name, payload.company, message].join(' ');
  let score = 0;

  const urls = message.match(/https?:\/\/|www\./gi) || [];
  if (urls.length >= 3) score += 2;
  else if (urls.length === 2) score += 1;

  if (/\[url=|\[link=|<a\s+href/i.test(message)) score += 3;

  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(blob)) score += 2;
  }

  const letters = message.replace(/[^A-Za-z]/g, '');
  if (letters.length > 25) {
    const caps = message.replace(/[^A-Z]/g, '').length;
    if (caps / letters.length > 0.6) score += 2;
  }

  if (message.trim().length < 15 && urls.length > 0) score += 2;

  return score;
}

module.exports = async function handler(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else {
    res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGINS[0]);
  }
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const body = req.body || {};
  const { name, email, company, phone, engagementModel, service, message } = body;

  // Layer 1: honeypot. Bots fill hidden fields; humans never see them.
  // Respond with success so the bot has no signal to retry differently.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    console.warn('Blocked: honeypot filled from', clientIp(req));
    return res.status(200).json({ success: true });
  }

  // Layer 2: submission speed. Real people need time to type.
  const elapsed = Number(body.elapsed);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_TIME_MS) {
    console.warn('Blocked: submitted in', elapsed, 'ms from', clientIp(req));
    return res.status(200).json({ success: true });
  }

  // Layer 3: request must come from our own pages.
  const referer = req.headers.referer || '';
  const fromOurSite =
    (origin && ALLOWED_ORIGINS.includes(origin)) ||
    ALLOWED_ORIGINS.some((allowed) => referer.startsWith(allowed));
  if (!fromOurSite) {
    console.warn('Blocked: bad origin/referer', origin, referer);
    return res.status(403).json({ error: 'Request not allowed from this origin.' });
  }

  // Layer 4: per-IP rate limit.
  const ip = clientIp(req);
  if (rateLimited(ip)) {
    console.warn('Blocked: rate limit for', ip);
    return res.status(429).json({ error: 'Too many messages. Please try again later.' });
  }

  // Layer 5: validation.
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }
  if (!validEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  for (const [field, max] of Object.entries(FIELD_LIMITS)) {
    if (body[field] && String(body[field]).length > max) {
      return res.status(400).json({ error: 'One of the fields is too long.' });
    }
  }
  if (String(message).trim().length < 10) {
    return res.status(400).json({ error: 'Please tell us a little more about your enquiry.' });
  }
  if (/[\r\n]/.test(String(name))) {
    return res.status(400).json({ error: 'Please enter a valid name.' });
  }

  // Each form says what it is and sends its own details as [label, value] rows.
  const kind = KINDS[body.kind] ? body.kind : guessKind(body);
  const details = body.details === undefined ? legacyDetails(body) : cleanDetails(body.details);
  if (!details) {
    return res.status(400).json({ error: 'One of the fields is too long.' });
  }

  // Layer 6: content heuristics.
  const score = spamScore({ ...body, company: [body.company, ...details.map((d) => d[1])].join(' ') });
  if (score >= 4) {
    console.warn('Blocked: spam score', score, 'from', ip);
    return res.status(200).json({ success: true });
  }

  // Mail settings live only in Vercel env vars (never in the code).
  // ZOHO_EMAIL / ZOHO_PASSWORD: the sending mailbox and its password (an app password if two-factor sign-in is on).
  // CONTACT_TO: where enquiries land (comma-separated); defaults to gowtham@rapdfly.com.
  // ZOHO_SMTP_HOST: smtp.zoho.in for Zoho India accounts, smtp.zoho.com otherwise.
  if (!process.env.ZOHO_EMAIL || !process.env.ZOHO_PASSWORD) {
    console.error('Mail error: ZOHO_EMAIL or ZOHO_PASSWORD is not set in the environment.');
    return res.status(500).json({ error: 'Failed to send email. Please try again.' });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.ZOHO_SMTP_HOST || 'smtp.zoho.in',
    port: 465,
    secure: true,
    auth: {
      user: process.env.ZOHO_EMAIL,
      pass: process.env.ZOHO_PASSWORD,
    },
  });

  const mail = buildMail({ kind, name: oneLine(name), email: oneLine(email), phone: oneLine(phone), details, message: String(message), score, ip });

  try {
    await transporter.sendMail({
      from: `"Rapdfly Website" <${process.env.ZOHO_EMAIL}>`,
      to: process.env.CONTACT_TO || 'gowtham@rapdfly.com',
      replyTo: { name: oneLine(name).slice(0, 80), address: email },
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    });
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Mail error:', err.message);
    return res.status(500).json({ error: 'Failed to send email. Please try again.' });
  }
};

/* ---------- The email ---------- */

const KINDS = {
  enquiry: { badge: 'Website enquiry', note: 'Their message' },
  demo: { badge: 'Demo request', note: 'Their notes' },
  careers: { badge: 'Job application', note: 'Their letter' },
};

function oneLine(value) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim();
}

function guessKind(body) {
  if (body.engagementModel === 'Careers') return 'careers';
  if (body.engagementModel === 'Product demo') return 'demo';
  return 'enquiry';
}

/** At most 16 rows, short labels, values up to 600 characters; anything else is refused */
function cleanDetails(raw) {
  if (!Array.isArray(raw) || raw.length > 16) return null;
  const rows = [];
  for (const row of raw) {
    if (!Array.isArray(row) || row.length !== 2) return null;
    const label = oneLine(row[0]);
    const value = String(row[1] == null ? '' : row[1]).trim();
    if (!label || label.length > 60 || value.length > 600) return null;
    if (value) rows.push([label, value]);
  }
  return rows;
}

/** Older pages send flat fields; turn them into rows */
function legacyDetails(body) {
  return [
    ['Company', body.company],
    ['Phone', body.phone],
    ['Engagement model', body.engagementModel],
    ['Service', body.service],
  ].filter((row) => row[1]).map((row) => [row[0], oneLine(row[1]).slice(0, 200)]);
}

function istNow() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit',
  }).format(new Date()) + ' IST';
}

const isLink = (value) => /^https?:\/\/[^\s"'<>]+$/i.test(value);

function buildMail({ kind, name, email, phone, details, message, score, ip }) {
  const k = KINDS[kind];
  const get = (label) => (details.find((d) => d[0] === label) || [])[1] || '';
  const first = name.split(' ')[0];

  // One line under the name: who they are at a glance
  const lead = {
    careers: [get('Role'), get('Experience'), get('Based in')],
    demo: [get('Product'), get('Company')],
    enquiry: [get('Company'), get('Service')],
  }[kind].filter(Boolean).join(' · ');

  const subject = oneLine({
    careers: `Job application: ${name}${get('Role') ? `, ${get('Role')}` : ''}`,
    demo: `Demo request: ${get('Product') || 'a product'} for ${get('Company') || name}${get('Reference') ? ` (${get('Reference')})` : ''}`,
    enquiry: `Enquiry from ${name}${get('Company') ? `, ${get('Company')}` : ''}${get('Service') ? ` | ${get('Service')}` : ''}`,
  }[kind]).slice(0, 160);

  const link = isLink(get('Link')) ? get('Link') : '';
  const tel = phone.replace(/[^\d+]/g, '');
  const when = istNow();

  const buttons = [
    [`Reply to ${first}`, `mailto:${email}?subject=${encodeURIComponent(`Re: ${subject}`)}`, true],
    tel.length >= 6 ? [`Call ${phone}`, `tel:${tel}`, false] : null,
    link ? [kind === 'careers' ? 'Open their CV or profile' : 'Open their link', link, false] : null,
  ].filter(Boolean).map(([label, href, main]) =>
    `<a href="${escapeHtml(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 18px;border-radius:999px;font-size:14px;font-weight:700;text-decoration:none;${main ? 'background:#E81A1A;color:#ffffff;' : 'background:#ffffff;color:#18181b;border:1px solid #e4e4e7;'}">${escapeHtml(label)}</a>`,
  ).join('');

  const line = (i) => (i ? 'border-top:1px solid #f1f1f3;' : '');
  const rows = [['Email', email], ...(phone ? [['Phone', phone]] : []), ...details.filter((d) => d[0] !== 'Phone')]
    .map(([label, value], i) => {
      const shown = label === 'Email'
        ? `<a href="mailto:${escapeHtml(value)}" style="color:#18181b;">${escapeHtml(value)}</a>`
        : isLink(value)
          ? `<a href="${escapeHtml(value)}" style="color:#18181b;word-break:break-all;">${escapeHtml(value)}</a>`
          : escapeHtml(value).replace(/\n/g, '<br>');
      return `<tr><td style="padding:12px 16px 12px 0;${line(i)}color:#71717a;font-size:13px;width:150px;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:12px 0;${line(i)}color:#18181b;font-size:15px;line-height:1.5;vertical-align:top;">${shown}</td></tr>`;
    }).join('');

  const flagged = score > 0
    ? `<p style="margin:0 0 20px;padding:10px 14px;background:#fef3c7;border-radius:8px;color:#92400e;font-size:13px;">This one looks a little like spam (score ${score} of 4). Check it before replying.</p>`
    : '';

  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:0;background:#f4f4f5;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(lead || k.badge)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e4e4e7;border-radius:16px;overflow:hidden;">
<tr><td style="height:5px;background:#E81A1A;font-size:0;line-height:0;">&nbsp;</td></tr>
<tr><td style="padding:24px 32px 0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td style="font-size:15px;font-weight:800;color:#18181b;letter-spacing:-.01em;">Rapdfly</td>
    <td align="right"><span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#fdecec;color:#b91414;font-size:12px;font-weight:700;">${k.badge}</span></td>
  </tr></table>
</td></tr>
<tr><td style="padding:28px 32px 8px;">
  ${flagged}
  <h1 style="margin:0;font-size:26px;line-height:1.2;color:#18181b;letter-spacing:-.02em;">${escapeHtml(name)}</h1>
  ${lead ? `<p style="margin:6px 0 0;font-size:15px;color:#52525b;">${escapeHtml(lead)}</p>` : ''}
  <div style="margin-top:20px;">${buttons}</div>
</td></tr>
<tr><td style="padding:12px 32px 4px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
</td></tr>
<tr><td style="padding:16px 32px 28px;">
  <p style="margin:0 0 8px;font-size:13px;color:#71717a;">${k.note}</p>
  <div style="padding:16px 18px;background:#fafafa;border-left:3px solid #E81A1A;border-radius:0 10px 10px 0;color:#18181b;font-size:15px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
</td></tr>
<tr><td style="padding:16px 32px;background:#fafafa;border-top:1px solid #f1f1f3;color:#a1a1aa;font-size:12px;line-height:1.5;">
  Sent from the ${k.badge.toLowerCase()} form on rapdfly.com · ${escapeHtml(when)} · ${escapeHtml(ip)}<br>Reply to this email and it goes straight to ${escapeHtml(first)}.
</td></tr>
</table>
</td></tr></table></body></html>`;

  const text = [
    `${k.badge}: ${name}`,
    lead,
    '',
    `Email: ${email}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    ...details.filter((d) => d[0] !== 'Phone').map(([label, value]) => `${label}: ${value}`),
    '',
    `${k.note}:`,
    message,
    '',
    `Sent from rapdfly.com, ${when}. Reply to this email to answer ${first}.`,
    score > 0 ? `This one looks a little like spam (score ${score} of 4).` : '',
  ].filter((l, i, all) => l !== '' || (i > 0 && all[i - 1] !== '')).join('\n').trim();

  return { subject, html, text };
}

