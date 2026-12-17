import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, ExternalLink, Play } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { isSafeHttpsUrl } from '../lib/firebase';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useSiteData();

  const project = data.projects.find((p) => p.slug === slug);
  if (!project) {
    return <NotFoundPage />;
  }

  const related = data.projects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title={project.seoTitle}
        description={project.seoDescription}
        ogImage={project.imageUrl}
      />

      <Breadcrumbs
        items={[
          { label: 'Projects', to: '/projects' },
          { label: project.title },
        ]}
      />

      <div className="max-w-4xl space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.engagementType}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">{project.year}</span>
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
          {project.title}
        </h1>
        <p className="text-lg leading-relaxed text-slate-300">{project.subtitle}</p>

        {(isSafeHttpsUrl(project.liveDemoUrl) || isSafeHttpsUrl(project.videoUrl)) && (
          <div className="flex flex-wrap gap-3 pt-2">
            {isSafeHttpsUrl(project.liveDemoUrl) && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3B82F6]"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {isSafeHttpsUrl(project.videoUrl) && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Watch Walkthrough Video</span>
              </a>
            )}
          </div>
        )}
      </div>

      <div className="mt-10 overflow-hidden rounded-xl border border-slate-800">
        <SafeImage
          src={project.imageUrl}
          alt={project.title}
          aspectClass="aspect-[16/9]"
          loading="eager"
        />
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-10">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#F4F6FA]">Project Overview</h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{project.overview}</p>
          </section>

          <section className="space-y-3 border-t border-slate-800/80 pt-8">
            <h2 className="font-display text-2xl font-semibold text-[#F4F6FA]">Engineering Challenge</h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{project.challenge}</p>
          </section>

          <section className="space-y-3 border-t border-slate-800/80 pt-8">
            <h2 className="font-display text-2xl font-semibold text-[#F4F6FA]">Architecture & Solution</h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{project.architectureSolution}</p>
          </section>

          {project.screenshots.length > 1 && (
            <section className="space-y-4 border-t border-slate-800/80 pt-8">
              <h2 className="font-display text-2xl font-semibold text-[#F4F6FA]">Visual Gallery</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.screenshots.map((shot, i) => (
                  <div key={shot} className="overflow-hidden rounded-xl border border-slate-800">
                    <SafeImage
                      src={shot}
                      alt={`${project.title} screenshot ${i + 1}`}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-xl border border-slate-800 bg-[#0D111A] p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#F4F6FA]">Key Features</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D111A] p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#F4F6FA]">Technologies Used</h2>
            <ul className="space-y-2 text-xs font-mono text-slate-300">
              {project.technologies.map((tech) => (
                <li key={tech} className="border-b border-slate-800/70 pb-1.5">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D111A] p-6 space-y-3">
            <h2 className="font-display text-base font-semibold text-[#F4F6FA]">
              Need a similar system?
            </h2>
            <p className="text-xs leading-relaxed text-slate-400">
              Discuss your requirements directly with our engineering team.
            </p>
            <Link
              to="/contact"
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3B82F6]"
            >
              <span>Request Architecture Call</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <div className="mt-20 border-t border-slate-800/80 pt-14">
          <h2 className="font-display text-2xl font-semibold text-[#F4F6FA] mb-8">
            More Builds & Architectures
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/projects/${item.slug}`}
                className="card-interactive flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0D111A] hover:border-[#3B82F6]/60"
              >
                <SafeImage src={item.imageUrl} alt={item.title} aspectClass="aspect-[16/9]" />
                <div className="p-6 space-y-2">
                  <div className="text-xs text-slate-400">{item.category} · {item.engagementType}</div>
                  <h3 className="font-display text-lg font-semibold text-[#F4F6FA]">{item.title}</h3>
                  <p className="text-sm text-slate-300">{item.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
