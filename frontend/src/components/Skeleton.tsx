import React from "react";

export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-card border border-surface-border bg-white p-4 shadow-card"
    >
      <div className="mb-4 aspect-square w-full animate-pulse rounded-lg bg-surface-bg" />
      <div className="mb-2 h-4 w-24 animate-pulse rounded bg-surface-bg" />
      <div className="mb-2 h-5 w-4/5 animate-pulse rounded bg-surface-bg" />
      <div className="mb-4 h-4 w-full animate-pulse rounded bg-surface-bg" />
      <div className="mt-auto h-11 w-full animate-pulse rounded-lg bg-surface-bg" />
    </div>
  );
}

export function CatalogueSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} />
      ))}
    </div>
  );
}
