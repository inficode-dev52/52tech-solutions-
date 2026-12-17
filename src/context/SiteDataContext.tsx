import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SEED_PUBLIC_DATA } from '../data/seedData';
import { readPublicNode, subscribePublicNode, isSafeHttpsUrl, isSafeMediaUrl } from '../lib/firebase';
import type { PublicDatabaseSnapshot } from '../types/cms';

interface SiteDataContextValue {
  data: PublicDatabaseSnapshot;
  loadingFromRtdb: boolean;
  errorFromRtdb: boolean;
  retrySync: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  data: SEED_PUBLIC_DATA,
  loadingFromRtdb: false,
  errorFromRtdb: false,
  retrySync: () => {},
});

function toArray<T>(raw: unknown, fallback: T[] = []): T[] {
  if (Array.isArray(raw)) {
    return raw.filter((v): v is T => v !== null && v !== undefined);
  }
  if (raw && typeof raw === 'object') {
    const values = Object.values(raw as Record<string, unknown>).filter(
      (v): v is T => v !== null && v !== undefined
    );
    return values.length > 0 ? values : fallback;
  }
  return fallback;
}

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

function hydrateSnapshot(remote: Record<string, unknown>): PublicDatabaseSnapshot {
  const nextSiteSettings =
    remote.siteSettings && typeof remote.siteSettings === 'object'
      ? {
          ...SEED_PUBLIC_DATA.siteSettings,
          ...(remote.siteSettings as Partial<PublicDatabaseSnapshot['siteSettings']>),
        }
      : SEED_PUBLIC_DATA.siteSettings;

  const remoteServices = normalizeArray(remote.services, SEED_PUBLIC_DATA.services).map((svc, idx) => {
    const seedMatch = SEED_PUBLIC_DATA.services.find(
      (s) => s.id === svc.id || (svc.slug && s.slug === svc.slug)
    );
    const slug = svc.slug || seedMatch?.slug || `service-${idx + 1}`;
    return {
      ...(seedMatch ?? {}),
      ...svc,
      id: svc.id || seedMatch?.id || `svc-${idx + 1}`,
      slug,
      route: svc.route || seedMatch?.route || `/services/${slug}`,
      indexLabel: svc.indexLabel || seedMatch?.indexLabel || String(idx + 1).padStart(2, '0'),
      problemsAddressed: toArray(svc.problemsAddressed, seedMatch?.problemsAddressed ?? []),
      features: toArray(svc.features, seedMatch?.features ?? []),
      benefits: toArray(svc.benefits, seedMatch?.benefits ?? []),
      useCases: toArray(svc.useCases, seedMatch?.useCases ?? []),
      techStack: toArray(svc.techStack, seedMatch?.techStack ?? []),
      workflow: toArray(svc.workflow, seedMatch?.workflow ?? []),
      relatedProjectSlugs: toArray(svc.relatedProjectSlugs, seedMatch?.relatedProjectSlugs ?? []),
      faqs: toArray(svc.faqs, seedMatch?.faqs ?? []),
    };
  });

  const remoteProjects = normalizeArray(remote.projects, SEED_PUBLIC_DATA.projects).map((p, idx) => {
    const seedMatch = SEED_PUBLIC_DATA.projects.find(
      (sp) => sp.id === p.id || (p.slug && sp.slug === p.slug)
    );
    const mainImage = isSafeMediaUrl(p.imageUrl)
      ? p.imageUrl
      : seedMatch?.imageUrl || '';

    return {
      ...(seedMatch ?? {}),
      ...p,
      id: p.id || seedMatch?.id || `proj-${idx + 1}`,
      slug: p.slug || seedMatch?.slug || `project-${idx + 1}`,
      imageUrl: mainImage,
      screenshots: toArray(p.screenshots, seedMatch?.screenshots ?? (mainImage ? [mainImage] : [])).filter((url) =>
        isSafeMediaUrl(url)
      ),
      features: toArray(p.features, seedMatch?.features ?? []),
      technologies: toArray(p.technologies, seedMatch?.technologies ?? []),
      videoUrl: p.videoUrl && isSafeHttpsUrl(p.videoUrl) ? p.videoUrl : undefined,
      liveDemoUrl: p.liveDemoUrl && isSafeHttpsUrl(p.liveDemoUrl) ? p.liveDemoUrl : undefined,
    };
  });

  const remoteBlog = normalizeArray(remote.blog, SEED_PUBLIC_DATA.blog).map((b, idx) => {
    const seedMatch = SEED_PUBLIC_DATA.blog.find(
      (sb) => sb.id === b.id || (b.slug && sb.slug === b.slug)
    );
    return {
      ...(seedMatch ?? {}),
      ...b,
      id: b.id || seedMatch?.id || `blog-${idx + 1}`,
      slug: b.slug || seedMatch?.slug || `article-${idx + 1}`,
      tags: toArray(b.tags, seedMatch?.tags ?? []),
      content: toArray(b.content, seedMatch?.content ?? []),
      featuredImageUrl: isSafeMediaUrl(b.featuredImageUrl)
        ? b.featuredImageUrl
        : seedMatch?.featuredImageUrl || '',
    };
  });

  const remoteProcess = normalizeArray(remote.process, SEED_PUBLIC_DATA.process).map((phase, idx) => ({
    ...phase,
    id: phase.id || `phase-${idx + 1}`,
    deliverables: toArray(phase.deliverables, []),
  }));

  const remoteLegal = normalizeArray(
    remote.legalDocuments,
    SEED_PUBLIC_DATA.legalDocuments
  ).filter((doc) => isSafeHttpsUrl(doc.pdfUrl));

  return {
    siteSettings: nextSiteSettings,
    services: remoteServices,
    projects: remoteProjects,
    blog: remoteBlog,
    faqs: normalizeArray(remote.faqs, SEED_PUBLIC_DATA.faqs),
    testimonials: normalizeArray(remote.testimonials, SEED_PUBLIC_DATA.testimonials),
    technologies: normalizeArray(remote.technologies, SEED_PUBLIC_DATA.technologies),
    process: remoteProcess,
    legalDocuments: remoteLegal.length > 0 ? remoteLegal : SEED_PUBLIC_DATA.legalDocuments,
  };
}

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PublicDatabaseSnapshot>(SEED_PUBLIC_DATA);
  const [loadingFromRtdb, setLoadingFromRtdb] = useState(true);
  const [errorFromRtdb, setErrorFromRtdb] = useState(false);

  const retrySync = useCallback(async () => {
    setLoadingFromRtdb(true);
    setErrorFromRtdb(false);
    try {
      const remote = await readPublicNode<Record<string, unknown>>('');
      if (remote) {
        setData(hydrateSnapshot(remote));
      }
      setErrorFromRtdb(false);
    } catch {
      setErrorFromRtdb(true);
    } finally {
      setLoadingFromRtdb(false);
    }
  }, []);

  useEffect(() => {
    let settled = false;
    const unsubscribe = subscribePublicNode<Record<string, unknown>>(
      '',
      (remote) => {
        settled = true;
        if (remote) {
          setData(hydrateSnapshot(remote));
        }
        setErrorFromRtdb(false);
        setLoadingFromRtdb(false);
      },
      () => {
        settled = true;
        setErrorFromRtdb(true);
        setLoadingFromRtdb(false);
      }
    );

    const safetyTimeout = window.setTimeout(() => {
      if (!settled) {
        setLoadingFromRtdb(false);
      }
    }, 650);

    return () => {
      unsubscribe();
      window.clearTimeout(safetyTimeout);
    };
  }, []);

  return (
    <SiteDataContext.Provider value={{ data, loadingFromRtdb, errorFromRtdb, retrySync }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
