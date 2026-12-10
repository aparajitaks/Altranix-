"use client";

import React, { useEffect, useRef } from "react";
import { Filter, RotateCcw, X } from "lucide-react";
import type { Category } from "@/lib/schemas";
import { getProductBrandName } from "@/lib/product-display";

export interface CatalogueFilterState {
  category: string;
  line: string;
  lumen: string;
  type: string;
}

interface FilterSidebarProps {
  categories: Category[];
  availableLines: string[];
  availableLumens: string[];
  availableTypes: string[];
  filters: CatalogueFilterState;
  onFilterChange: (key: keyof CatalogueFilterState, value: string) => void;
  onReset: () => void;
  hideCategoryFilter?: boolean;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

function FilterGroups({
  categories,
  availableLines,
  availableLumens,
  availableTypes,
  filters,
  onFilterChange,
  onReset,
  hideCategoryFilter,
}: Omit<FilterSidebarProps, "mobileOpen" | "onMobileClose">) {
  const hasActive =
    (!hideCategoryFilter && filters.category !== "") ||
    filters.line !== "" ||
    filters.lumen !== "" ||
    filters.type !== "";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-surface-border pb-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-brand-600" aria-hidden="true" />
          <h2 className="font-heading text-base font-bold text-navy-900">Filters</h2>
        </div>
        {hasActive && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-brand-600 hover:text-navy-900"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {!hideCategoryFilter && (
        <fieldset>
          <legend className="mb-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink-muted">
            Category
          </legend>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => onFilterChange("category", "")}
              className={`flex min-h-[40px] w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                filters.category === ""
                  ? "bg-navy-900 font-semibold text-white"
                  : "text-ink hover:bg-surface-bg"
              }`}
            >
              <span>All Categories</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onFilterChange("category", cat.slug)}
                className={`flex min-h-[40px] w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                  filters.category === cat.slug
                    ? "bg-navy-900 font-semibold text-white"
                    : "text-ink hover:bg-surface-bg"
                }`}
              >
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend className="mb-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink-muted">
          Product Line
        </legend>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onFilterChange("line", "")}
            className={`flex min-h-[40px] w-full items-center rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
              filters.line === ""
                ? "bg-navy-900 font-semibold text-white"
                : "text-ink hover:bg-surface-bg"
            }`}
          >
            All Lines
          </button>
          {availableLines.map((line) => (
            <button
              key={line}
              type="button"
              onClick={() => onFilterChange("line", line)}
              className={`flex min-h-[40px] w-full items-center rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                filters.line === line
                  ? "bg-navy-900 font-semibold text-white"
                  : "text-ink hover:bg-surface-bg"
              }`}
            >
              {getProductBrandName(line)}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink-muted">
          Lumen Configuration
        </legend>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onFilterChange("lumen", "")}
            className={`min-h-[38px] rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              filters.lumen === ""
                ? "bg-brand-600 text-white"
                : "border border-surface-border bg-white text-navy-900 hover:bg-surface-bg"
            }`}
          >
            Any
          </button>
          {availableLumens.map((lumen) => (
            <button
              key={lumen}
              type="button"
              onClick={() => onFilterChange("lumen", lumen)}
              className={`min-h-[38px] rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                filters.lumen === lumen
                  ? "bg-brand-600 text-white"
                  : "border border-surface-border bg-white text-navy-900 hover:bg-surface-bg"
              }`}
            >
              {lumen}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink-muted">
          Configuration / Type
        </legend>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onFilterChange("type", "")}
            className={`min-h-[38px] rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              filters.type === ""
                ? "bg-brand-600 text-white"
                : "border border-surface-border bg-white text-navy-900 hover:bg-surface-bg"
            }`}
          >
            Any
          </button>
          {availableTypes.map((typeOption) => (
            <button
              key={typeOption}
              type="button"
              onClick={() => onFilterChange("type", typeOption)}
              className={`min-h-[38px] rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                filters.type === typeOption
                  ? "bg-brand-600 text-white"
                  : "border border-surface-border bg-white text-navy-900 hover:bg-surface-bg"
              }`}
            >
              {typeOption}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

export function FilterSidebar({
  mobileOpen,
  onMobileClose,
  ...props
}: FilterSidebarProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onMobileClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen, onMobileClose]);

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        aria-label="Product filters"
        className="hidden rounded-card border border-surface-border bg-white p-5 shadow-card lg:block"
      >
        <FilterGroups {...props} />
      </aside>

      {/* Mobile filter drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Product filters drawer"
        >
          <div
            className="fixed inset-0 bg-navy-900/50 backdrop-blur-sm"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            className="relative z-10 flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white p-5 shadow-card-hover"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-heading text-lg font-bold text-navy-900">
                Filter Devices
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onMobileClose}
                aria-label="Close filters"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-bg"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1">
              <FilterGroups {...props} />
            </div>
            <button
              type="button"
              onClick={onMobileClose}
              className="mt-6 flex min-h-[44px] w-full items-center justify-center rounded-card bg-brand-600 px-4 py-2.5 text-sm font-bold text-white"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </>
  );
}
