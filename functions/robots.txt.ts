// Cloudflare Pages Function: GET /robots.txt

interface Env {
  SITE_URL?: string;
}

export const onRequestGet = async (context: { request: Request; env: Env }): Promise<Response> => {
  const { request, env } = context;
  const reqOrigin = new URL(request.url).origin;
  const baseOrigin = (env.SITE_URL || reqOrigin).replace(/\/+$/, '');

  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${baseOrigin}/sitemap.xml`,
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
