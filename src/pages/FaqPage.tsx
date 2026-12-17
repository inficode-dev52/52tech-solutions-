import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function FaqPage() {
  const { data } = useSiteData();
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

      <div className="space-y-4">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Clear answers about our engineering process, ownership terms, security architecture, and support.
        </p>
      </div>

      <div className="mt-8 mb-8 flex flex-wrap items-center gap-1 rounded-lg bg-[#0D111A] p-1 border border-slate-800 w-fit">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              category === cat ? 'bg-[#2563EB] text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <FaqAccordion items={filtered} />

      <div className="mt-12 rounded-xl border border-slate-800 bg-[#0D111A] p-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-slate-300">
          Have a technical question not covered here?
        </div>
        <Link
          to="/contact"
          className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3B82F6] whitespace-nowrap"
        >
          Contact Engineering Team
        </Link>
      </div>
    </div>
  );
}
