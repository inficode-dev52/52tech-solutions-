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
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-xl border border-slate-700/80 bg-[#0D111A]/95 p-5 shadow-2xl backdrop-blur-md sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <h2 className="font-display text-base font-semibold text-[#F4F6FA]">
            {t.cookie.bannerTitle}
          </h2>
          <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
            {t.cookie.bannerText}
          </p>
        </div>
        {hasDecided && (
          <button
            type="button"
            onClick={closeManager}
            aria-label="Close cookie preferences"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {customizeOpen && (
        <div className="mt-4 space-y-3 border-t border-slate-800 pt-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[#F4F6FA]">
                {t.cookie.necessaryLabel}
              </div>
              <p className="text-xs text-slate-400">{t.cookie.necessaryDesc}</p>
            </div>
            <span className="text-xs font-mono text-slate-400 whitespace-nowrap">Always On</span>
          </div>

          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <div className="text-xs font-semibold text-[#F4F6FA]">
                {t.cookie.analyticsLabel}
              </div>
              <p className="text-xs text-slate-400">{t.cookie.analyticsDesc}</p>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#2563EB]"
            />
          </label>

          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <div className="text-xs font-semibold text-[#F4F6FA]">
                {t.cookie.marketingLabel}
              </div>
              <p className="text-xs text-slate-400">{t.cookie.marketingDesc}</p>
            </div>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#2563EB]"
            />
          </label>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={acceptAll}
          className="min-h-[40px] rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3B82F6] transition-colors whitespace-nowrap"
        >
          {t.cookie.acceptAll}
        </button>
        <button
          type="button"
          onClick={rejectOptional}
          className="min-h-[40px] rounded-lg border border-slate-700 bg-transparent px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 transition-colors whitespace-nowrap"
        >
          {t.cookie.rejectOptional}
        </button>
        {!customizeOpen ? (
          <button
            type="button"
            onClick={() => setCustomizeOpen(true)}
            className="min-h-[40px] rounded-lg px-3 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap"
          >
            {t.cookie.customize}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => savePreferences(analytics, marketing)}
            className="min-h-[40px] rounded-lg border border-[#3B82F6] px-4 py-2 text-xs font-semibold text-[#60A5FA] hover:bg-[#2563EB]/10 transition-colors whitespace-nowrap"
          >
            {t.cookie.savePreferences}
          </button>
        )}
        {hasDecided && (
          <button
            type="button"
            onClick={withdrawConsent}
            className="ml-auto min-h-[40px] px-2 text-xs text-slate-400 hover:text-red-400 transition-colors whitespace-nowrap"
          >
            {t.cookie.withdraw}
          </button>
        )}
      </div>
    </div>
  );
}
