import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="About Us | 52 Tech Solutions — Engineering Tomorrow"
        description="Learn about 52 Tech Solutions, our engineering philosophy, decoupled security principles, and software delivery practices."
      />

      <Breadcrumbs items={[{ label: 'About Us' }]} />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-6">
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
            Engineering tomorrow with software that stays maintainable.
          </h1>
          <p className="text-base leading-relaxed text-slate-300">
            52 Tech Solutions is a software engineering practice dedicated to building dependable digital systems—custom internal platforms, high-speed websites, native Android apps, AI workflow pipelines, cloud setups, and GST-ready billing & inventory tools.
          </p>
          <p className="text-base leading-relaxed text-slate-300">
            We believe great software avoids unnecessary complexity. Instead of forcing clients into bloated SaaS subscriptions or fragile page builders, we write clean TypeScript, Kotlin, and serverless infrastructure tailored directly to your business operations.
          </p>
        </div>
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-slate-800">
            <SafeImage
              src="/src/assets/images/about_engineering_team_1797485519023.jpg"
              alt="52 Tech Solutions engineering collaboration"
              aspectClass="aspect-[16/10]"
              loading="eager"
            />
          </div>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-14 md:grid-cols-3">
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
          <Reveal key={item.index} delayMs={idx * 80}>
            <div className="h-full rounded-xl border border-slate-800/80 bg-[#0D111A] p-7 space-y-3">
              <div className="font-mono text-xs text-[#60A5FA]">{item.index}.</div>
              <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">{item.title}</h2>
              <p className="text-sm leading-relaxed text-slate-300">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 rounded-xl border border-slate-800 bg-[#0D111A] p-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">
            Want to discuss a software build?
          </h2>
          <p className="text-sm text-slate-300">
            Reach us directly at techdev52studio@gmail.com or start an enquiry online.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3B82F6] whitespace-nowrap"
        >
          <span>Start a Project</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
