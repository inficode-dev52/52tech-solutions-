import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { Reveal, TiltCard } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { ContactFormSection } from '../components/ContactFormSection';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useSiteData();

  const service = data.services.find((s) => s.slug === slug);
  if (!service) {
    return <NotFoundPage />;
  }

  const relatedProjects = data.projects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.seoDescription,
    provider: {
      '@type': 'Organization',
      name: data.siteSettings.companyName,
      email: data.siteSettings.email,
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        jsonLd={jsonLd}
      />

      <Breadcrumbs
        items={[
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
      />

      {/* Unique Service Hero */}
      <div className="grid grid-cols-1 gap-10 border-b border-slate-200 pb-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-5 animate-title-reveal">
          <div className="font-mono text-xs font-semibold text-brand">
            Capability {service.indexLabel} · {data.siteSettings.companyName}
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {service.title}
          </h1>
          <p className="text-lg leading-relaxed text-zinc-700">{service.headline}</p>
          <p className="text-sm leading-relaxed text-zinc-600 max-w-2xl">{service.intro}</p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="#service-enquiry"
              className="btn-premium group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cta px-5 py-2.5 text-sm font-semibold text-white hover:bg-cta-hover"
            >
              <span>Request {service.shortTitle}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <Link
              to="/projects"
              className="btn-premium inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:border-slate-400"
            >
              View Related Builds
            </Link>
          </div>
        </div>

        <Reveal variant="mask" delayMs={80} className="lg:col-span-5">
          <div className="glass h-full rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-brand">{service.indexLabel}</span>
              <span className="text-xs text-zinc-500">{service.shortTitle}</span>
            </div>
            <p className="mt-4 font-display text-xl font-semibold leading-snug text-ink">{service.headline}</p>
            <div className="hairline-copper my-6" aria-hidden="true" />
            <div className="flex flex-wrap gap-2">
              {(service.techStack ?? []).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-300 bg-white/[0.03] px-3 py-1 text-xs text-zinc-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Problems Addressed & Benefits */}
      <div className="grid grid-cols-1 gap-8 border-b border-slate-200 py-14 lg:grid-cols-2">
        <Reveal variant="left" className="rounded-xl border border-slate-200 bg-surface p-7 space-y-4">
          <h2 className="font-display text-xl font-semibold text-ink">
            Operational Problems Addressed
          </h2>
          <ul className="space-y-3 text-sm text-zinc-700">
            {service.problemsAddressed.map((problem) => (
              <li key={problem} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-zinc-400 shrink-0" aria-hidden="true" />
                <span>{problem}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal variant="right" delayMs={70} className="rounded-xl border border-slate-200 bg-surface p-7 space-y-4">
          <h2 className="font-display text-xl font-semibold text-ink">
            Direct Business Benefits
          </h2>
          <ul className="space-y-3 text-sm text-zinc-700">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Core Features */}
      <div className="border-b border-slate-200 py-14">
        <Reveal variant="left">
          <h2 className="font-display text-2xl font-semibold text-ink mb-8">
            Engineering Capabilities & Features
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {service.features.map((feat, idx) => (
            <Reveal key={feat.title} variant="scale" delayMs={idx * 55}>
              <TiltCard maxTilt={2.5} className="h-full rounded-xl">
                <div className="card-interactive h-full rounded-xl border border-slate-200 bg-canvas p-6 space-y-2 hover:border-accent/60">
                  <h3 className="font-display text-lg font-semibold text-ink">{feat.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-600">{feat.detail}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Use Cases & Technology Stack */}
      <div className="grid grid-cols-1 gap-8 border-b border-slate-200 py-14 lg:grid-cols-12">
        <Reveal variant="left" className="lg:col-span-7 space-y-5">
          <h2 className="font-display text-2xl font-semibold text-ink">Typical Use Cases</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {service.useCases.map((uc) => (
              <div key={uc} className="rounded-lg border border-slate-200 bg-surface p-4 text-sm text-zinc-700">
                {uc}
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal variant="right" delayMs={60} className="lg:col-span-5 space-y-5">
          <h2 className="font-display text-2xl font-semibold text-ink">Technology Stack</h2>
          <div className="rounded-xl border border-slate-200 bg-surface p-6">
            <ul className="grid grid-cols-2 gap-3 text-sm text-zinc-700 font-mono">
              {service.techStack.map((tech) => (
                <li key={tech} className="border-b border-slate-200 pb-2">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* Development Workflow */}
      <div className="border-b border-slate-200 py-14">
        <Reveal variant="up">
          <h2 className="font-display text-2xl font-semibold text-ink mb-8">
            Delivery Workflow
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.workflow.map((step, idx) => (
            <Reveal key={step.step} variant="scale" delayMs={idx * 60}>
              <div className="card-interactive h-full rounded-xl border border-slate-200 bg-surface p-6 space-y-2.5 hover:bg-canvas hover:border-accent/50">
                <div className="font-mono text-xs font-semibold text-brand">{step.step}</div>
                <h3 className="font-display text-base font-semibold text-ink">{step.title}</h3>
                <p className="text-xs leading-relaxed text-zinc-600">{step.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <div className="border-b border-slate-200 py-14">
          <Reveal variant="left">
            <h2 className="font-display text-2xl font-semibold text-ink mb-8">
              Related Projects & Architectures
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedProjects.map((proj, idx) => (
              <Reveal key={proj.id} variant="mask" delayMs={idx * 70}>
                <TiltCard maxTilt={3} className="h-full rounded-xl">
                  <Link
                    to={`/projects/${proj.slug}`}
                    className="card-interactive group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-canvas hover:border-accent/70"
                  >
                    <SafeImage
                      src={proj.imageUrl}
                      alt={proj.title}
                      aspectClass="aspect-[16/9]"
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="p-6 space-y-2">
                      <div className="text-xs text-zinc-500">
                        {proj.category} · {proj.engagementType}
                      </div>
                      <h3 className="font-display text-lg font-semibold text-ink group-hover:text-brand transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-zinc-600">{proj.subtitle}</p>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {/* Service FAQs */}
      {service.faqs.length > 0 && (
        <Reveal variant="up" className="border-b border-slate-200 py-14 max-w-4xl">
          <h2 className="font-display text-2xl font-semibold text-ink mb-6">
            {service.shortTitle} Questions
          </h2>
          <FaqAccordion items={service.faqs} />
        </Reveal>
      )}

      {/* Service Enquiry CTA */}
      <Reveal variant="mask">
        <div id="service-enquiry" className="pt-14">
          <ContactFormSection defaultService={service.title} />
        </div>
      </Reveal>
    </div>
  );
}
