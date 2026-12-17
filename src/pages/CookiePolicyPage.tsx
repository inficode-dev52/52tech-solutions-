import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { useCookieConsent } from '../context/CookieConsentContext';

export function CookiePolicyPage() {
  const { preferences, openManager, withdrawConsent } = useCookieConsent();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Cookie Policy | 52 Tech Solutions"
        description="Cookie Policy and live consent controls for 52 Tech Solutions."
      />
      <Breadcrumbs items={[{ label: 'Legal', to: '/legal' }, { label: 'Cookie Policy' }]} />

      <article className="space-y-6 text-sm leading-relaxed text-slate-300 sm:text-base">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA]">
          Cookie Policy
        </h1>
        <p className="font-mono text-xs text-slate-400">
          Current Status · Necessary: Active · Analytics:{' '}
          {preferences.analytics ? 'Enabled' : 'Disabled'} · Marketing:{' '}
          {preferences.marketing ? 'Enabled' : 'Disabled'}
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openManager}
            className="min-h-[42px] rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3B82F6]"
          >
            Customize Cookie Preferences
          </button>
          <button
            type="button"
            onClick={withdrawConsent}
            className="min-h-[42px] rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500"
          >
            Withdraw Consent
          </button>
        </div>

        <section className="space-y-2 border-t border-slate-800 pt-6">
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">1. Strictly Necessary Storage</h2>
          <p>
            Used to remember your selected website language (English, Hindi, or Marathi) and record your consent status. These cannot be disabled without resetting basic preferences.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-800 pt-6">
          <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">2. Optional Analytics & Marketing</h2>
          <p>
            Optional analytics and campaign attribution remain disabled by default until you explicitly opt in via the consent banner or preferences manager above.
          </p>
        </section>
      </article>
    </div>
  );
}
