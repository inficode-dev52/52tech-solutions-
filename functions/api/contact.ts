// Cloudflare Pages Function: POST /api/contact
// Validates input, checks spam trap & origin, enforces rate limit, writes to Firebase RTDB private/enquiries,
// and triggers optional Resend email notification.

interface Env {
  RTDB_URL?: string;
  FIREBASE_DATABASE_AUTH_TOKEN?: string;
  RESEND_API_KEY?: string;
  CONTACT_NOTIFICATION_EMAIL?: string;
  ALLOWED_ORIGINS?: string;
}

const RATE_MAP = new Map<string, number[]>();

function sanitize(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, maxLen);
}

export const onRequestPost = async (context: { request: Request; env: Env }): Promise<Response> => {
  const { request, env } = context;

  // Origin check
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      const allowList = (env.ALLOWED_ORIGINS || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (originHost !== host && !allowList.includes(origin)) {
        return Response.json({ ok: false, error: 'Cross-origin request rejected.' }, { status: 403 });
      }
    } catch {
      return Response.json({ ok: false, error: 'Invalid origin.' }, { status: 403 });
    }
  }

  // Sliding-window rate limit
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const now = Date.now();
  const timestamps = (RATE_MAP.get(ip) || []).filter((ts) => now - ts < 900_000);
  if (timestamps.length >= 5) {
    return Response.json(
      { ok: false, error: 'Too many enquiries submitted recently. Please retry later or message us on WhatsApp.' },
      { status: 429 }
    );
  }
  timestamps.push(now);
  RATE_MAP.set(ip, timestamps);

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const honeypot = sanitize(body.website_url_check, 80);
  const elapsedMs = typeof body.elapsedMs === 'number' ? body.elapsedMs : 5000;
  if (honeypot.length > 0 || elapsedMs < 900) {
    return Response.json({ ok: false, error: 'Automated submission blocked.' }, { status: 400 });
  }

  const service = sanitize(body.service, 120);
  const name = sanitize(body.name, 120);
  const email = sanitize(body.email, 160);
  const phone = sanitize(body.phone, 40);
  const budget = sanitize(body.budget, 80);
  const timeline = sanitize(body.timeline, 80);
  const description = sanitize(body.description, 3000);

  if (!service || name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || description.length < 15) {
    return Response.json(
      { ok: false, error: 'Please provide valid service, name, email, and project description (15+ chars).' },
      { status: 400 }
    );
  }

  const id = `enq_${Date.now()}_${crypto.randomUUID().slice(0, 8)}`;
  const record = {
    id,
    service,
    name,
    email,
    phone: phone || null,
    budget: budget || null,
    timeline: timeline || null,
    description,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  const rtdbBase = (env.RTDB_URL || 'https://techsolutions-7a01b-default-rtdb.firebaseio.com').replace(/\/+$/, '');
  if (!env.FIREBASE_DATABASE_AUTH_TOKEN) {
    return Response.json(
      {
        ok: false,
        error: 'Contact database token is not configured on the server. Please reach us at techdev52studio@gmail.com or WhatsApp +91 9699166759.',
      },
      { status: 503 }
    );
  }

  const rtdbRes = await fetch(
    `${rtdbBase}/private/enquiries/${id}.json?auth=${encodeURIComponent(env.FIREBASE_DATABASE_AUTH_TOKEN)}`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    }
  );

  if (!rtdbRes.ok) {
    return Response.json({ ok: false, error: 'Failed to store enquiry.' }, { status: 502 });
  }

  let emailSent = false;
  if (env.RESEND_API_KEY) {
    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: '52 Tech Solutions <onboarding@resend.dev>',
        to: [env.CONTACT_NOTIFICATION_EMAIL || 'techdev52studio@gmail.com'],
        reply_to: email,
        subject: `[52 Tech Enquiry] ${service} — ${name}`,
        text: [
          `Enquiry ID: ${id}`,
          `Service: ${service}`,
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone || 'N/A'}`,
          `Budget: ${budget || 'N/A'}`,
          `Timeline: ${timeline || 'N/A'}`,
          '',
          description,
        ].join('\n'),
      }),
    }).catch(() => null);
    emailSent = Boolean(mailRes?.ok);
  }

  return Response.json({ ok: true, id, channels: { rtdb: true, email: emailSent } }, { status: 201 });
};
