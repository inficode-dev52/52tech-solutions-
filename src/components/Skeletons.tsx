import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export function SkeletonLine({
  className = 'h-4 w-full',
}: {
  className?: string;
}) {
  return <div className={`skeleton-shimmer rounded-md ${className}`} aria-hidden="true" />;
}

export function ServiceCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-surface p-7 space-y-5"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <SkeletonLine className="h-3.5 w-10" />
          <SkeletonLine className="h-4 w-4 rounded-full" />
        </div>
        <SkeletonLine className="h-6 w-3/4" />
        <SkeletonLine className="h-4 w-full" />
        <SkeletonLine className="h-4 w-5/6" />
      </div>
      <div className="border-t border-slate-200 pt-4 flex gap-3">
        <SkeletonLine className="h-3 w-16" />
        <SkeletonLine className="h-3 w-16" />
        <SkeletonLine className="h-3 w-16" />
      </div>
    </div>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-canvas"
    >
      <div className="skeleton-shimmer aspect-[16/10] w-full border-b border-slate-200" />
      <div className="p-7 space-y-4">
        <div className="flex gap-2">
          <SkeletonLine className="h-3 w-20" />
          <SkeletonLine className="h-3 w-24" />
        </div>
        <SkeletonLine className="h-6 w-4/5" />
        <SkeletonLine className="h-4 w-full" />
        <SkeletonLine className="h-4 w-2/3" />
        <div className="border-t border-slate-200 pt-4 flex justify-between">
          <SkeletonLine className="h-3 w-36" />
          <SkeletonLine className="h-3 w-16" />
        </div>
      </div>
    </div>
  );
}

export function BlogCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-canvas"
    >
      <div className="skeleton-shimmer aspect-[4/3] w-full border-b border-slate-200" />
      <div className="p-6 space-y-3">
        <SkeletonLine className="h-3 w-40" />
        <SkeletonLine className="h-6 w-11/12" />
        <SkeletonLine className="h-4 w-full" />
        <SkeletonLine className="h-4 w-4/5" />
      </div>
    </div>
  );
}

export function LegalDocumentSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-surface p-7 space-y-5"
    >
      <div className="space-y-3">
        <SkeletonLine className="h-3 w-48" />
        <SkeletonLine className="h-6 w-4/5" />
        <SkeletonLine className="h-4 w-full" />
        <SkeletonLine className="h-4 w-3/4" />
      </div>
      <div className="flex gap-3 border-t border-slate-200 pt-4">
        <SkeletonLine className="h-10 w-28 rounded-lg" />
        <SkeletonLine className="h-10 w-24 rounded-lg" />
      </div>
    </div>
  );
}

export function DataRetryNotice({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      role="status"
      className="mb-8 flex flex-col gap-3 rounded-xl border border-orange-200 bg-orange-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-2.5 text-xs text-zinc-700">
        <AlertCircle className="h-4 w-4 shrink-0 text-brand mt-0.5" aria-hidden="true" />
        <span>{message}</span>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="btn-premium inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-canvas px-3 py-1.5 text-xs font-semibold text-ink hover:border-cta"
      >
        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Retry Sync</span>
      </button>
    </div>
  );
}
