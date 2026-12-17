import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal, TiltCard } from '../components/MotionPrimitives';
import { DataRetryNotice, ServiceCardSkeleton } from '../components/Skeletons';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function ServicesPage() {
  const { data, loadingFromRtdb, errorFromRtdb, retrySync } = useSiteData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Software & Digital Services | 52 Tech Solutions"
        description="Explore Custom Software Development, Website Development, Android App Development, AI & Automation, Cloud Solutions, and Billing & Inventory Software."
      />

      <Breadcrumbs items={[{ label: 'Services' }]} />

      <div className="max-w-3xl space-y-4 border-b border-slate-200 pb-10 animate-title-reveal">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Software Engineering Services
        </h1>
        <p className="text-base leading-relaxed text-zinc-600">
          Every engagement is structured around concrete business workflows, maintainable codebases, and verifiable security. Select a practice area below to inspect architecture, stack, and workflow details.
        </p>
      </div>

      {errorFromRtdb && (
        <div className="mt-8">
          <DataRetryNotice
            message="Could not refresh services from Firebase Realtime Database. Displaying cached studio definitions."
            onRetry={retrySync}
          />
        </div>
      )}

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {loadingFromRtdb
          ? Array.from({ length: 6 }).map((_, idx) => <ServiceCardSkeleton key={idx} />)
          : data.services.map((svc, idx) => (
              <Reveal key={svc.id} variant="scale" delayMs={idx * 60}>
                <TiltCard maxTilt={3} className="h-full rounded-xl">
                  <Link
                    to={svc.route}
                    className="card-interactive group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-surface p-8 hover:border-accent/70 hover:bg-canvas"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span className="font-mono font-semibold text-brand">{svc.indexLabel}.</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </div>
                      <h2 className="font-display text-2xl font-semibold text-ink">
                        {svc.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-zinc-600">{svc.summary}</p>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-slate-200 pt-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                        {(svc.techStack ?? []).map((tech, i) => (
                          <React.Fragment key={tech}>
                            {i > 0 && <span aria-hidden="true">·</span>}
                            <span>{tech}</span>
                          </React.Fragment>
                        ))}
                      </div>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand">
                        <span>View Service Specification</span>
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
    </div>
  );
}
