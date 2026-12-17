import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal, TiltCard } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function AboutPage() {
  const { data } = useSiteData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="About Us | 52 Tech Solutions — Engineering Tomorrow"
        description="Learn about 52 Tech Solutions, our engineering philosophy, decoupled security principles, and software delivery practices."
      />

      <Breadcrumbs items={[{ label: 'About Us' }]} />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-6 animate-title-reveal">
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Engineering tomorrow with software that stays maintainable.
          </h1>
          <p className="text-base leading-relaxed text-zinc-600">
            52 Tech Solutions is a software engineering practice dedicated to building dependable digital systems—custom internal platforms, high-speed websites, native Android apps, AI workflow pipelines, cloud setups, and GST-ready billing & inventory tools.
          </p>
          <p className="text-base leading-relaxed text-zinc-600">
            We believe great software avoids unnecessary complexity. Instead of forcing clients into bloated SaaS subscriptions or fragile page builders, we write clean TypeScript, Kotlin, and serverless infrastructure tailored directly to your business operations.
          </p>
        </div>
        <Reveal variant="mask" delayMs={80} className="lg:col-span-6">
          <div className="glass h-full rounded-2xl p-6 sm:p-8">
            <p className="font-mono text-xs text-zinc-500">{data.siteSettings.companyName}</p>
            <p className="mt-3 font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
              {data.siteSettings.tagline}
            </p>
            <div className="hairline-copper my-6" aria-hidden="true" />
            <ul className="space-y-3 text-sm text-zinc-700">
              {['Clean TypeScript & Kotlin', 'Serverless, edge-first infrastructure', 'Full source ownership for your team'].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal variant="line" className="mt-16 h-[1px] w-full bg-slate-200" />

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            index: '01',
            title: 'Architectural Honesty',
            body: 'We publish truthful specifications, clear project categorizations, and realistic technical plans without fabricated metrics.',
          },
          {
            index: '02',
            title: 'Security By Isolation',
            body: 'Public websites and admin control planes are separated cleanly so private records and credentials never leak into public codebases.',
          },
          {
            index: '03',
            title: 'Long-Term Ownership',
            body: 'Clean repositories, documented schemas, and zero artificial vendor lock-in mean your team stays in control as you grow.',
          },
        ].map((item, idx) => (
          <Reveal key={item.index} variant="scale" delayMs={idx * 70}>
            <TiltCard maxTilt={3} className="h-full rounded-xl">
              <div className="card-interactive h-full rounded-xl border border-slate-200 bg-surface p-7 space-y-3 hover:bg-canvas hover:border-accent/60">
                <div className="font-mono text-xs font-semibold text-brand">{item.index}.</div>
                <h2 className="font-display text-xl font-semibold text-ink">{item.title}</h2>
                <p className="text-sm leading-relaxed text-zinc-600">{item.body}</p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <Reveal variant="up" delayMs={80}>
        <div className="mt-16 rounded-xl border border-slate-200 bg-surface p-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-ink">
              Want to discuss a software build?
            </h2>
            <p className="text-sm text-zinc-600">
              Reach us directly at techdev52studio@gmail.com or start an enquiry online.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn-premium group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cta px-5 py-2.5 text-sm font-semibold text-white hover:bg-cta-hover whitespace-nowrap"
          >
            <span>Start a Project</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
