import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { Reveal } from '../components/MotionPrimitives';
import { DataRetryNotice, SkeletonLine } from '../components/Skeletons';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function FaqPage() {
  const { data, loadingFromRtdb, errorFromRtdb, retrySync } = useSiteData();
  const [category, setCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(data.faqs.map((f) => f.category)))],
    [data.faqs]
  );

  const filtered = useMemo(
    () => data.faqs.filter((f) => category === 'All' || f.category === category),
    [data.faqs, category]
  );

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: filtered.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Frequently Asked Questions | 52 Tech Solutions"
        description="Answers on custom software ownership, project timelines, multilingual builds, Firebase security, and contacting 52 Tech Solutions."
        jsonLd={faqSchema}
      />

      <Breadcrumbs items={[{ label: 'FAQ' }]} />

      <div className="space-y-4 animate-title-reveal">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="text-base leading-relaxed text-zinc-600">
          Clear answers about our engineering process, ownership terms, security architecture, and support.
        </p>
      </div>

      <div className="mt-8 mb-8 flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 border border-slate-200 w-fit">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap ${
              category === cat ? 'bg-cta text-white shadow-xs' : 'text-zinc-600 hover:text-ink'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {errorFromRtdb && (
        <DataRetryNotice
          message="Could not sync FAQs from Firebase Realtime Database. Showing verified local Q&A."
          onRetry={retrySync}
        />
      )}

      {loadingFromRtdb ? (
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="py-5 space-y-2.5">
              <SkeletonLine className="h-5 w-3/4" />
              <SkeletonLine className="h-4 w-full" />
              <SkeletonLine className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      ) : (
        <Reveal variant="up">
          <FaqAccordion items={filtered} />
        </Reveal>
      )}

      <Reveal variant="up" delayMs={60}>
        <div className="mt-12 rounded-xl border border-slate-200 bg-surface p-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-zinc-600">
            Have a technical question not covered here?
          </div>
          <Link
            to="/contact"
            className="btn-premium group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-cta px-4 py-2 text-xs font-semibold text-white hover:bg-cta-hover whitespace-nowrap"
          >
            <span>Contact Engineering Team</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
