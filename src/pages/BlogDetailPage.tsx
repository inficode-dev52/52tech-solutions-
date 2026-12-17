import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Copy, Share2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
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
      <div className="sticky top-16 z-30 mb-8 bg-[#06080D]/90 py-2 backdrop-blur border-b border-slate-800/70 flex items-center justify-between text-xs text-slate-400">
        <span className="truncate pr-4">{article.title}</span>
        <span className="font-mono shrink-0">{readProgress}% read</span>
      </div>

      <Breadcrumbs
        items={[
          { label: 'Insights', to: '/blog' },
          { label: article.title },
        ]}
      />

      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt} className="font-mono">{article.publishedAt}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readTimeMinutes} min read</span>
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
          {article.title}
        </h1>

        <p className="text-lg leading-relaxed text-slate-300">{article.excerpt}</p>

        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-800/80 py-4">
          <div className="text-xs">
            <div className="font-semibold text-[#F4F6FA]">{article.authorName}</div>
            <div className="text-slate-400">{article.authorRole}</div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyShareUrl}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-800 bg-[#0D111A] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-600"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(article.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-800 bg-[#0D111A] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-600"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Share</span>
            </a>
          </div>
        </div>
      </header>

      <div className="mt-8 overflow-hidden rounded-xl border border-slate-800">
        <SafeImage
          src={article.featuredImageUrl}
          alt={article.title}
          aspectClass="aspect-[16/9]"
          loading="eager"
        />
      </div>

      <div id="article-body" className="mt-10 space-y-6 text-base leading-relaxed text-slate-200">
        {article.content.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      <div className="mt-10 border-t border-slate-800/80 pt-6 flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <span>Topics:</span>
        {article.tags.map((tag, i) => (
          <React.Fragment key={tag}>
            {i > 0 && <span aria-hidden="true">·</span>}
            <span className="text-slate-300">{tag}</span>
          </React.Fragment>
        ))}
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-slate-800/80 pt-12">
          <h2 className="font-display text-2xl font-semibold text-[#F4F6FA] mb-6">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/blog/${item.slug}`}
                className="card-interactive rounded-xl border border-slate-800 bg-[#0D111A] p-6 space-y-2 hover:border-[#3B82F6]/60"
              >
                <div className="text-xs text-slate-400">
                  {item.category} · {item.publishedAt}
                </div>
                <h3 className="font-display text-lg font-semibold text-[#F4F6FA]">{item.title}</h3>
                <p className="text-xs leading-relaxed text-slate-300">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
