import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { Reveal } from '../components/MotionPrimitives';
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
      <div className="grid grid-cols-1 gap-10 border-b border-slate-800/80 pb-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="font-mono text-xs text-[#60A5FA]">
            Capability {service.indexLabel} · {data.siteSettings.companyName}
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
            {service.title}
          </h1>
          <p className="text-lg leading-relaxed text-slate-200">{service.headline}</p>
          <p className="text-sm leading-relaxed text-slate-300 max-w-2xl">{service.intro}</p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="#service-enquiry"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3B82F6] transition-colors"
            >
              <span>Request {service.shortTitle}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500 transition-colors"
            >
              View Related Builds
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-800">
            <SafeImage
              src="/src/assets/images/service_custom_software_1797485515349.jpg"
              alt={`${service.title} engineering environment`}
              aspectClass="aspect-[4/3]"
              loading="eager"
            />
          </div>
        </div>
      </div>

      {/* Problems Addressed & Benefits */}
      <div className="grid grid-cols-1 gap-8 border-b border-slate-800/80 py-14 lg:grid-cols-2">
        <Reveal className="rounded-xl border border-slate-800/90 bg-[#0D111A] p-7 space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">
            Operational Problems Addressed
          </h2>
          <ul className="space-y-3 text-sm text-slate-300">
            {service.problemsAddressed.map((problem) => (
              <li key={problem} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-500 shrink-0" aria-hidden="true" />
                <span>{problem}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delayMs={80} className="rounded-xl border border-slate-800/90 bg-[#0D111A] p-7 space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">
            Direct Business Benefits
          </h2>
          <ul className="space-y-3 text-sm text-slate-300">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <Check className="h-4 w-4 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Core Features */}
      <div className="border-b border-slate-800/80 py-14">
        <h2 className="font-display text-2xl font-semibold text-[#F4F6FA] mb-8">
          Engineering Capabilities & Features
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {service.features.map((feat, idx) => (
            <Reveal key={feat.title} delayMs={idx * 60}>
              <div className="h-full rounded-xl border border-slate-800/80 bg-[#0D111A] p-6 space-y-2">
                <h3 className="font-display text-lg font-semibold text-[#F4F6FA]">{feat.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{feat.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Use Cases & Technology Stack */}
      <div className="grid grid-cols-1 gap-8 border-b border-slate-800/80 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          <h2 className="font-display text-2xl font-semibold text-[#F4F6FA]">Typical Use Cases</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {service.useCases.map((uc) => (
              <div key={uc} className="rounded-lg border border-slate-800/80 bg-[#0D111A] p-4 text-sm text-slate-200">
                {uc}
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 space-y-5">
          <h2 className="font-display text-2xl font-semibold text-[#F4F6FA]">Technology Stack</h2>
          <div className="rounded-xl border border-slate-800/80 bg-[#0D111A] p-6">
            <ul className="grid grid-cols-2 gap-3 text-sm text-slate-200 font-mono">
              {service.techStack.map((tech) => (
                <li key={tech} className="border-b border-slate-800/60 pb-2">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Development Workflow */}
      <div className="border-b border-slate-800/80 py-14">
        <h2 className="font-display text-2xl font-semibold text-[#F4F6FA] mb-8">
          Delivery Workflow
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.workflow.map((step) => (
            <div key={step.step} className="rounded-xl border border-slate-800/80 bg-[#0D111A] p-6 space-y-2.5">
              <div className="font-mono text-xs text-[#60A5FA]">{step.step}</div>
              <h3 className="font-display text-base font-semibold text-[#F4F6FA]">{step.title}</h3>
              <p className="text-xs leading-relaxed text-slate-300">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <div className="border-b border-slate-800/80 py-14">
          <h2 className="font-display text-2xl font-semibold text-[#F4F6FA] mb-8">
            Related Projects & Architectures
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedProjects.map((proj) => (
              <Link
                key={proj.id}
                to={`/projects/${proj.slug}`}
                className="card-interactive group flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0D111A] hover:border-[#3B82F6]/60"
              >
                <SafeImage src={proj.imageUrl} alt={proj.title} aspectClass="aspect-[16/9]" />
                <div className="p-6 space-y-2">
                  <div className="text-xs text-slate-400">
                    {proj.category} · {proj.engagementType}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#F4F6FA] group-hover:text-[#60A5FA]">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-slate-300">{proj.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Service FAQs */}
      {service.faqs.length > 0 && (
        <div className="border-b border-slate-800/80 py-14 max-w-4xl">
          <h2 className="font-display text-2xl font-semibold text-[#F4F6FA] mb-6">
            {service.shortTitle} Questions
          </h2>
          <FaqAccordion items={service.faqs} />
        </div>
      )}

      {/* Service Enquiry CTA */}
      <div id="service-enquiry" className="pt-14">
        <ContactFormSection defaultService={service.title} />
      </div>
    </div>
  );
}
