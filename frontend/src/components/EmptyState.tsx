import React from "react";
import Link from "next/link";
import { PackageSearch } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-surface-border bg-white px-6 py-14 text-center shadow-card">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-surface-bg text-brand-600">
        <PackageSearch className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="font-heading text-xl font-semibold text-navy-900">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
        {description}
      </p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-card bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionHref && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-card bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
