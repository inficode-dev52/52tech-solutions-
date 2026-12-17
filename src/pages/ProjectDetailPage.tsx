import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, ExternalLink, Play } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal, TiltCard } from '../components/MotionPrimitives';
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

      <div className="max-w-4xl space-y-4 animate-title-reveal">
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.engagementType}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">{project.year}</span>
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {project.title}
        </h1>
        <p className="text-lg leading-relaxed text-zinc-600">{project.subtitle}</p>

        {(isSafeHttpsUrl(project.liveDemoUrl) || isSafeHttpsUrl(project.videoUrl)) && (
          <div className="flex flex-wrap gap-3 pt-2">
            {isSafeHttpsUrl(project.liveDemoUrl) && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-cta px-4 py-2 text-xs font-semibold text-white hover:bg-cta-hover"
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
                className="btn-premium inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-slate-400"
              >
                <Play className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Watch Walkthrough Video</span>
              </a>
            )}
          </div>
        )}
      </div>

      <Reveal variant="mask" delayMs={60} className="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
        <SafeImage
          src={project.imageUrl}
          alt={project.title}
          aspectClass="aspect-[16/9]"
          loading="eager"
        />
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-10">
          <Reveal variant="left" className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-ink">Project Overview</h2>
            <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">{project.overview}</p>
          </Reveal>

          <Reveal variant="left" delayMs={60} className="space-y-3 border-t border-slate-200 pt-8">
            <h2 className="font-display text-2xl font-semibold text-ink">Engineering Challenge</h2>
            <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">{project.challenge}</p>
          </Reveal>

          <Reveal variant="left" delayMs={80} className="space-y-3 border-t border-slate-200 pt-8">
            <h2 className="font-display text-2xl font-semibold text-ink">Architecture & Solution</h2>
            <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">{project.architectureSolution}</p>
          </Reveal>

          {project.screenshots.length > 1 && (
            <Reveal variant="up" className="space-y-4 border-t border-slate-200 pt-8">
              <h2 className="font-display text-2xl font-semibold text-ink">Visual Gallery</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.screenshots.map((shot, i) => (
                  <Reveal key={shot} variant="mask" delayMs={i * 70}>
                    <div className="overflow-hidden rounded-xl border border-slate-200">
                      <SafeImage
                        src={shot}
                        alt={`${project.title} screenshot ${i + 1}`}
                        aspectClass="aspect-[4/3]"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          )}
        </div>

        <Reveal variant="right" delayMs={60} className="lg:col-span-4 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-surface p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-ink">Key Features</h2>
            <ul className="space-y-2.5 text-sm text-zinc-700">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-surface p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-ink">Technologies Used</h2>
            <ul className="space-y-2 text-xs font-mono text-zinc-700">
              {project.technologies.map((tech) => (
                <li key={tech} className="border-b border-slate-200 pb-1.5">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-surface p-6 space-y-3">
            <h2 className="font-display text-base font-semibold text-ink">
              Need a similar system?
            </h2>
            <p className="text-xs leading-relaxed text-zinc-600">
              Discuss your requirements directly with our engineering team.
            </p>
            <Link
              to="/contact"
              className="btn-premium group inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-cta px-4 py-2 text-xs font-semibold text-white hover:bg-cta-hover"
            >
              <span>Request Architecture Call</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>

      {related.length > 0 && (
        <div className="mt-20 border-t border-slate-200 pt-14">
          <Reveal variant="left">
            <h2 className="font-display text-2xl font-semibold text-ink mb-8">
              More Builds & Architectures
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((item, idx) => (
              <Reveal key={item.id} variant="scale" delayMs={idx * 70}>
                <TiltCard maxTilt={3} className="h-full rounded-xl">
                  <Link
                    to={`/projects/${item.slug}`}
                    className="card-interactive group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-canvas hover:border-accent/70"
                  >
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.title}
                      aspectClass="aspect-[16/9]"
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="p-6 space-y-2">
                      <div className="text-xs text-zinc-500">{item.category} · {item.engagementType}</div>
                      <h3 className="font-display text-lg font-semibold text-ink group-hover:text-brand transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-600">{item.subtitle}</p>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
