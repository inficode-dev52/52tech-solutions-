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
      <div className="font-mono text-xs text-[#60A5FA] mb-3">HTTP 404</div>
      <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
        This page could not be found.
      </h1>
      <p className="mt-4 text-base text-slate-300 max-w-xl">
        The URL you opened may have moved or does not exist. Use the links below to return to our main pages.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3B82F6]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/services"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500"
        >
          Explore Services
        </Link>
        <Link
          to="/contact"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
