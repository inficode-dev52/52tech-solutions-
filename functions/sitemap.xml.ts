// Cloudflare Pages Function: GET /sitemap.xml
// Generates a valid XML sitemap using absolute canonical URLs from SITE_URL or request origin.

interface Env {
  SITE_URL?: string;
  RTDB_URL?: string;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const onRequestGet = async (context: { request: Request; env: Env }): Promise<Response> => {
  const { request, env } = context;
  const reqOrigin = new URL(request.url).origin;
  const baseOrigin = (env.SITE_URL || reqOrigin).replace(/\/+$/, '');
  const rtdbBase = (env.RTDB_URL || 'https://techsolutions-7a01b-default-rtdb.firebaseio.com').replace(/\/+$/, '');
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

  const routeMap = new Map<string, string>(staticPaths.map((p) => [p, today]));

  try {
    const res = await fetch(`${rtdbBase}/public.json`);
    if (res.ok) {
      const pub = (await res.json()) as Record<
        string,
        Record<string, { slug?: string; route?: string; published?: boolean; updatedAt?: string; publishedAt?: string }>
      > | null;
      if (pub && typeof pub === 'object') {
        const ingest = (node: unknown, prefix: string) => {
          if (!node) return;
          const items = Array.isArray(node) ? node : Object.values(node as Record<string, unknown>);
          for (const raw of items) {
            const item = raw as { slug?: string; route?: string; published?: boolean; updatedAt?: string; publishedAt?: string };
            if (item && item.published !== false && item.slug) {
              const p = item.route || `${prefix}/${item.slug}`;
              if (!p.includes('/admin') && !p.includes('/api/')) {
                routeMap.set(p, item.updatedAt || item.publishedAt || today);
              }
            }
          }
        };
        ingest(pub.services, '/services');
        ingest(pub.projects, '/projects');
        ingest(pub.blog, '/blog');
      }
    }
  } catch {
    // Fallback to staticPaths
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...Array.from(routeMap.entries()).map(
      ([p, lastmod]) =>
        `  <url>\n    <loc>${escapeXml(`${baseOrigin}${p}`)}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
    ),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=1800',
    },
  });
};
