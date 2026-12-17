import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Copy, Share2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { NotFoundPage } from './NotFoundPage';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useSiteData();
  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const article = data.blog.find((a) => a.slug === slug);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById('article-body');
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight;
      const passed = Math.max(0, -rect.top + 120);
      setReadProgress(Math.min(100, Math.round((passed / Math.max(1, total)) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = data.blog.filter((a) => a.id !== article.id).slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: article.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: data.siteSettings.companyName,
    },
  };

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        ogType="article"
        ogImage={article.featuredImageUrl}
        jsonLd={articleSchema}
      />

      {/* Reading progress indicator */}
      <div className="sticky top-16 z-30 mb-8 bg-canvas/95 py-2 backdrop-blur border-b border-slate-200 flex items-center justify-between text-xs text-zinc-500">
        <span className="truncate pr-4">{article.title}</span>
        <span className="font-mono shrink-0 text-brand">{readProgress}% read</span>
      </div>

      <Breadcrumbs
        items={[
          { label: 'Insights', to: '/blog' },
          { label: article.title },
        ]}
      />

      <header className="space-y-5 animate-title-reveal">
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt} className="font-mono">{article.publishedAt}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readTimeMinutes} min read</span>
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {article.title}
        </h1>

        <p className="text-lg leading-relaxed text-zinc-600">{article.excerpt}</p>

        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-4">
          <div className="text-xs">
            <div className="font-semibold text-ink">{article.authorName}</div>
            <div className="text-zinc-500">{article.authorRole}</div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyShareUrl}
              className="btn-premium inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-300 bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-slate-400"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(article.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-300 bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-slate-400"
            >
              <Share2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Share</span>
            </a>
          </div>
        </div>
      </header>

      <Reveal variant="mask" delayMs={60} className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
        <SafeImage
          src={article.featuredImageUrl}
          alt={article.title}
          aspectClass="aspect-[16/9]"
          loading="eager"
        />
      </Reveal>

      <div id="article-body" className="mt-10 space-y-6 text-base leading-relaxed text-zinc-700">
        {article.content.map((para, idx) => (
          <Reveal key={idx} variant="up" delayMs={Math.min(idx * 35, 180)}>
            <p>{para}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 border-t border-slate-200 pt-6 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
        <span>Topics:</span>
        {article.tags.map((tag, i) => (
          <React.Fragment key={tag}>
            {i > 0 && <span aria-hidden="true">·</span>}
            <span className="text-ink font-medium">{tag}</span>
          </React.Fragment>
        ))}
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-12">
          <Reveal variant="left">
            <h2 className="font-display text-2xl font-semibold text-ink mb-6">
              Related Articles
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((item, idx) => (
              <Reveal key={item.id} variant="scale" delayMs={idx * 65}>
                <Link
                  to={`/blog/${item.slug}`}
                  className="card-interactive block h-full rounded-xl border border-slate-200 bg-surface p-6 space-y-2 hover:bg-canvas hover:border-accent/70"
                >
                  <div className="text-xs text-zinc-500">
                    {item.category} · {item.publishedAt}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-zinc-600">{item.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
