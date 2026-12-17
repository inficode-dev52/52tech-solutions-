import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { SEED_PUBLIC_DATA } from './src/data/seedData';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const RTDB_URL = 'https://techsolutions-7a01b-default-rtdb.firebaseio.com';

// Sliding-window rate limiter for /api/contact (in-memory, zero external DB required)
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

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

function resolveCanonicalOrigin(req: express.Request): string {
  const configured = (process.env.SITE_URL || process.env.VITE_SITE_URL || process.env.APP_URL || '').replace(/\/+$/, '');
  if (configured && configured.startsWith('http')) {
    return configured;
  }
  const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
  const host = req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

async function fetchPublishedSitemapEntries() {
  let services = SEED_PUBLIC_DATA.services;
  let projects = SEED_PUBLIC_DATA.projects;
  let blog = SEED_PUBLIC_DATA.blog;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1800);
    const res = await fetch(`${RTDB_URL}/public.json`, { signal: controller.signal });
    clearTimeout(timeout);
    if (res.ok) {
      const remote = (await res.json()) as Record<string, unknown> | null;
      if (remote && typeof remote === 'object') {
        const toList = <T extends { published?: boolean }>(node: unknown, fallback: T[]): T[] => {
          if (!node) return fallback;
          const arr = Array.isArray(node)
            ? (node.filter(Boolean) as T[])
            : (Object.values(node as Record<string, T>).filter(Boolean) as T[]);
          return arr.length > 0 ? arr.filter((item) => item.published !== false) : fallback;
        };
        services = toList(remote.services, services);
        projects = toList(remote.projects, projects);
        blog = toList(remote.blog, blog);
      }
    }
  } catch {
    // Fallback gracefully to bundled published catalog
  }

  return { services, projects, blog };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  // Block accidental exposure of dotfiles, git metadata, or any /admin path on public origin
  app.use((req, res, next) => {
    const lower = req.path.toLowerCase();
    if (
      lower.startsWith('/.git') ||
      lower.startsWith('/.env') ||
      lower === '/admin' ||
      lower.startsWith('/admin/') ||
      lower.startsWith('/admin-portal')
    ) {
      res.status(404).type('text/plain').send('Not Found');
      return;
    }
    next();
  });

  // Security headers across all responses
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.firebaseio.com",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' https: data: blob:",
        "connect-src 'self' https://techsolutions-7a01b-default-rtdb.firebaseio.com https://*.firebaseio.com wss://*.firebaseio.com https://*.firebasedatabase.app wss://*.firebasedatabase.app",
        "frame-src 'self' https:",
        "object-src 'none'",
        "base-uri 'self'",
      ].join('; ')
    );
    const proto = req.get('x-forwarded-proto') || req.protocol;
    if (proto === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  // Dynamic robots.txt
  app.get('/robots.txt', (req, res) => {
    const origin = resolveCanonicalOrigin(req);
    const body = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      '',
      `Sitemap: ${origin}/sitemap.xml`,
    ].join('\n');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(body);
  });

  // Dynamic XML Sitemap (only canonical indexable public URLs)
  app.get('/sitemap.xml', async (req, res) => {
    const origin = resolveCanonicalOrigin(req);
    const { services, projects, blog } = await fetchPublishedSitemapEntries();
    const today = new Date().toISOString().slice(0, 10);

    const staticRoutes = [
      { path: '/', priority: '1.0', changefreq: 'weekly', lastmod: today },
      { path: '/about', priority: '0.8', changefreq: 'monthly', lastmod: today },
      { path: '/services', priority: '0.9', changefreq: 'weekly', lastmod: today },
      { path: '/projects', priority: '0.9', changefreq: 'weekly', lastmod: today },
      { path: '/technologies', priority: '0.7', changefreq: 'monthly', lastmod: today },
      { path: '/process', priority: '0.8', changefreq: 'monthly', lastmod: today },
      { path: '/blog', priority: '0.8', changefreq: 'weekly', lastmod: today },
      { path: '/testimonials', priority: '0.7', changefreq: 'monthly', lastmod: today },
      { path: '/faq', priority: '0.7', changefreq: 'monthly', lastmod: today },
      { path: '/contact', priority: '0.9', changefreq: 'monthly', lastmod: today },
      { path: '/legal', priority: '0.6', changefreq: 'monthly', lastmod: today },
      { path: '/legal/privacy-policy', priority: '0.5', changefreq: 'yearly', lastmod: today },
      { path: '/legal/terms-and-conditions', priority: '0.5', changefreq: 'yearly', lastmod: today },
      { path: '/legal/cookie-policy', priority: '0.5', changefreq: 'yearly', lastmod: today },
    ];

    const dynamicRoutes = [
      ...services.map((s) => ({
        path: s.route || `/services/${s.slug}`,
        priority: '0.9',
        changefreq: 'monthly',
        lastmod: s.updatedAt || today,
      })),
      ...projects.map((p) => ({
        path: `/projects/${p.slug}`,
        priority: '0.8',
        changefreq: 'monthly',
        lastmod: p.updatedAt || today,
      })),
      ...blog.map((b) => ({
        path: `/blog/${b.slug}`,
        priority: '0.8',
        changefreq: 'monthly',
        lastmod: b.updatedAt || b.publishedAt || today,
      })),
    ];

    const seen = new Set<string>();
    const urls = [...staticRoutes, ...dynamicRoutes].filter((item) => {
      if (seen.has(item.path)) return false;
      seen.add(item.path);
      return true;
    });

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls.map(
        (u) =>
          `  <url>\n    <loc>${escapeXml(`${origin}${u.path}`)}</loc>\n    <lastmod>${escapeXml(u.lastmod)}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      ),
      '</urlset>',
    ].join('\n');

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=1800');
    res.send(xml);
  });

  // Protected Contact Enquiry Endpoint
  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';

    // Strict origin check when Origin header is present
    const origin = req.get('origin');
    const host = req.get('x-forwarded-host') || req.get('host');
    const allowedEnv = (process.env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (origin && host) {
      const originHost = new URL(origin).host;
      const isAllowed = originHost === host || allowedEnv.includes(origin);
      if (!isAllowed) {
        res.status(403).json({ ok: false, error: 'Cross-origin request rejected.' });
        return;
      }
    }

    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries submitted recently. Please try again in 15 minutes or reach us via WhatsApp.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const honeypot = sanitizeText(body.website_url_check, 100);
    const elapsedMs = typeof body.elapsedMs === 'number' ? body.elapsedMs : 5000;

    if (honeypot.length > 0 || elapsedMs < 900) {
      res.status(400).json({ ok: false, error: 'Automated submission blocked.' });
      return;
    }

    const service = sanitizeText(body.service, 120);
    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 40);
    const budget = sanitizeText(body.budget, 80);
    const timeline = sanitizeText(body.timeline, 80);
    const description = sanitizeText(body.description, 3000);

    if (!service || name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || description.length < 15) {
      res.status(400).json({
        ok: false,
        error: 'Please provide valid service, name, email, and project description (15+ characters).',
      });
      return;
    }

    const enquiryId = `enq_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const record = {
      id: enquiryId,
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

    let savedToRtdb = false;
    const rtdbAuth = process.env.FIREBASE_DATABASE_AUTH_TOKEN;

    if (rtdbAuth) {
      try {
        const rtdbRes = await fetch(
          `${RTDB_URL}/private/enquiries/${enquiryId}.json?auth=${encodeURIComponent(rtdbAuth)}`,
          {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record),
          }
        );
        savedToRtdb = rtdbRes.ok;
      } catch {
        savedToRtdb = false;
      }
    }

    // Optional server-side email notification via Resend
    const resendKey = process.env.RESEND_API_KEY;
    const notifyTo = process.env.CONTACT_NOTIFICATION_EMAIL || 'techdev52studio@gmail.com';
    let emailSent = false;

    if (resendKey) {
      try {
        const mailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: '52 Tech Solutions <onboarding@resend.dev>',
            to: [notifyTo],
            reply_to: email,
            subject: `[52 Tech Enquiry] ${service} — ${name}`,
            text: [
              `Enquiry ID: ${enquiryId}`,
              `Service: ${service}`,
              `Name: ${name}`,
              `Email: ${email}`,
              `Phone: ${phone || 'N/A'}`,
              `Budget: ${budget || 'N/A'}`,
              `Timeline: ${timeline || 'N/A'}`,
              '',
              'Description:',
              description,
            ].join('\n'),
          }),
        });
        emailSent = mailRes.ok;
      } catch {
        emailSent = false;
      }
    }

    // Persist validated enquiry locally in private non-webroot log as resilient fallback if RTDB secret/Resend aren't configured in dev
    if (!savedToRtdb && !emailSent) {
      try {
        const privateLogDir = '/tmp/52tech-private-enquiries';
        fs.mkdirSync(privateLogDir, { recursive: true });
        fs.appendFileSync(path.join(privateLogDir, 'enquiries.ndjson'), JSON.stringify(record) + '\n');
      } catch {
        res.status(503).json({
          ok: false,
          error: 'Enquiry delivery service unavailable. Please message us on WhatsApp (+91 9699166759) or email techdev52studio@gmail.com.',
        });
        return;
      }
    }

    res.status(201).json({
      ok: true,
      id: enquiryId,
      channels: { rtdb: savedToRtdb, email: emailSent },
    });
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: '52-tech-solutions-public' });
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ ok: false, error: 'Endpoint not found.' });
  });

  // Vite dev middleware or production static serving
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '7d',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html') || filePath.endsWith('.xml') || filePath.endsWith('.txt')) {
            res.setHeader('Cache-Control', 'public, max-age=300');
          }
        },
      })
    );

    const knownRoutes = new Set([
      '/',
      '/about',
      '/services',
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
    ]);

    app.get('*', (req, res) => {
      const p = req.path.replace(/\/+$/, '') || '/';
      const isKnown =
        knownRoutes.has(p) ||
        p.startsWith('/services/') ||
        p.startsWith('/projects/') ||
        p.startsWith('/blog/');

      const indexHtml = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtml)) {
        res.status(500).send('Production build missing. Run npm run build.');
        return;
      }
      if (!isKnown) {
        res.status(404);
      }
      res.sendFile(indexHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`52 Tech Solutions public server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
