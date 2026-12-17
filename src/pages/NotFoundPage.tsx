import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[68vh] max-w-3xl flex-col items-start justify-center px-4 py-20 sm:px-6">
      <SeoHead
        title="Page Not Found (404) | 52 Tech Solutions"
        description="The requested page could not be found on 52 Tech Solutions."
        noindex
      />
      <div className="font-mono text-xs font-semibold text-brand mb-3">HTTP 404</div>
      <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        This page could not be found.
      </h1>
      <p className="mt-4 text-base text-zinc-600 max-w-xl">
        The URL you opened may have moved or does not exist. Use the links below to return to our main pages.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cta px-5 py-2.5 text-sm font-semibold text-white hover:bg-cta-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/services"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:border-slate-400"
        >
          Explore Services
        </Link>
        <Link
          to="/contact"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:border-slate-400"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
