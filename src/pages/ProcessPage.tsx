import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import { DataRetryNotice, SkeletonLine } from '../components/Skeletons';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function ProcessPage() {
  const { data, loadingFromRtdb, errorFromRtdb, retrySync } = useSiteData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Development Process | 52 Tech Solutions"
        description="See how 52 Tech Solutions takes software from discovery and database architecture through iterative builds, QA, and Cloudflare rollout."
      />

      <Breadcrumbs items={[{ label: 'Development Process' }]} />

      <div className="max-w-3xl space-y-4 border-b border-slate-200 pb-10 animate-title-reveal">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Development Process
        </h1>
        <p className="text-base leading-relaxed text-zinc-600">
          Every build follows a disciplined five-stage sequence designed to eliminate surprises, validate security rules early, and ship clean production software.
        </p>
      </div>

      {errorFromRtdb && (
        <div className="mt-8">
          <DataRetryNotice
            message="Could not sync delivery process stages from Firebase Realtime Database."
            onRetry={retrySync}
          />
        </div>
      )}

      {loadingFromRtdb ? (
        <div className="mt-12 space-y-8">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-8 border-b border-slate-200 pb-8 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-3">
                <SkeletonLine className="h-3.5 w-32" />
                <SkeletonLine className="h-6 w-3/4" />
              </div>
              <div className="lg:col-span-5 space-y-2">
                <SkeletonLine className="h-4 w-full" />
                <SkeletonLine className="h-4 w-5/6" />
              </div>
              <div className="lg:col-span-3 space-y-2">
                <SkeletonLine className="h-3.5 w-24" />
                <SkeletonLine className="h-3.5 w-full" />
                <SkeletonLine className="h-3.5 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-12 divide-y divide-slate-200 border-b border-slate-200">
          {data.process.map((phase, idx) => (
            <Reveal
              key={phase.id}
              variant={idx % 2 === 0 ? 'left' : 'right'}
              delayMs={idx * 55}
              className="py-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4 space-y-2">
                  <div className="flex items-center gap-3 font-mono text-xs font-semibold text-brand">
                    <span>Phase {phase.stepNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-zinc-500">{phase.durationNote}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    {phase.title}
                  </h2>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                    {phase.summary}
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <div className="text-xs font-semibold text-zinc-500 mb-3">Key Deliverables</div>
                  <ul className="space-y-2 text-xs text-zinc-700">
                    {(phase.deliverables ?? []).map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-accent mt-0.5" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}

      <Reveal variant="up" delayMs={60}>
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-surface p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">
              Ready to start Phase 01?
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              Share your requirements and receive an initial architecture plan.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn-premium group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cta px-5 py-2.5 text-sm font-semibold text-white hover:bg-cta-hover whitespace-nowrap"
          >
            <span>Start a Project</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
