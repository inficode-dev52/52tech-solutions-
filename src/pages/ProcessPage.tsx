import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function ProcessPage() {
  const { data } = useSiteData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Development Process | 52 Tech Solutions"
        description="See how 52 Tech Solutions takes software from discovery and database architecture through iterative builds, QA, and Cloudflare rollout."
      />

      <Breadcrumbs items={[{ label: 'Development Process' }]} />

      <div className="max-w-3xl space-y-4 border-b border-slate-800/80 pb-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
          Development Process
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Every build follows a disciplined five-stage sequence designed to eliminate surprises, validate security rules early, and ship clean production software.
        </p>
      </div>

      <div className="mt-12 divide-y divide-slate-800/80 border-b border-slate-800/80">
        {data.process.map((phase, idx) => (
          <Reveal key={phase.id} delayMs={idx * 60} className="py-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-3 font-mono text-xs text-[#60A5FA]">
                  <span>Phase {phase.stepNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-400">{phase.durationNote}</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#F4F6FA]">
                  {phase.title}
                </h2>
              </div>

              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {phase.summary}
                </p>
              </div>

              <div className="lg:col-span-3">
                <div className="text-xs font-semibold text-slate-400 mb-3">Key Deliverables</div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {phase.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#3B82F6] mt-0.5" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-800 bg-[#0D111A] p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">
            Ready to start Phase 01?
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Share your requirements and receive an initial architecture plan.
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
