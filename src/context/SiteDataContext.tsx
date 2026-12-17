import React, { createContext, useContext, useEffect, useState } from 'react';
import { SEED_PUBLIC_DATA } from '../data/seedData';
import { subscribePublicNode, isSafeHttpsUrl, isSafeMediaUrl } from '../lib/firebase';
import type { PublicDatabaseSnapshot } from '../types/cms';

interface SiteDataContextValue {
  data: PublicDatabaseSnapshot;
  loadingFromRtdb: boolean;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  data: SEED_PUBLIC_DATA,
  loadingFromRtdb: false,
});

function normalizeArray<T extends object>(
  raw: unknown,
  fallback: T[]
): T[] {
  if (!raw) return fallback;
  const list: T[] = Array.isArray(raw)
    ? (raw.filter(Boolean) as T[])
    : typeof raw === 'object'
      ? (Object.values(raw as Record<string, T>).filter(Boolean) as T[])
      : [];

  if (list.length === 0) return fallback;
  return list
    .filter((item) => (item as { published?: boolean }).published !== false)
    .sort((a, b) => {
      const aOrd = (a as { order?: number; displayOrder?: number }).order ?? (a as { displayOrder?: number }).displayOrder ?? 999;
      const bOrd = (b as { order?: number; displayOrder?: number }).order ?? (b as { displayOrder?: number }).displayOrder ?? 999;
      return aOrd - bOrd;
    });
}

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PublicDatabaseSnapshot>(SEED_PUBLIC_DATA);
  const [loadingFromRtdb, setLoadingFromRtdb] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribePublicNode<Record<string, unknown>>('', (remote) => {
      if (!remote) {
        setLoadingFromRtdb(false);
        return;
      }

      const nextSiteSettings =
        remote.siteSettings && typeof remote.siteSettings === 'object'
          ? {
              ...SEED_PUBLIC_DATA.siteSettings,
              ...(remote.siteSettings as Partial<PublicDatabaseSnapshot['siteSettings']>),
            }
          : SEED_PUBLIC_DATA.siteSettings;

      const remoteProjects = normalizeArray(remote.projects, SEED_PUBLIC_DATA.projects).map((p) => ({
        ...p,
        imageUrl: isSafeMediaUrl(p.imageUrl)
          ? p.imageUrl
          : '/src/assets/images/service_custom_software_1797485515349.jpg',
        videoUrl: p.videoUrl && isSafeHttpsUrl(p.videoUrl) ? p.videoUrl : undefined,
        liveDemoUrl: p.liveDemoUrl && isSafeHttpsUrl(p.liveDemoUrl) ? p.liveDemoUrl : undefined,
      }));

      const remoteBlog = normalizeArray(remote.blog, SEED_PUBLIC_DATA.blog).map((b) => ({
        ...b,
        featuredImageUrl: isSafeMediaUrl(b.featuredImageUrl)
          ? b.featuredImageUrl
          : '/src/assets/images/hero_architecture_studio_1797485514798.jpg',
      }));

      const remoteLegal = normalizeArray(
        remote.legalDocuments,
        SEED_PUBLIC_DATA.legalDocuments
      ).filter((doc) => isSafeHttpsUrl(doc.pdfUrl));

      setData({
        siteSettings: nextSiteSettings,
        services: normalizeArray(remote.services, SEED_PUBLIC_DATA.services),
        projects: remoteProjects,
        blog: remoteBlog,
        faqs: normalizeArray(remote.faqs, SEED_PUBLIC_DATA.faqs),
        testimonials: normalizeArray(remote.testimonials, SEED_PUBLIC_DATA.testimonials),
        technologies: normalizeArray(remote.technologies, SEED_PUBLIC_DATA.technologies),
        process: normalizeArray(remote.process, SEED_PUBLIC_DATA.process),
        legalDocuments: remoteLegal.length > 0 ? remoteLegal : SEED_PUBLIC_DATA.legalDocuments,
      });
      setLoadingFromRtdb(false);
    });

    const safetyTimeout = window.setTimeout(() => setLoadingFromRtdb(false), 1800);
    return () => {
      unsubscribe();
      window.clearTimeout(safetyTimeout);
    };
  }, []);

  return (
    <SiteDataContext.Provider value={{ data, loadingFromRtdb }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
