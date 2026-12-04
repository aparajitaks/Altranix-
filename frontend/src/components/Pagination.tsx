"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Catalogue pagination"
      className="mt-8 flex items-center justify-center gap-2"
    >
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-card border border-surface-border bg-white px-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-bg disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>

      {pages.map((page) => {
        const active = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={active ? "page" : undefined}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-card px-3.5 text-sm font-bold transition-colors ${
              active
                ? "bg-navy-900 text-white"
                : "border border-surface-border bg-white text-navy-900 hover:bg-surface-bg"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-card border border-surface-border bg-white px-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-bg disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
