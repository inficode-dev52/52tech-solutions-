import React, { createContext, useContext, useEffect, useState } from 'react';
import type { CookiePreferences } from '../types/cms';

interface CookieConsentContextValue {
  preferences: CookiePreferences;
  hasDecided: boolean;
  bannerOpen: boolean;
  openManager: () => void;
  closeManager: () => void;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (analytics: boolean, marketing: boolean) => void;
  withdrawConsent: () => void;
}

const CONSENT_KEY = '52tech_cookie_consent_v1';

const DEFAULT_PREFS: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  updatedAt: null,
};

const CookieConsentContext = createContext<CookieConsentContextValue>({
  preferences: DEFAULT_PREFS,
  hasDecided: false,
  bannerOpen: false,
  openManager: () => {},
  closeManager: () => {},
  acceptAll: () => {},
  rejectOptional: () => {},
  savePreferences: () => {},
  withdrawConsent: () => {},
});

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = useState<CookiePreferences>(() => {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
        return {
          necessary: true,
          analytics: Boolean(parsed.analytics),
          marketing: Boolean(parsed.marketing),
          updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
        };
      }
    } catch {
      // ignore
    }
    return DEFAULT_PREFS;
  });

  const hasDecided = Boolean(preferences.updatedAt);
  const [bannerOpen, setBannerOpen] = useState(false);

  // Defer initial cookie prompt slightly to preserve immediate viewport presence
  useEffect(() => {
    if (!hasDecided) {
      const timer = window.setTimeout(() => {
        setBannerOpen(true);
      }, 2200);
      return () => window.clearTimeout(timer);
    }
  }, [hasDecided]);

  // Apply or revoke optional consent state on document dataset for script gating
  useEffect(() => {
    document.documentElement.dataset.consentAnalytics = preferences.analytics ? 'granted' : 'denied';
    document.documentElement.dataset.consentMarketing = preferences.marketing ? 'granted' : 'denied';
  }, [preferences]);

  const persist = (next: CookiePreferences) => {
    setPreferences(next);
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const acceptAll = () => {
    persist({
      necessary: true,
      analytics: true,
      marketing: true,
      updatedAt: new Date().toISOString(),
    });
    setBannerOpen(false);
  };

  const rejectOptional = () => {
    persist({
      necessary: true,
      analytics: false,
      marketing: false,
      updatedAt: new Date().toISOString(),
    });
    setBannerOpen(false);
  };

  const savePreferences = (analytics: boolean, marketing: boolean) => {
    persist({
      necessary: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
    });
    setBannerOpen(false);
  };

  const withdrawConsent = () => {
    try {
      localStorage.removeItem(CONSENT_KEY);
    } catch {
      // ignore
    }
    setPreferences(DEFAULT_PREFS);
    setBannerOpen(true);
  };

  return (
    <CookieConsentContext.Provider
      value={{
        preferences,
        hasDecided,
        bannerOpen,
        openManager: () => setBannerOpen(true),
        closeManager: () => setBannerOpen(false),
        acceptAll,
        rejectOptional,
        savePreferences,
        withdrawConsent,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  return useContext(CookieConsentContext);
}
