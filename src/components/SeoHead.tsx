import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';

interface SeoHeadProps {
  title: string;
  description: string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  noindex = false,
  ogType = 'website',
  ogImage,
  jsonLd,
}: SeoHeadProps) {
  const location = useLocation();
  const { data } = useSiteData();

  useEffect(() => {
    const configuredOrigin =
      (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') ||
      data.siteSettings.canonicalDomain?.replace(/\/+$/, '') ||
      window.location.origin;

    const canonicalUrl = `${configuredOrigin}${location.pathname}`;
    const resolvedImage = ogImage || data.siteSettings.defaultOgImage || '/src/assets/images/hero_architecture_studio_1797485514798.jpg';
    const absoluteImage = resolvedImage.startsWith('http')
      ? resolvedImage
      : `${configuredOrigin}${resolvedImage}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta(
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);

    if (!noindex) {
      upsertLink('canonical', canonicalUrl);
      upsertLink('alternate', canonicalUrl, 'x-default');
      upsertLink('alternate', canonicalUrl, 'en');
      upsertLink('alternate', canonicalUrl, 'hi');
      upsertLink('alternate', canonicalUrl, 'mr');
    }

    // Dynamic page-level JSON-LD
    const existingScript = document.getElementById('dynamic-page-jsonld');
    if (existingScript) existingScript.remove();

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'dynamic-page-jsonld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const cleanupScript = document.getElementById('dynamic-page-jsonld');
      if (cleanupScript) cleanupScript.remove();
    };
  }, [title, description, noindex, ogType, ogImage, jsonLd, location.pathname, data.siteSettings]);

  return null;
}
