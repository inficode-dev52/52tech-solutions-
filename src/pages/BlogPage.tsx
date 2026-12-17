import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal, TiltCard } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { BlogCardSkeleton, DataRetryNotice } from '../components/Skeletons';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function BlogPage() {
  const { data, loadingFromRtdb, errorFromRtdb, retrySync } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(data.blog.map((a) => a.category)))],
    [data.blog]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.blog.filter((article) => {
      const catOk = selectedCategory === 'All' || article.category === selectedCategory;
      const searchOk =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        (article.tags ?? []).some((t) => t.toLowerCase().includes(q));
      return catOk && searchOk;
    });
  }, [data.blog, selectedCategory, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Engineering Insights & Blog | 52 Tech Solutions"
        description="Technical notes on custom software architecture, GST billing ledgers, decoupled Firebase security, and Google technical SEO."
      />

      <Breadcrumbs items={[{ label: 'Insights' }]} />

      <div className="max-w-3xl space-y-4 animate-title-reveal">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Engineering Insights
        </h1>
        <p className="text-base leading-relaxed text-zinc-600">
          Architectural notes, security patterns, and implementation guides written by the 52 Tech Solutions engineering team.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 border-y border-slate-200 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 border border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-cta text-white shadow-xs'
                  : 'text-zinc-600 hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="w-full min-h-[40px] rounded-lg border border-slate-300 bg-canvas pl-9 pr-3 text-xs text-ink placeholder:text-zinc-400 focus:border-accent focus:outline-none transition-colors"
          />
        </div>
      </div>

      {errorFromRtdb && (
        <div className="mt-8">
          <DataRetryNotice
            message="Could not sync latest articles from Firebase Realtime Database. Displaying published local articles."
            onRetry={retrySync}
          />
        </div>
      )}

      {loadingFromRtdb ? (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <BlogCardSkeleton key={idx} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="animate-modal-in mt-12 rounded-xl border border-slate-200 bg-surface p-10 text-center space-y-4">
          <p className="text-sm text-zinc-600">No articles matched your search.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="btn-premium inline-flex min-h-[38px] items-center rounded-lg border border-slate-300 bg-canvas px-4 py-1.5 text-xs font-semibold text-brand hover:border-cta"
          >
            Reset search
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {filtered.map((article, idx) => (
            <Reveal key={article.id} variant="up" delayMs={idx * 65}>
              <TiltCard maxTilt={3} className="h-full rounded-xl">
                <Link
                  to={`/blog/${article.slug}`}
                  className="card-interactive group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-canvas hover:border-accent/70"
                >
                  <div className="overflow-hidden border-b border-slate-200">
                    <SafeImage
                      src={article.featuredImageUrl}
                      alt={article.title}
                      aspectClass="aspect-[4/3]"
                      className="transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{article.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTimeMinutes} min read</span>
                      </div>
                      <h2 className="font-display text-xl font-semibold text-ink group-hover:text-brand transition-colors">
                        {article.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-zinc-600">{article.excerpt}</p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand pt-2">
                      <span>Read Article</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
