import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Privacy Policy | 52 Tech Solutions"
        description="Privacy Policy explaining how 52 Tech Solutions handles contact enquiries, consent choices, and external document links."
      />
      <Breadcrumbs items={[{ label: 'Legal', to: '/legal' }, { label: 'Privacy Policy' }]} />
      <article className="space-y-6 text-sm leading-relaxed text-zinc-600 sm:text-base">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink">
          Privacy Policy
        </h1>
        <p className="font-mono text-xs text-zinc-500">Effective Date: December 2026 · 52 Tech Solutions</p>

        <section className="space-y-2 border-t border-slate-200 pt-6">
          <h2 className="font-display text-xl font-semibold text-ink">1. Information You Provide</h2>
          <p>
            When you submit a project enquiry through our Contact form, we collect the details you voluntarily enter: required service, full name, email address, optional phone number, optional budget/timeline estimates, and project description.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-200 pt-6">
          <h2 className="font-display text-xl font-semibold text-ink">2. How Information Is Used</h2>
          <p>
            Enquiry details are used solely to review your software requirements, reply to your request, and prepare technical proposals. We do not sell, rent, or broker personal contact data to third parties.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-200 pt-6">
          <h2 className="font-display text-xl font-semibold text-ink">3. Data Storage & Security</h2>
          <p>
            Submitted enquiries are validated server-side and stored inside restricted private database paths accessible only to authorized 52 Tech Solutions personnel via verified authentication. Public website visitors cannot access enquiry records.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-200 pt-6">
          <h2 className="font-display text-xl font-semibold text-ink">4. Contact & Deletion Requests</h2>
          <p>
            To request correction or removal of an enquiry record you submitted, email{' '}
            <a href="mailto:techdev52studio@gmail.com" className="text-brand font-medium hover:underline">
              techdev52studio@gmail.com
            </a>{' '}
            or message us on WhatsApp at +91 9699166759.
          </p>
        </section>
      </article>
    </div>
  );
}
