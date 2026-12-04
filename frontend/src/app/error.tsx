"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application route error:", error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-semantic-danger">
        <AlertTriangle className="h-7 w-7" aria-hidden="true" />
      </div>
      <span className="font-mono text-xs font-bold uppercase tracking-wider text-semantic-danger">
        500 &bull; Unexpected Application Error
      </span>
      <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy-900">
        Something went wrong loading this page
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Please try reloading this page, or return to the ALTRANIX® catalogue or contact
        our team directly.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-card bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-900"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Try Again</span>
        </button>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-card border border-surface-border bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-surface-bg"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
