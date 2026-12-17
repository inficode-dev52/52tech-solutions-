import fs from 'fs';
import path from 'path';

const distDir = path.resolve(process.cwd(), 'dist');
const RTDB_URL = 'https://techsolutions-7a01b-default-rtdb.firebaseio.com';
const configuredOrigin = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').replace(/\/+$/, '');
const today = new Date().toISOString().slice(0, 10);

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const staticRoutes = [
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
  '/projects/ledgerflow-gst-billing-inventory',
  '/projects/pulsepay-android-merchant-terminal',
  '/projects/nexus-dispatch-operations-suite',
  '/projects/meridian-industrial-web-platform',
  '/technologies',
  '/process',
  '/blog',
  '/blog/designing-zero-mismatch-gst-billing-and-inventory-ledgers',
  '/blog/why-we-separate-public-websites-from-admin-portals',
  '/blog/technical-google-seo-checklist-for-modern-web-platforms',
  '/testimonials',
  '/faq',
  '/contact',
  '/legal',
  '/legal/privacy-policy',
  '/legal/terms-and-conditions',
  '/legal/cookie-policy',
];

async function run() {
  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
  }

  const routeSet = new Set(staticRoutes);
  const lastModMap = new Map(staticRoutes.map((r) => [r, today]));

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${RTDB_URL}/public.json`, { signal: controller.signal });
    clearTimeout(timer);
    if (res.ok) {
      const pub = await res.json();
      if (pub && typeof pub === 'object') {
        const addDynamic = (node, prefix) => {
          if (!node) return;
          const items = Array.isArray(node) ? node : Object.values(node);
          for (const item of items) {
            if (item && item.published !== false && item.slug) {
              const p = item.route || `${prefix}/${item.slug}`;
              routeSet.add(p);
              lastModMap.set(p, item.updatedAt || item.publishedAt || today);
            }
          }
        };
        addDynamic(pub.services, '/services');
        addDynamic(pub.projects, '/projects');
        addDynamic(pub.blog, '/blog');
      }
    }
  } catch {
    console.log('Using default published catalog for build-time SEO sitemap.');
  }

  // Note: If SITE_URL is not yet provided at build time, use __CANONICAL_ORIGIN__ token in static XML
  // or configured origin. Dynamic /sitemap.xml endpoint on Worker/Express always resolves live absolute origin.
  const baseUrl = configuredOrigin || '';
  const urls = Array.from(routeSet).filter(
    (p) => !p.includes('/admin') && !p.includes('/api/')
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((p) => {
      const loc = baseUrl ? `${baseUrl}${p}` : p;
      const lm = lastModMap.get(p) || today;
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(lm)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>`;
    }),
    '</urlset>',
  ].join('\n');

  // Basic XML validation check
  if (!xml.startsWith('<?xml') || !xml.includes('<urlset') || !xml.includes('</urlset>')) {
    throw new Error('Generated sitemap.xml failed structural validation.');
  }

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf-8');

  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    baseUrl ? `Sitemap: ${baseUrl}/sitemap.xml` : '# Sitemap URL served dynamically at /sitemap.xml once SITE_URL is set',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  console.log(`Generated dist/sitemap.xml (${urls.length} URLs) and dist/robots.txt`);
}

run();
