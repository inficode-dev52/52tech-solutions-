import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { HeroScene3D } from '../components/HeroScene3D';
import { Reveal } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { ContactFormSection } from '../components/ContactFormSection';
import { SeoHead } from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import type { SupportedLang } from '../types/cms';

export function HomePage() {
  const { t, lang, setLang } = useLanguage();
  const { data } = useSiteData();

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

      {/* 1 & 2 & 3. Full-Screen Cinematic Hero with Animated 3D Typography & Three.js Visual */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-[#06080D]">
        <div className="bg-architectural-grid absolute inset-0 opacity-60 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20 lg:pb-28">
          {/* Compact Language Switcher Utility Bar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/70 pb-4">
            <p className="font-mono text-xs tracking-wider text-slate-400">
              {t.hero.tagline}
            </p>
            <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0D111A] p-1">
              {(['en', 'hi', 'mr'] as SupportedLang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    lang === code
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {code === 'en' ? 'EN' : code === 'hi' ? 'हिन्दी' : 'मराठी'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-7 animate-title-reveal">
              <div className="space-y-3">
                <div
                  className="font-display text-sm font-semibold tracking-[0.18em] text-[#60A5FA] uppercase"
                  style={{ transform: 'perspective(800px) rotateX(4deg)' }}
                >
                  ENGINEERING TOMORROW.
                </div>
                <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-[#F4F6FA]">
                  {t.hero.headline}
                </h1>
              </div>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/services"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#3B82F6] active:scale-[0.98] whitespace-nowrap"
                >
                  <span>{t.hero.exploreServices}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0D111A] px-6 py-3 text-sm font-semibold text-[#F4F6FA] transition-all duration-150 hover:border-slate-500 active:scale-[0.98] whitespace-nowrap"
                >
                  <span>{t.hero.startProject}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-slate-800/80 bg-[#0A0E16]/80 p-3">
                <HeroScene3D />
              </div>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-slate-800/70 pt-6 text-xs text-slate-400">
            <a
              href="#introduction"
              className="inline-flex items-center gap-2 hover:text-[#F4F6FA] transition-colors"
            >
              <span>{t.hero.scrollPrompt}</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            </a>
            <div className="hidden sm:flex items-center gap-6 font-mono text-xs text-slate-400">
              <span>{data.siteSettings.email}</span>
              <span aria-hidden="true">·</span>
              <span>{data.siteSettings.whatsappNumber}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Company Introduction + Editorial Studio Image */}
      <section id="introduction" className="border-b border-slate-800/80 bg-[#080B12] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-wider text-[#60A5FA] uppercase">
                  {t.sections.introEyebrow}
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl">
                  {t.sections.introHeading}
                </h2>
                <p className="text-base leading-relaxed text-slate-300">
                  {t.sections.introBody}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-slate-800 pt-6 sm:grid-cols-2">
                <div>
                  <div className="text-sm font-semibold text-[#F4F6FA]">Full Source Ownership</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Clean TypeScript, Kotlin, and documented architecture delivered directly to your organization.
                  </p>
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#F4F6FA]">Security-First Separation</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Public web experiences decoupled from administrative control planes and private database records.
                  </p>
                </div>
              </div>

              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-white transition-colors"
                >
                  <span>Read about our engineering approach</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delayMs={100}>
              <div className="h-full overflow-hidden rounded-xl border border-slate-800/80">
                <SafeImage
                  src="/src/assets/images/hero_architecture_studio_1797485514798.jpg"
                  alt="52 Tech Solutions modern software engineering studio environment"
                  aspectClass="h-full min-h-[300px] aspect-[16/10]"
                  loading="eager"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Services Showcase (Asymmetric Bento & Numbered Editorial List) */}
      <section className="border-b border-slate-800/80 bg-[#06080D] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl">
                {t.sections.servicesHeading}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.sections.servicesSub}
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.sections.viewAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topServices.map((svc, idx) => (
              <Reveal
                key={svc.id}
                delayMs={idx * 60}
                className={idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <Link
                  to={svc.route}
                  className="card-interactive group flex h-full flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0D111A] p-7 hover:border-[#3B82F6]/60 hover:bg-[#111723]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-mono">{svc.indexLabel}.</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#F4F6FA] group-hover:text-white">
                      {svc.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">{svc.summary}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                    {svc.techStack.slice(0, 4).map((tech, i) => (
                      <React.Fragment key={tech}>
                        {i > 0 && <span aria-hidden="true">·</span>}
                        <span>{tech}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 10. Featured Projects & Case Studies */}
      <section className="border-b border-slate-800/80 bg-[#080B12] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl">
                {t.sections.projectsHeading}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.sections.projectsSub}
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 80}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="card-interactive group flex h-full flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0D111A] hover:border-[#3B82F6]/60"
                >
                  <div className="overflow-hidden border-b border-slate-800/80">
                    <SafeImage
                      src={project.imageUrl}
                      alt={`${project.title} preview`}
                      aspectClass="aspect-[4/3]"
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.engagementType}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{project.year}</span>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#F4F6FA] group-hover:text-[#60A5FA] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-300">{project.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#60A5FA] pt-2">
                      <span>Read Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 & 12. Why Choose 52 Tech Solutions & Operational Benefits */}
      <section className="border-b border-slate-800/80 bg-[#06080D] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl">
                {t.sections.whyHeading}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.sections.whySub}
              </p>
              <div className="pt-4">
                <SafeImage
                  src="/src/assets/images/about_engineering_team_1797485519023.jpg"
                  alt="52 Tech Solutions architecture collaboration"
                  aspectClass="aspect-[16/10] rounded-xl border border-slate-800"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-slate-800/80 border-y border-slate-800/80">
              {[
                {
                  num: '01',
                  title: 'Zero Storage Bloat & Lean Cloud Costs',
                  detail:
                    'We architect systems that avoid costly object-storage lock-in where link-based external media and structured databases serve your goals faster.',
                },
                {
                  num: '02',
                  title: 'Strict Public / Admin Isolation',
                  detail:
                    'Administrative portals live on separate origins with Firebase Auth verification and explicit UID rules—never exposed inside public web routes.',
                },
                {
                  num: '03',
                  title: 'Built for Indian & Global Realities',
                  detail:
                    'Offline-capable Android field apps, GST-ready billing ledgers, and native English, Hindi, and Marathi support built from day one.',
                },
                {
                  num: '04',
                  title: 'Technical SEO & Core Web Vitals Discipline',
                  detail:
                    'Clean semantic markup, validated XML sitemaps, structured JSON-LD data, and compositor-only animations that keep mobile pages fast.',
                },
              ].map((item, idx) => (
                <Reveal key={item.num} delayMs={idx * 70} className="py-6">
                  <div className="flex items-start gap-5">
                    <span className="font-mono text-xs text-[#60A5FA] pt-1">{item.num}</span>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg font-semibold text-[#F4F6FA]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-300">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Technologies Showcase */}
      <section className="border-b border-slate-800/80 bg-[#080B12] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl">
                {t.sections.techHeading}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.sections.techSub}
              </p>
            </div>
            <Link
              to="/technologies"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Full Technology Stack</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {data.technologies.slice(0, 10).map((tech, idx) => (
              <Reveal key={tech.id} delayMs={idx * 40}>
                <div className="h-full rounded-xl border border-slate-800/80 bg-[#0D111A] p-5 space-y-2">
                  <div className="text-xs text-slate-400">{tech.category}</div>
                  <div className="font-display text-base font-semibold text-[#F4F6FA]">
                    {tech.name}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-400">{tech.purpose}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Development Process Timeline */}
      <section className="border-b border-slate-800/80 bg-[#06080D] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl">
                {t.sections.processHeading}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.sections.processSub}
              </p>
            </div>
            <Link
              to="/process"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Detailed Workflow</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-5">
            {data.process.map((phase, idx) => (
              <Reveal key={phase.id} delayMs={idx * 70}>
                <div className="relative flex h-full flex-col justify-between rounded-xl border border-slate-800/80 bg-[#0D111A] p-6 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[#60A5FA]">{phase.stepNumber}</span>
                      <span className="text-slate-500">{phase.durationNote}</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#F4F6FA]">
                      {phase.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-300">{phase.summary}</p>
                  </div>
                  <ul className="space-y-1.5 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                    {phase.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#3B82F6] mt-0.5" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Client Testimonials */}
      <section className="border-b border-slate-800/80 bg-[#080B12] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl">
                {t.sections.testimonialsHeading}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.sections.testimonialsSub}
              </p>
            </div>
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>All Perspectives</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.testimonials.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <blockquote className="flex h-full flex-col justify-between rounded-xl border border-slate-800/80 bg-[#0D111A] p-7 space-y-6">
                  <div className="space-y-3">
                    <div className="text-xs text-slate-400">
                      <span>{item.projectContext}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.verifiedType}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-200">“{item.quote}”</p>
                  </div>
                  <footer className="border-t border-slate-800/80 pt-4">
                    <div className="text-sm font-semibold text-[#F4F6FA]">{item.authorName}</div>
                    <div className="text-xs text-slate-400">
                      {item.role} · {item.organization}
                    </div>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ Section */}
      <section className="border-b border-slate-800/80 bg-[#06080D] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F6FA]">
              {t.sections.faqHeading}
            </h2>
            <Link
              to="/faq"
              className="text-sm font-semibold text-[#60A5FA] hover:text-white transition-colors"
            >
              View full FAQ
            </Link>
          </Reveal>
          <FaqAccordion items={data.faqs} />
        </div>
      </section>

      {/* 14. Contact CTA & Interactive Enquiry Form */}
      <section className="bg-[#080B12] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <ContactFormSection />
          </Reveal>
        </div>
      </section>
    </>
  );
}
