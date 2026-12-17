import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactFormSection } from '../components/ContactFormSection';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Contact & Start a Project | 52 Tech Solutions"
        description="Contact 52 Tech Solutions via project enquiry form, email (techdev52studio@gmail.com), or WhatsApp (+91 9699166759)."
      />

      <Breadcrumbs items={[{ label: 'Contact' }]} />

      <div className="mb-12 max-w-3xl space-y-3 border-b border-slate-800/80 pb-8">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
          Contact 52 Tech Solutions
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Share your software scope, timeline, or technical questions. You can submit an encrypted enquiry below or connect directly by email or WhatsApp.
        </p>
      </div>

      <ContactFormSection />
    </div>
  );
}
