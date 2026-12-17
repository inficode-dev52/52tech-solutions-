import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function ProjectsPage() {
  const { data } = useSiteData();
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
        p.technologies.some((t) => t.toLowerCase().includes(q));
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

      <div className="max-w-3xl space-y-4">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
          Projects & Architectures
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Production software deployments and transparent reference builds. Each entry clearly identifies whether it is a live production build or an engineering reference architecture.
        </p>
      </div>

      {/* Category Filter & Search Bar */}
      <div className="mt-10 flex flex-col gap-4 border-y border-slate-800/80 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#0D111A] p-1 border border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or stack..."
            aria-label="Search projects"
            className="w-full min-h-[40px] rounded-lg border border-slate-800 bg-[#0D111A] pl-9 pr-3 text-xs text-[#F4F6FA] placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-xl border border-slate-800 bg-[#0D111A] p-10 text-center space-y-3">
          <p className="text-sm text-slate-300">No projects matched your current filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="text-xs font-semibold text-[#60A5FA] hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 60}>
              <Link
                to={`/projects/${project.slug}`}
                className="card-interactive group flex h-full flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0D111A] hover:border-[#3B82F6]/60"
              >
                <div className="overflow-hidden border-b border-slate-800/80">
                  <SafeImage
                    src={project.imageUrl}
                    alt={project.title}
                    aspectClass="aspect-[16/10]"
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7 space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.engagementType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{project.year}</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#F4F6FA] group-hover:text-[#60A5FA] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-300">{project.overview}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono">
                      {project.technologies.slice(0, 4).map((tech, i) => (
                        <React.Fragment key={tech}>
                          {i > 0 && <span aria-hidden="true">/</span>}
                          <span>{tech}</span>
                        </React.Fragment>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA]">
                      <span>Inspect</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
