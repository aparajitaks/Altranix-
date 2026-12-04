import React from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <span className="rounded-full bg-surface-bg px-4 py-1.5 font-mono text-sm font-bold text-brand-600">
        404 &bull; Page Not Found
      </span>
      <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy-900 sm:text-4xl">
        The requested page could not be found
      </h1>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
        The device page or category link may have moved or is not part of our active
        medical device catalogue.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-card bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/products"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-card border border-surface-border bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-surface-bg"
        >
          <Search className="h-4 w-4 text-brand-600" aria-hidden="true" />
          <span>Browse All Products</span>
        </Link>
      </div>
    </div>
  );
}
