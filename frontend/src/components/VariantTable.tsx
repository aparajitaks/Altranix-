"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpDown, Plus, Search, Check } from "lucide-react";
import type { Product } from "@/lib/schemas";
import { useEnquiry } from "@/context/EnquiryContext";

interface VariantTableProps {
  product: Product;
}

export function VariantTable({ product }: VariantTableProps) {
  const { addItem, items, mounted } = useEnquiry();
  const [query, setQuery] = useState("");
  const [lumenFilter, setLumenFilter] = useState<string>("all");
  const [sortKey, setSortKey] = useState<string>(product.variantColumns[0]?.key ?? "");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const lumenOptions = useMemo(() => {
    const set = new Set<string>();
    for (const v of product.variants) {
      if (v.lumen && v.lumen.trim().length > 0) set.add(v.lumen);
    }
    return Array.from(set);
  }, [product.variants]);

  const addedKeys = useMemo(() => {
    if (!mounted) return new Set<string>();
    return new Set(items.map((item) => item.internalKey));
  }, [items, mounted]);

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = product.variants.filter((v) => {
      if (lumenFilter !== "all" && v.lumen !== lumenFilter) return false;
      if (!q) return true;
      const hay = [
        v.code,
        v.enquiryLabel,
        v.lumen,
        v.type,
        v.colorName,
        ...Object.values(v.attributes),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (!sortKey) return list;

    return [...list].sort((a, b) => {
      const av = a.attributes[sortKey] ?? "";
      const bv = b.attributes[sortKey] ?? "";
      const cmp = av.localeCompare(bv, undefined, {
        numeric: true,
        sensitivity: "base",
      });
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [product.variants, query, lumenFilter, sortKey, sortDir]);

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  return (
    <section
      id="variants-table"
      aria-labelledby="variants-heading"
      className="overflow-hidden rounded-card border border-surface-border bg-white shadow-card"
    >
      <div className="border-b border-surface-border bg-surface-bg px-5 py-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2
              id="variants-heading"
              className="font-heading text-xl font-bold text-navy-900"
            >
              Available Configurations &amp; Product Codes
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Showing {filteredAndSorted.length} of {product.variants.length}{" "}
              configurations. Add specific rows directly to your quote enquiry.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter code, size, gauge..."
                aria-label="Filter product variants"
                className="min-h-[44px] w-full rounded-card border border-surface-border bg-white pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {lumenOptions.length > 0 && (
          <div
            className="mt-3 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by lumen configuration"
          >
            <span className="text-xs font-semibold text-navy-900">Lumen:</span>
            <button
              type="button"
              onClick={() => setLumenFilter("all")}
              className={`min-h-[36px] rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                lumenFilter === "all"
                  ? "bg-navy-900 text-white"
                  : "border border-surface-border bg-white text-navy-900 hover:bg-surface-bg"
              }`}
            >
              All ({product.variants.length})
            </button>
            {lumenOptions.map((lumen) => (
              <button
                key={lumen}
                type="button"
                onClick={() => setLumenFilter(lumen)}
                className={`min-h-[36px] rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  lumenFilter === lumen
                    ? "bg-navy-900 text-white"
                    : "border border-surface-border bg-white text-navy-900 hover:bg-surface-bg"
                }`}
              >
                {lumen}
              </button>
            ))}
          </div>
        )}
      </div>

      {product.masterConfirmNote && (
        <div className="border-b border-surface-border bg-amber-50/70 px-5 py-2.5 text-xs font-medium text-navy-900">
          {product.masterConfirmNote}
        </div>
      )}

      <div className="table-scroll-container">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <caption className="sr-only">
            {product.name} available product variants and codes
          </caption>
          <thead className="border-b border-surface-border bg-surface-bg/70 text-xs uppercase tracking-wide text-navy-900">
            <tr>
              {product.variantColumns.map((col) => (
                <th key={col.key} scope="col" className="px-4 py-3 font-bold">
                  <button
                    type="button"
                    onClick={() => toggleSort(col.key)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded px-1 text-left font-bold text-navy-900 hover:text-brand-600"
                    aria-label={`Sort by ${col.label}`}
                  >
                    <span>{col.label}</span>
                    <ArrowUpDown
                      className="h-3.5 w-3.5 text-ink-muted"
                      aria-hidden="true"
                    />
                  </button>
                </th>
              ))}
              <th scope="col" className="px-4 py-3 text-right font-bold">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border">
            {filteredAndSorted.length === 0 ? (
              <tr>
                <td
                  colSpan={product.variantColumns.length + 1}
                  className="px-5 py-10 text-center text-sm text-ink-muted"
                >
                  No configurations match &ldquo;{query}&rdquo;.{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setLumenFilter("all");
                    }}
                    className="font-semibold text-brand-600 underline"
                  >
                    Reset variant filters
                  </button>
                </td>
              </tr>
            ) : (
              filteredAndSorted.map((variant) => {
                const isAdded = addedKeys.has(variant.internalKey);
                return (
                  <tr
                    key={variant.internalKey}
                    className="transition-colors hover:bg-surface-bg/50"
                  >
                    {product.variantColumns.map((col) => {
                      const val = variant.attributes[col.key] ?? "—";
                      const isCodeCol = col.key === "code";
                      return (
                        <td key={col.key} className="px-4 py-3 text-ink">
                          {col.type === "color" ? (
                            <span className="inline-flex items-center gap-2">
                              {variant.colorHex ? (
                                <span
                                  aria-hidden="true"
                                  className="inline-block h-3.5 w-3.5 shrink-0 rounded-sm border border-slate-300"
                                  style={{ backgroundColor: variant.colorHex }}
                                />
                              ) : null}
                              <span>{val}</span>
                            </span>
                          ) : isCodeCol ? (
                            <span className="font-mono text-xs font-semibold text-navy-900 sm:text-sm">
                              {val}
                            </span>
                          ) : (
                            <span>{val}</span>
                          )}
                        </td>
                      );
                    })}
                    <td className="px-4 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          addItem({
                            internalKey: variant.internalKey,
                            productSlug: product.slug,
                            productName: product.name,
                            productLine: product.productLine,
                            variantCode: variant.code,
                            variantLabel: variant.enquiryLabel,
                          })
                        }
                        aria-label={`Add ${variant.enquiryLabel} to enquiry list`}
                        className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-card px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                          isAdded
                            ? "border border-brand-600 bg-surface-bg text-brand-600 hover:bg-brand-600 hover:text-white"
                            : "bg-brand-600 text-white hover:bg-navy-900"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>Added (Add More)</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4" aria-hidden="true" />
                            <span>Add to Enquiry</span>
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
