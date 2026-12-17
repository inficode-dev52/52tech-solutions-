import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal, TiltCard } from '../components/MotionPrimitives';
import { DataRetryNotice, SkeletonLine } from '../components/Skeletons';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function TechnologiesPage() {
  const { data, loadingFromRtdb, errorFromRtdb, retrySync } = useSiteData();
  const categories = Array.from(new Set(data.technologies.map((t) => t.category)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Technologies & Stack | 52 Tech Solutions"
        description="Explore the core languages, frameworks, databases, and edge cloud runtimes used by 52 Tech Solutions."
      />

      <Breadcrumbs items={[{ label: 'Technologies' }]} />

      <div className="max-w-3xl space-y-4 border-b border-slate-200 pb-10 animate-title-reveal">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Technology Stack
        </h1>
        <p className="text-base leading-relaxed text-zinc-600">
          We choose proven, strongly typed runtimes that maximize speed, maintainability, and predictable cloud cost—without fragile hype dependencies.
        </p>
      </div>

      {errorFromRtdb && (
        <div className="mt-8">
          <DataRetryNotice
            message="Could not sync technology stack from Firebase Realtime Database. Showing baseline stack list."
            onRetry={retrySync}
          />
        </div>
      )}

      {loadingFromRtdb ? (
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="rounded-xl border border-slate-200 bg-surface p-6 space-y-3">
              <SkeletonLine className="h-5 w-1/2" />
              <SkeletonLine className="h-4 w-full" />
              <SkeletonLine className="h-4 w-4/5" />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-12 space-y-12">
          {categories.map((category) => {
            const items = data.technologies.filter((t) => t.category === category);
            return (
              <section key={category} className="space-y-5">
                <Reveal variant="left">
                  <h2 className="font-display text-2xl font-semibold text-ink">{category}</h2>
                </Reveal>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((tech, idx) => (
                    <Reveal key={tech.id} variant="scale" delayMs={idx * 45}>
                      <TiltCard maxTilt={2.5} className="h-full rounded-xl">
                        <div className="card-interactive h-full rounded-xl border border-slate-200 bg-surface p-6 space-y-2 hover:bg-canvas hover:border-accent/60">
                          <h3 className="font-display text-lg font-semibold text-ink">
                            {tech.name}
                          </h3>
                          <p className="text-sm leading-relaxed text-zinc-600">{tech.purpose}</p>
                        </div>
                      </TiltCard>
                    </Reveal>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      <Reveal variant="up" delayMs={60}>
        <div className="mt-16 rounded-xl border border-slate-200 bg-surface p-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">
              Planning a specific stack or integration?
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              Let us evaluate your architecture and compatibility requirements.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn-premium group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cta px-5 py-2.5 text-sm font-semibold text-white hover:bg-cta-hover whitespace-nowrap"
          >
            <span>Discuss Architecture</span>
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
