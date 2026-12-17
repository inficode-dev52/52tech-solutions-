import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { isSafeHttpsUrl } from '../lib/firebase';
import type { LegalDocumentRecord } from '../types/cms';

export function LegalDocumentsPage() {
  const { data } = useSiteData();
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

      <div className="max-w-3xl space-y-4 border-b border-slate-800/80 pb-8">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
          Legal Document Center
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Published company policies and externally hosted HTTPS PDF documents synchronized from our database. Also view our web-formatted{' '}
          <Link to="/legal/privacy-policy" className="text-[#60A5FA] hover:underline">
            Privacy Policy
          </Link>
          ,{' '}
          <Link to="/legal/terms-and-conditions" className="text-[#60A5FA] hover:underline">
            Terms & Conditions
          </Link>
          , and{' '}
          <Link to="/legal/cookie-policy" className="text-[#60A5FA] hover:underline">
            Cookie Policy
          </Link>
          .
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#0D111A] p-1 border border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                categoryFilter === cat ? 'bg-[#2563EB] text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#0D111A] p-1 border border-slate-800">
          {['All', 'en', 'hi', 'mr'].map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLangFilter(l)}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                langFilter === l ? 'bg-[#2563EB] text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {l === 'All' ? 'All Languages' : l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Document Cards */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-slate-800 bg-[#0D111A] p-10 text-center text-sm text-slate-300">
          No published PDF documents match the selected filters.
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0D111A] p-7 space-y-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span>{doc.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="uppercase font-mono">{doc.language}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">Updated {doc.updatedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-400">Published</span>
                </div>

                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 shrink-0 text-[#3B82F6] mt-1" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold text-[#F4F6FA]">{doc.title}</h2>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">{doc.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
                {doc.showPreview && (
                  <button
                    type="button"
                    onClick={() => openPreview(doc)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3B82F6] whitespace-nowrap"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview PDF</span>
                  </button>
                )}

                <a
                  href={doc.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 whitespace-nowrap"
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
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-800 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* External PDF Preview Modal with Graceful Fallback */}
      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`PDF preview: ${previewDoc.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-700 bg-[#0D111A]">
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-4">
              <div className="min-w-0">
                <h2 className="truncate font-display text-base font-semibold text-[#F4F6FA]">
                  {previewDoc.title}
                </h2>
                <p className="text-xs text-slate-400">
                  External HTTPS document preview · {previewDoc.category}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewDoc.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3B82F6]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open PDF Directly</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Close PDF preview"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-[#06080D]">
              {iframeLoadError ? (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center space-y-4">
                  <AlertTriangle className="h-8 w-8 text-amber-400" aria-hidden="true" />
                  <div className="space-y-1 max-w-md">
                    <h3 className="font-display text-lg font-semibold text-[#F4F6FA]">
                      Embedded Preview Unavailable
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-400">
                      The external PDF host restricts inline iframe embedding. You can still open or download the document safely in a new tab.
                    </p>
                  </div>
                  <a
                    href={previewDoc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white"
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

            <div className="flex items-center justify-between border-t border-slate-800 px-5 py-3 text-xs text-slate-400">
              <span>If the preview frame appears blank due to host X-Frame-Options, use Open PDF Directly.</span>
              <a
                href={previewDoc.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#60A5FA] hover:underline whitespace-nowrap ml-4"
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
