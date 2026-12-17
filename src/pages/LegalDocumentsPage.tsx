import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import { DataRetryNotice, LegalDocumentSkeleton } from '../components/Skeletons';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { isSafeHttpsUrl } from '../lib/firebase';
import type { LegalDocumentRecord } from '../types/cms';

export function LegalDocumentsPage() {
  const { data, loadingFromRtdb, errorFromRtdb, retrySync } = useSiteData();
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [langFilter, setLangFilter] = useState<string>('All');
  const [previewDoc, setPreviewDoc] = useState<LegalDocumentRecord | null>(null);
  const [iframeLoadError, setIframeLoadError] = useState(false);

  const publishedDocs = useMemo(() => {
    return data.legalDocuments
      .filter((doc) => doc.published && isSafeHttpsUrl(doc.pdfUrl))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }, [data.legalDocuments]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(publishedDocs.map((d) => d.category)))],
    [publishedDocs]
  );

  const filtered = useMemo(() => {
    return publishedDocs.filter((doc) => {
      const catOk = categoryFilter === 'All' || doc.category === categoryFilter;
      const langOk = langFilter === 'All' || doc.language === langFilter;
      return catOk && langOk;
    });
  }, [publishedDocs, categoryFilter, langFilter]);

  useEffect(() => {
    if (!previewDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewDoc]);

  const openPreview = (doc: LegalDocumentRecord) => {
    setIframeLoadError(false);
    setPreviewDoc(doc);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Legal Documents & PDF Center | 52 Tech Solutions"
        description="Access published legal documents, privacy notices, and service agreement PDFs managed by 52 Tech Solutions."
      />

      <Breadcrumbs items={[{ label: 'Legal Documents' }]} />

      <div className="max-w-3xl space-y-4 border-b border-slate-200 pb-8 animate-title-reveal">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Legal Document Center
        </h1>
        <p className="text-base leading-relaxed text-zinc-600">
          Published company policies and externally hosted HTTPS PDF documents synchronized from our database. Also view our web-formatted{' '}
          <Link to="/legal/privacy-policy" className="text-brand font-medium hover:underline">
            Privacy Policy
          </Link>
          ,{' '}
          <Link to="/legal/terms-and-conditions" className="text-brand font-medium hover:underline">
            Terms & Conditions
          </Link>
          , and{' '}
          <Link to="/legal/cookie-policy" className="text-brand font-medium hover:underline">
            Cookie Policy
          </Link>
          .
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 border border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                categoryFilter === cat ? 'bg-cta text-white shadow-xs' : 'text-zinc-600 hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 border border-slate-200">
          {['All', 'en', 'hi', 'mr'].map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLangFilter(l)}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                langFilter === l ? 'bg-cta text-white shadow-xs' : 'text-zinc-600 hover:text-ink'
              }`}
            >
              {l === 'All' ? 'All Languages' : l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {errorFromRtdb && (
        <div className="mt-8">
          <DataRetryNotice
            message="Unable to refresh published legal PDF links from Firebase Realtime Database."
            onRetry={retrySync}
          />
        </div>
      )}

      {/* Document Cards */}
      {loadingFromRtdb ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, idx) => (
            <LegalDocumentSkeleton key={idx} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="animate-modal-in mt-10 rounded-xl border border-slate-200 bg-surface p-10 text-center space-y-4">
          <p className="text-sm text-zinc-600">
            No published PDF documents match the selected filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('All');
              setLangFilter('All');
            }}
            className="btn-premium inline-flex min-h-[38px] items-center rounded-lg border border-slate-300 bg-canvas px-4 py-1.5 text-xs font-semibold text-brand hover:border-cta"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((doc, idx) => (
            <Reveal key={doc.id} variant="scale" delayMs={idx * 55}>
              <article className="card-interactive flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-surface p-7 space-y-5 hover:bg-canvas hover:border-accent/60">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span>{doc.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="uppercase font-mono">{doc.language}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">Updated {doc.updatedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-700 font-medium">Published</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 shrink-0 text-accent mt-1" aria-hidden="true" />
                    <h2 className="font-display text-xl font-semibold text-ink">{doc.title}</h2>
                  </div>

                  <p className="text-sm leading-relaxed text-zinc-600">{doc.description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
                  {doc.showPreview && (
                    <button
                      type="button"
                      onClick={() => openPreview(doc)}
                      className="btn-premium inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-cta px-4 py-2 text-xs font-semibold text-white hover:bg-cta-hover whitespace-nowrap"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview PDF</span>
                    </button>
                  )}

                  <a
                    href={doc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-premium inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-canvas px-4 py-2 text-xs font-semibold text-ink hover:border-slate-400 whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open PDF</span>
                  </a>

                  {doc.showDownload && (
                    <a
                      href={doc.pdfUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-premium inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-canvas px-4 py-2 text-xs font-medium text-zinc-700 hover:text-ink whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      {/* External PDF Preview Modal with Smooth Entrance & Graceful Fallback */}
      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`PDF preview: ${previewDoc.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
        >
          <div className="animate-modal-in flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-canvas shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <h2 className="truncate font-display text-base font-semibold text-ink">
                  {previewDoc.title}
                </h2>
                <p className="text-xs text-zinc-500">
                  External HTTPS document preview · {previewDoc.category}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewDoc.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-premium inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-cta px-3 py-1.5 text-xs font-semibold text-white hover:bg-cta-hover"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open PDF Directly</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Close PDF preview"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-zinc-600 hover:text-ink transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-slate-100">
              {iframeLoadError ? (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center space-y-4">
                  <AlertTriangle className="h-8 w-8 text-accent" aria-hidden="true" />
                  <div className="space-y-1 max-w-md">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      Embedded Preview Unavailable
                    </h3>
                    <p className="text-xs leading-relaxed text-zinc-600">
                      The external PDF host restricts inline iframe embedding. You can still open or download the document safely in a new tab.
                    </p>
                  </div>
                  <a
                    href={previewDoc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-premium inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-cta px-5 py-2 text-xs font-semibold text-white"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open PDF in New Tab</span>
                  </a>
                </div>
              ) : (
                <iframe
                  title={previewDoc.title}
                  src={previewDoc.pdfUrl}
                  onError={() => setIframeLoadError(true)}
                  className="h-full w-full border-0"
                />
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-xs text-zinc-500">
              <span>If the preview frame appears blank due to host X-Frame-Options, use Open PDF Directly.</span>
              <a
                href={previewDoc.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-medium hover:underline whitespace-nowrap ml-4"
              >
                Open PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
