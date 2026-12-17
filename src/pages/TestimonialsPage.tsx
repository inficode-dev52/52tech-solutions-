import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function TestimonialsPage() {
  const { data } = useSiteData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Client Testimonials & Feedback | 52 Tech Solutions"
        description="Read verified engagement feedback and technical perspectives from teams working with 52 Tech Solutions."
      />

      <Breadcrumbs items={[{ label: 'Testimonials' }]} />

      <div className="max-w-3xl space-y-4 border-b border-slate-800/80 pb-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
          Client & Partner Feedback
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Direct operational feedback from regional businesses and engineering collaborations. We never publish fabricated ratings or invented review counts.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {data.testimonials.map((item, idx) => (
          <Reveal key={item.id} delayMs={idx * 70}>
            <blockquote className="flex h-full flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0D111A] p-7 space-y-6">
              <div className="space-y-3">
                <div className="text-xs text-slate-400">
                  {item.projectContext} · {item.verifiedType}
                </div>
                <p className="text-sm leading-relaxed text-slate-200">“{item.quote}”</p>
              </div>
              <footer className="border-t border-slate-800/80 pt-4">
                <div className="text-sm font-semibold text-[#F4F6FA]">{item.authorName}</div>
                <div className="text-xs text-slate-400">
                  {item.role} · {item.organization}
                </div>
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 rounded-xl border border-slate-800 bg-[#0D111A] p-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">
            Start your own build with 52 Tech Solutions
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Let us know what operational problem you are solving.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3B82F6] whitespace-nowrap"
        >
          <span>Start a Project</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
