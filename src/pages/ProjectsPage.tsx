import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal, TiltCard } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { DataRetryNotice, ProjectCardSkeleton } from '../components/Skeletons';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function ProjectsPage() {
  const { data, loadingFromRtdb, errorFromRtdb, retrySync } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(data.projects.map((p) => p.category)));
    return ['All', ...cats];
  }, [data.projects]);

  const filtered = useMemo(() => {
    return data.projects.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        (p.technologies ?? []).some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [data.projects, selectedCategory, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Projects & Reference Architectures | 52 Tech Solutions"
        description="Explore production software builds and concept architectures across GST billing, Android apps, AI automation, and web platforms."
      />

      <Breadcrumbs items={[{ label: 'Projects' }]} />

      <div className="max-w-3xl space-y-4 animate-title-reveal">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Projects & Architectures
        </h1>
        <p className="text-base leading-relaxed text-zinc-600">
          Production software deployments and transparent reference builds. Each entry clearly identifies whether it is a live production build or an engineering reference architecture.
        </p>
      </div>

      {/* Category Filter & Search Bar */}
      <div className="mt-10 flex flex-col gap-4 border-y border-slate-200 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 border border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-cta text-white shadow-xs'
                  : 'text-zinc-600 hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or stack..."
            aria-label="Search projects"
            className="w-full min-h-[40px] rounded-lg border border-slate-300 bg-canvas pl-9 pr-3 text-xs text-ink placeholder:text-zinc-400 focus:border-accent focus:outline-none transition-colors"
          />
        </div>
      </div>

      {errorFromRtdb && (
        <div className="mt-8">
          <DataRetryNotice
            message="Unable to sync live project updates right now. Displaying local repository records."
            onRetry={retrySync}
          />
        </div>
      )}

      {loadingFromRtdb ? (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, idx) => (
            <ProjectCardSkeleton key={idx} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="animate-modal-in mt-12 rounded-xl border border-slate-200 bg-surface p-10 text-center space-y-4">
          <p className="text-sm text-zinc-600">No projects matched your current filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="btn-premium inline-flex min-h-[38px] items-center rounded-lg border border-slate-300 bg-canvas px-4 py-1.5 text-xs font-semibold text-brand hover:border-cta"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} variant="mask" delayMs={idx * 60}>
              <TiltCard maxTilt={3} className="h-full rounded-xl">
                <Link
                  to={`/projects/${project.slug}`}
                  className="card-interactive group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-canvas hover:border-accent/70"
                >
                  <div className="overflow-hidden border-b border-slate-200">
                    <SafeImage
                      src={project.imageUrl}
                      alt={project.title}
                      aspectClass="aspect-[16/10]"
                      className="transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.engagementType}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{project.year}</span>
                      </div>
                      <h2 className="font-display text-2xl font-semibold text-ink group-hover:text-brand transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-zinc-600">{project.overview}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 font-mono">
                        {(project.technologies ?? []).slice(0, 4).map((tech, i) => (
                          <React.Fragment key={tech}>
                            {i > 0 && <span aria-hidden="true">/</span>}
                            <span>{tech}</span>
                          </React.Fragment>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                        <span>Inspect</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
