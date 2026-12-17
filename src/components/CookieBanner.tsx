import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useCookieConsent } from '../context/CookieConsentContext';
import { useLanguage } from '../context/LanguageContext';

export function CookieBanner() {
  const {
    preferences,
    bannerOpen,
    closeManager,
    acceptAll,
    rejectOptional,
    savePreferences,
    withdrawConsent,
    hasDecided,
  } = useCookieConsent();
  const { t } = useLanguage();
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [analytics, setAnalytics] = useState(preferences.analytics);
  const [marketing, setMarketing] = useState(preferences.marketing);

  useEffect(() => {
    setAnalytics(preferences.analytics);
    setMarketing(preferences.marketing);
  }, [preferences]);

  if (!bannerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={t.cookie.bannerTitle}
      className="animate-modal-in fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-xl border border-slate-200 bg-canvas/95 p-5 shadow-xl backdrop-blur-md sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <h2 className="font-display text-base font-semibold text-ink">
            {t.cookie.bannerTitle}
          </h2>
          <p className="text-xs leading-relaxed text-zinc-600 sm:text-sm">
            {t.cookie.bannerText}
          </p>
        </div>
        {hasDecided && (
          <button
            type="button"
            onClick={closeManager}
            aria-label="Close cookie preferences"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-500 hover:bg-slate-100 hover:text-ink transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {customizeOpen && (
        <div className="animate-drawer-down mt-4 space-y-3 border-t border-slate-200 pt-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-ink">
                {t.cookie.necessaryLabel}
              </div>
              <p className="text-xs text-zinc-600">{t.cookie.necessaryDesc}</p>
            </div>
            <span className="text-xs font-mono text-zinc-500 whitespace-nowrap">Always On</span>
          </div>

          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <div className="text-xs font-semibold text-ink">
                {t.cookie.analyticsLabel}
              </div>
              <p className="text-xs text-zinc-600">{t.cookie.analyticsDesc}</p>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-1 h-4 w-4 accent-cta"
            />
          </label>

          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <div className="text-xs font-semibold text-ink">
                {t.cookie.marketingLabel}
              </div>
              <p className="text-xs text-zinc-600">{t.cookie.marketingDesc}</p>
            </div>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="mt-1 h-4 w-4 accent-cta"
            />
          </label>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={acceptAll}
          className="btn-premium min-h-[40px] rounded-lg bg-cta px-4 py-2 text-xs font-semibold text-white hover:bg-cta-hover whitespace-nowrap"
        >
          {t.cookie.acceptAll}
        </button>
        <button
          type="button"
          onClick={rejectOptional}
          className="btn-premium min-h-[40px] rounded-lg border border-slate-300 bg-canvas px-4 py-2 text-xs font-semibold text-ink hover:border-slate-400 whitespace-nowrap"
        >
          {t.cookie.rejectOptional}
        </button>
        {!customizeOpen ? (
          <button
            type="button"
            onClick={() => setCustomizeOpen(true)}
            className="min-h-[40px] rounded-lg px-3 py-2 text-xs font-medium text-zinc-700 hover:text-ink transition-colors whitespace-nowrap"
          >
            {t.cookie.customize}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => savePreferences(analytics, marketing)}
            className="btn-premium min-h-[40px] rounded-lg border border-cta px-4 py-2 text-xs font-semibold text-brand hover:bg-orange-50 whitespace-nowrap"
          >
            {t.cookie.savePreferences}
          </button>
        )}
        {hasDecided && (
          <button
            type="button"
            onClick={withdrawConsent}
            className="ml-auto min-h-[40px] px-2 text-xs text-zinc-500 hover:text-red-700 transition-colors whitespace-nowrap"
          >
            {t.cookie.withdraw}
          </button>
        )}
      </div>
    </div>
  );
}
