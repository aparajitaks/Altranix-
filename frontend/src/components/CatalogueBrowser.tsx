"use client";

import React, { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Filter, Search, SlidersHorizontal, X } from "lucide-react";
import type { Category, Product } from "@/lib/schemas";
import { FilterSidebar, type CatalogueFilterState } from "./FilterSidebar";
import { ProductCard } from "./ProductCard";
import { Pagination } from "./Pagination";
import { EmptyState } from "./EmptyState";

const PAGE_SIZE = 12;

type SortOption = "featured" | "name-asc" | "name-desc" | "variants-desc";

interface CatalogueBrowserProps {
  products: Product[];
  categories: Category[];
  lockedCategorySlug?: string;
}

export function CatalogueBrowser({
  products,
  categories,
  lockedCategorySlug,
}: CatalogueBrowserProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const category = lockedCategorySlug ?? searchParams.get("category") ?? "";
  const line = searchParams.get("line") ?? "";
  const lumen = searchParams.get("lumen") ?? "";
  const type = searchParams.get("type") ?? "";
  const q = searchParams.get("q") ?? "";
  const sort = (searchParams.get("sort") as SortOption) || "featured";
  const pageParam = parseInt(searchParams.get("page") ?? "1", 10);
  const currentPage = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;

  const [localSearch, setLocalSearch] = useState(q);

  const categoryNameMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c.name])),
    [categories]
  );

  const availableLines = useMemo(
    () => Array.from(new Set(products.map((p) => p.productLine))),
    [products]
  );

  const availableLumens = useMemo(() => {
    const set = new Set<string>();
    for (const p of products) {
      for (const v of p.variants) {
        if (v.lumen && v.lumen.trim()) set.add(v.lumen);
      }
    }
    return Array.from(set);
  }, [products]);

  const availableTypes = useMemo(() => {
    const set = new Set<string>();
    for (const p of products) {
      for (const v of p.variants) {
        if (v.type && v.type.trim()) set.add(v.type);
      }
    }
    return Array.from(set);
  }, [products]);

  const updateParams = (updates: Record<string, string>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [k, v] of Object.entries(updates)) {
      if (!v) {
        next.delete(k);
      } else {
        next.set(k, v);
      }
    }
    if (!("page" in updates)) {
      next.delete("page");
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleFilterChange = (key: keyof CatalogueFilterState, value: string) => {
    updateParams({ [key]: value });
  };

  const handleResetAll = () => {
    setLocalSearch("");
    const next = new URLSearchParams();
    if (sort !== "featured") next.set("sort", sort);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const query = q.trim().toLowerCase();
    const list = products.filter((p) => {
      if (category && p.categorySlug !== category) return false;
      if (line && p.productLine !== line) return false;
      if (
        lumen &&
        !p.variants.some((v) => v.lumen.toLowerCase() === lumen.toLowerCase())
      ) {
        return false;
      }
      if (type && !p.variants.some((v) => v.type.toLowerCase() === type.toLowerCase())) {
        return false;
      }
      if (query) {
        const matchesProduct =
          p.name.toLowerCase().includes(query) ||
          p.productLine.toLowerCase().includes(query) ||
          p.shortDescription.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query)) ||
          p.variants.some(
            (v) =>
              v.code.toLowerCase().includes(query) ||
              v.enquiryLabel.toLowerCase().includes(query)
          );
        if (!matchesProduct) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sort) {
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "variants-desc":
          return b.variants.length - a.variants.length;
        case "featured":
        default:
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          return a.id.localeCompare(b.id);
      }
    });
  }, [products, category, line, lumen, type, q, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const activeFilterChips: Array<{ label: string; clear: () => void }> = [];
  if (!lockedCategorySlug && category) {
    activeFilterChips.push({
      label: `Category: ${categoryNameMap.get(category) ?? category}`,
      clear: () => updateParams({ category: "" }),
    });
  }
  if (line) {
    activeFilterChips.push({
      label: `Line: ${line}`,
      clear: () => updateParams({ line: "" }),
    });
  }
  if (lumen) {
    activeFilterChips.push({
      label: `Lumen: ${lumen}`,
      clear: () => updateParams({ lumen: "" }),
    });
  }
  if (type) {
    activeFilterChips.push({
      label: `Type: ${type}`,
      clear: () => updateParams({ type: "" }),
    });
  }
  if (q) {
    activeFilterChips.push({
      label: `Search: "${q}"`,
      clear: () => {
        setLocalSearch("");
        updateParams({ q: "" });
      },
    });
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <FilterSidebar
          categories={categories}
          availableLines={availableLines}
          availableLumens={availableLumens}
          availableTypes={availableTypes}
          filters={{ category, line, lumen, type }}
          onFilterChange={handleFilterChange}
          onReset={handleResetAll}
          hideCategoryFilter={Boolean(lockedCategorySlug)}
          mobileOpen={mobileFiltersOpen}
          onMobileClose={() => setMobileFiltersOpen(false)}
        />
      </div>

      <div className="min-w-0 lg:col-span-9">
        {/* Toolbar */}
        <div className="mb-6 flex flex-col gap-3 rounded-card border border-surface-border bg-white p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-card border border-surface-border bg-surface-bg px-3.5 py-2 text-sm font-semibold text-navy-900 lg:hidden"
            >
              <Filter className="h-4 w-4 text-brand-600" aria-hidden="true" />
              <span>Filters</span>
            </button>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateParams({ q: localSearch.trim() });
              }}
              className="relative flex flex-1 sm:w-64 sm:flex-initial"
            >
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={localSearch}
                onChange={(e) => {
                  const val = e.target.value;
                  setLocalSearch(val);
                  updateParams({ q: val.trim() });
                }}
                placeholder="Filter products or codes..."
                aria-label="Filter catalogue by name or code"
                className="min-h-[44px] w-full rounded-card border border-surface-border bg-surface-bg/60 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:bg-white focus:outline-none"
              />
            </form>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <p className="text-xs font-medium text-ink-muted sm:text-sm">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "device" : "devices"}
            </p>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              <label htmlFor="catalogue-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="catalogue-sort"
                value={sort}
                onChange={(e) => updateParams({ sort: e.target.value })}
                className="min-h-[44px] rounded-card border border-surface-border bg-white px-3 text-sm font-medium text-navy-900 focus:border-brand-600 focus:outline-none"
              >
                <option value="featured">Featured Order</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
                <option value="variants-desc">Most Configurations</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilterChips.length > 0 && (
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {activeFilterChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.clear}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-brand-500/40 bg-white px-3 py-1 text-xs font-semibold text-navy-900 hover:bg-surface-bg"
              >
                <span>{chip.label}</span>
                <X className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={handleResetAll}
              className="px-2 py-1 text-xs font-semibold text-brand-600 hover:underline"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Product Grid or Empty State */}
        {paginatedProducts.length === 0 ? (
          <EmptyState
            title="No matching devices found"
            description="Try adjusting your product line, lumen, configuration type, or search terms to see available ALTRANIX® devices."
            actionLabel="Reset All Filters"
            onAction={handleResetAll}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {paginatedProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  headingAs="h2"
                  priorityImage={idx < 2}
                  categoryName={
                    categoryNameMap.get(product.categorySlug) ?? product.categorySlug
                  }
                />
              ))}
            </div>

            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={(page) =>
                updateParams({ page: page > 1 ? String(page) : "" })
              }
            />
          </>
        )}
      </div>
    </div>
  );
}
