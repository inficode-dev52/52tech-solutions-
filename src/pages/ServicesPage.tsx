import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function ServicesPage() {
  const { data } = useSiteData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Software & Digital Services | 52 Tech Solutions"
        description="Explore Custom Software Development, Website Development, Android App Development, AI & Automation, Cloud Solutions, and Billing & Inventory Software."
      />

      <Breadcrumbs items={[{ label: 'Services' }]} />

      <div className="max-w-3xl space-y-4 border-b border-slate-800/80 pb-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
          Software Engineering Services
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Every engagement is structured around concrete business workflows, maintainable codebases, and verifiable security. Select a practice area below to inspect architecture, stack, and workflow details.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {data.services.map((svc, idx) => (
          <Reveal key={svc.id} delayMs={idx * 60}>
            <Link
              to={svc.route}
              className="card-interactive group flex h-full flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0D111A] p-8 hover:border-[#3B82F6]/60"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-[#60A5FA]">{svc.indexLabel}.</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-[#60A5FA]" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#F4F6FA]">
                  {svc.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">{svc.summary}</p>
              </div>

              <div className="mt-6 space-y-4 border-t border-slate-800/80 pt-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  {svc.techStack.map((tech, i) => (
                    <React.Fragment key={tech}>
                      {i > 0 && <span aria-hidden="true">·</span>}
                      <span>{tech}</span>
                    </React.Fragment>
                  ))}
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#60A5FA]">
                  <span>View Service Specification</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
