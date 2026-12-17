// Cloudflare Worker for 52 Tech Solutions Public Website
// Handles protected /api/contact submissions, /sitemap.xml, /robots.txt, and security headers.

export interface Env {
  RTDB_URL: string;
  SITE_URL?: string;
  FIREBASE_DATABASE_AUTH_TOKEN?: string;
  RESEND_API_KEY?: string;
  CONTACT_NOTIFICATION_EMAIL?: string;
  ALLOWED_ORIGINS?: string;
}

const RATE_LIMIT_MAP = new Map<string, number[]>();

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, maxLen);
}

function withSecurityHeaders(headers: Headers): Headers {
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  headers.set(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://*.firebaseio.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' https: data: blob:",
      "connect-src 'self' https://techsolutions-7a01b-default-rtdb.firebaseio.com https://*.firebaseio.com wss://*.firebaseio.com https://*.firebasedatabase.app wss://*.firebasedatabase.app",
      "frame-src 'self' https:",
      "object-src 'none'",
      "base-uri 'self'",
    ].join('; ')
  );
  return headers;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const lowerPath = url.pathname.toLowerCase();

    if (
      lowerPath.startsWith('/.git') ||
      lowerPath.startsWith('/.env') ||
      lowerPath === '/admin' ||
      lowerPath.startsWith('/admin/') ||
      lowerPath.startsWith('/admin-portal')
    ) {
      return new Response('Not Found', { status: 404 });
    }

    const originBase = (env.SITE_URL || url.origin).replace(/\/+$/, '');
    const rtdbBase = (env.RTDB_URL || 'https://techsolutions-7a01b-default-rtdb.firebaseio.com').replace(/\/+$/, '');

    if (url.pathname === '/robots.txt') {
      const body = `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${originBase}/sitemap.xml\n`;
      return new Response(body, {
        headers: withSecurityHeaders(new Headers({ 'Content-Type': 'text/plain; charset=utf-8' })),
      });
    }

    if (url.pathname === '/sitemap.xml') {
      const today = new Date().toISOString().slice(0, 10);
      const staticPaths = [
        '/',
        '/about',
        '/services',
        '/services/custom-software-development',
        '/services/website-development',
        '/services/android-app-development',
        '/services/ai-automation',
        '/services/cloud-digital-solutions',
        '/services/billing-inventory-software',
        '/projects',
        '/technologies',
        '/process',
        '/blog',
        '/testimonials',
        '/faq',
        '/contact',
        '/legal',
        '/legal/privacy-policy',
        '/legal/terms-and-conditions',
        '/legal/cookie-policy',
      ];

      const dynamicPaths: { loc: string; lastmod: string }[] = [];
      try {
        const res = await fetch(`${rtdbBase}/public.json`);
        if (res.ok) {
          const pub = (await res.json()) as Record<string, Record<string, { slug?: string; route?: string; published?: boolean; updatedAt?: string }>>;
          if (pub?.projects) {
            Object.values(pub.projects).forEach((p) => {
              if (p?.published !== false && p?.slug) {
                dynamicPaths.push({ loc: `/projects/${p.slug}`, lastmod: p.updatedAt || today });
              }
            });
          }
          if (pub?.blog) {
            Object.values(pub.blog).forEach((b) => {
              if (b?.published !== false && b?.slug) {
                dynamicPaths.push({ loc: `/blog/${b.slug}`, lastmod: b.updatedAt || today });
              }
            });
          }
        }
      } catch {
        // use staticPaths
      }

      const seen = new Set<string>();
      const allUrls = [
        ...staticPaths.map((p) => ({ loc: p, lastmod: today })),
        ...dynamicPaths,
      ].filter((u) => {
        if (seen.has(u.loc)) return false;
        seen.add(u.loc);
        return true;
      });

      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...allUrls.map(
          (u) =>
            `  <url>\n    <loc>${escapeXml(`${originBase}${u.loc}`)}</loc>\n    <lastmod>${escapeXml(u.lastmod)}</lastmod>\n  </url>`
        ),
        '</urlset>',
      ].join('\n');

      return new Response(xml, {
        headers: withSecurityHeaders(new Headers({ 'Content-Type': 'application/xml; charset=utf-8' })),
      });
    }

    if (url.pathname === '/api/contact' && request.method === 'POST') {
      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
      const now = Date.now();
      const recent = (RATE_LIMIT_MAP.get(ip) || []).filter((ts) => now - ts < 900_000);
      if (recent.length >= 5) {
        return Response.json({ ok: false, error: 'Rate limit exceeded.' }, { status: 429 });
      }
      recent.push(now);
      RATE_LIMIT_MAP.set(ip, recent);

      const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
      if (sanitizeText(body.website_url_check, 80).length > 0) {
        return Response.json({ ok: false, error: 'Rejected.' }, { status: 400 });
      }

      const service = sanitizeText(body.service, 120);
      const name = sanitizeText(body.name, 120);
      const email = sanitizeText(body.email, 160);
      const phone = sanitizeText(body.phone, 40);
      const budget = sanitizeText(body.budget, 80);
      const timeline = sanitizeText(body.timeline, 80);
      const description = sanitizeText(body.description, 3000);

      if (!service || name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || description.length < 15) {
        return Response.json({ ok: false, error: 'Invalid input fields.' }, { status: 400 });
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

      if (!env.FIREBASE_DATABASE_AUTH_TOKEN) {
        return Response.json(
          { ok: false, error: 'Server database token not configured.' },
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

      if (env.RESEND_API_KEY) {
        await fetch('https://api.resend.com/emails', {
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
            text: `${name} (${email}) requested ${service}\n\n${description}`,
          }),
        }).catch(() => {});
      }

      return Response.json({ ok: true, id }, { status: 201 });
    }

    return new Response('Not Found', { status: 404 });
  },
};
