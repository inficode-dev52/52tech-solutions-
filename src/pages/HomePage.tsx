import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Cloud,
  Code2,
  Gauge,
  Globe,
  Receipt,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import {
  DataRetryNotice,
  ProjectCardSkeleton,
  ServiceCardSkeleton,
} from '../components/Skeletons';
import { ContactFormSection } from '../components/ContactFormSection';
import { SeoHead } from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

const SERVICE_ICONS = [Code2, Globe, Smartphone, Bot, Cloud, Receipt];

const TRUST_POINTS = [
  'You own the full source code',
  'Fast, search-friendly websites',
  'English, Hindi & Marathi support',
];

const WHY_POINTS = [
  {
    icon: Gauge,
    title: 'Fast and lightweight',
    detail:
      'Pages load quickly on any phone, and we keep your running costs low by avoiding heavy tools you do not need.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe by design',
    detail:
      'Your admin panel is kept completely separate from the public website, so private data stays private.',
  },
  {
    icon: Globe,
    title: 'Made for Indian businesses',
    detail:
      'GST-ready billing, apps that work offline in low-network areas, and support in English, Hindi and Marathi.',
  },
  {
    icon: Zap,
    title: 'Easy to find on Google',
    detail:
      'Clean structure and good technical SEO so customers can find you without paying for every click.',
  },
];

export function HomePage() {
  const { t } = useLanguage();
  const { data, loadingFromRtdb, errorFromRtdb, retrySync } = useSiteData();

  const featuredProjects = data.projects.filter((p) => p.featured).slice(0, 3);
  const topServices = data.services.slice(0, 6);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: data.siteSettings.companyName,
    description: t.hero.subtitle,
  };

  return (
    <>
      <SeoHead
        title="52 Tech Solutions — Engineering Tomorrow | Software & Digital Solutions"
        description="52 Tech Solutions builds custom software, high-speed websites, Android applications, AI automation workflows, cloud infrastructure, and billing & inventory systems."
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200">
        <div className="aura-copper pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(60%_70%_at_50%_30%,#000,transparent)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-20 text-center sm:px-6 sm:pb-28 sm:pt-28 lg:px-8">
          <div className="glass mx-auto inline-flex items-center gap-2.5 rounded-full py-1.5 pl-3 pr-4">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <p className="text-xs font-medium text-zinc-700">{t.hero.tagline}</p>
          </div>

          <h1 className="text-metal animate-title-reveal mx-auto mt-8 max-w-4xl font-display text-[clamp(2.5rem,6.4vw,5rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
            {t.hero.headline}
          </h1>

          <p
            className="animate-page-fade mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg"
            style={{ animationDelay: '100ms' }}
          >
            {t.hero.subtitle}
          </p>

          <div
            className="animate-page-fade mt-10 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: '180ms' }}
          >
            <Link
              to="/contact"
              className="btn-premium btn-copper group inline-flex min-h-[50px] items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-white whitespace-nowrap"
            >
              <span>{t.hero.startProject}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/services"
              className="btn-premium glass group inline-flex min-h-[50px] items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-ink whitespace-nowrap hover:border-white/20"
            >
              <span>{t.hero.exploreServices}</span>
              <ArrowUpRight
                className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ul
            className="animate-page-fade mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-zinc-600"
            style={{ animationDelay: '260ms' }}
          >
            {TRUST_POINTS.map((point) => (
              <li key={point} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="border-b border-slate-200 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {errorFromRtdb && (
            <div className="mb-10">
              <DataRetryNotice
                message="Live database synchronization could not complete. Showing verified local baseline records."
                onRetry={retrySync}
              />
            </div>
          )}

          <Reveal variant="up" className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              {t.sections.servicesHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">{t.sections.servicesSub}</p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {loadingFromRtdb
              ? Array.from({ length: 6 }).map((_, idx) => <ServiceCardSkeleton key={idx} />)
              : topServices.map((svc, idx) => {
                  const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                  return (
                    <Reveal key={svc.id} variant="up" delayMs={idx * 50}>
                      <Link
                        to={svc.route}
                        className="card-interactive glass group flex h-full flex-col rounded-2xl p-7"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-accent">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="mt-6 font-display text-xl font-semibold text-ink">{svc.title}</h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{svc.summary}</p>
                        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                          Learn more
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </Reveal>
                  );
                })}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      {(loadingFromRtdb || featuredProjects.length > 0) && (
        <section className="border-b border-slate-200 bg-surface py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal
              variant="up"
              className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
            >
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
                  {t.sections.projectsHeading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-600">{t.sections.projectsSub}</p>
              </div>
              <Link
                to="/projects"
                className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
              >
                <span>All projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {loadingFromRtdb
                ? Array.from({ length: 3 }).map((_, idx) => <ProjectCardSkeleton key={idx} />)
                : featuredProjects.map((project, idx) => (
                    <Reveal key={project.id} variant="up" delayMs={idx * 70}>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="card-interactive glass group flex h-full flex-col overflow-hidden rounded-2xl"
                      >
                        <div className="overflow-hidden border-b border-white/[0.07]">
                          <SafeImage
                            src={project.imageUrl}
                            alt={`${project.title} preview`}
                            aspectClass="aspect-[16/10]"
                            className="transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-6">
                          <p className="text-xs text-zinc-500">
                            {project.category} · {project.year}
                          </p>
                          <h3 className="mt-2 font-display text-lg font-semibold text-ink transition-colors group-hover:text-brand">
                            {project.title}
                          </h3>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                            {project.subtitle}
                          </p>
                          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                            View case study
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
            </div>
          </div>
        </section>
      )}

      {/* Why choose us */}
      <section className="border-b border-slate-200 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="up" className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              {t.sections.whyHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">{t.sections.whySub}</p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
            {WHY_POINTS.map((item, idx) => (
              <Reveal key={item.title} variant="up" delayMs={idx * 60}>
                <div className="flex items-start gap-5">
                  <span className="glass flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-accent">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{item.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Real client testimonials: only shown once published from the admin portal */}
      {data.testimonials.length > 0 && (
        <section className="border-b border-slate-200 bg-surface py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal variant="up" className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
                {t.sections.testimonialsHeading}
              </h2>
            </Reveal>
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
              {data.testimonials.slice(0, 3).map((item, idx) => (
                <Reveal key={item.id} variant="up" delayMs={idx * 70}>
                  <blockquote className="glass flex h-full flex-col justify-between gap-6 rounded-2xl p-7">
                    <p className="text-sm leading-relaxed text-zinc-700">“{item.quote}”</p>
                    <footer>
                      <div className="text-sm font-semibold text-ink">{item.authorName}</div>
                      <div className="text-xs text-zinc-500">
                        {item.role} · {item.organization}
                      </div>
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="aura-copper pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="hairline-copper absolute inset-x-0 top-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ContactFormSection />
        </div>
      </section>
    </>
  );
}
