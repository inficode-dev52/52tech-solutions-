import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function TechnologiesPage() {
  const { data } = useSiteData();
  const categories = Array.from(new Set(data.technologies.map((t) => t.category)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Technologies & Stack | 52 Tech Solutions"
        description="Explore the core languages, frameworks, databases, and edge cloud runtimes used by 52 Tech Solutions."
      />

      <Breadcrumbs items={[{ label: 'Technologies' }]} />

      <div className="max-w-3xl space-y-4 border-b border-slate-800/80 pb-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
          Technology Stack
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          We choose proven, strongly typed runtimes that maximize speed, maintainability, and predictable cloud cost—without fragile hype dependencies.
        </p>
      </div>

      <div className="mt-12 space-y-12">
        {categories.map((category) => {
          const items = data.technologies.filter((t) => t.category === category);
          return (
            <section key={category} className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#F4F6FA]">{category}</h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((tech, idx) => (
                  <Reveal key={tech.id} delayMs={idx * 50}>
                    <div className="h-full rounded-xl border border-slate-800/90 bg-[#0D111A] p-6 space-y-2">
                      <h3 className="font-display text-lg font-semibold text-[#F4F6FA]">
                        {tech.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-300">{tech.purpose}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-16 rounded-xl border border-slate-800 bg-[#0D111A] p-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">
            Planning a specific stack or integration?
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Let us evaluate your architecture and compatibility requirements.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3B82F6] whitespace-nowrap"
        >
          <span>Discuss Architecture</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
