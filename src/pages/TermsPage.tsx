import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Terms & Conditions | 52 Tech Solutions"
        description="Terms and Conditions governing use of the 52 Tech Solutions website and software engineering enquiries."
      />
      <Breadcrumbs items={[{ label: 'Legal', to: '/legal' }, { label: 'Terms & Conditions' }]} />
      <article className="space-y-6 text-sm leading-relaxed text-slate-300 sm:text-base">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA]">
          Terms & Conditions
        </h1>
        <p className="font-mono text-xs text-slate-400">Effective Date: December 2026 · 52 Tech Solutions</p>

        <section className="space-y-2 border-t border-slate-800 pt-6">
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">1. Website Use</h2>
          <p>
            This website provides information regarding software engineering, web development, Android application development, AI automation, cloud systems, and billing/inventory solutions offered by 52 Tech Solutions.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-800 pt-6">
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">2. Project Agreements</h2>
          <p>
            Submitting an enquiry does not create a binding contract. Formal project timelines, pricing, milestone deliverables, and source-code ownership terms are governed exclusively by a mutually executed Service Agreement.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-800 pt-6">
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">3. External Links & Documents</h2>
          <p>
            Certain reference documents and demonstration links open external HTTPS destinations. 52 Tech Solutions validates published document URLs before listing them but is not responsible for availability changes on third-party hosts.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-800 pt-6">
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">4. Contact</h2>
          <p>
            Questions regarding these terms may be sent to{' '}
            <a href="mailto:techdev52studio@gmail.com" className="text-[#60A5FA] hover:underline">
              techdev52studio@gmail.com
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
