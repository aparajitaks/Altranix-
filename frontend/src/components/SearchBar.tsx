"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowUpRight } from "lucide-react";
import type { SearchableEntry } from "@/lib/data";
import { getProductBrandName, getProductTitleWithoutBrand } from "@/lib/product-display";
import { ProductImage } from "./ProductImage";

interface SearchBarProps {
  entries: SearchableEntry[];
  className?: string;
  onNavigate?: () => void;
}

export function SearchBar({ entries, className = "", onNavigate }: SearchBarProps) {
  const router = useRouter();
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [inputValue, setInputValue] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Debounce search query by 180ms
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(inputValue.trim());
    }, 180);
    return () => window.clearTimeout(timer);
  }, [inputValue]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const results = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    if (!q) return [];
    return entries
      .filter((entry) => {
        if (entry.productName.toLowerCase().includes(q)) return true;
        if (entry.productLine.toLowerCase().includes(q)) return true;
        if (entry.categoryName.toLowerCase().includes(q)) return true;
        if (entry.variantCodes.some((c) => c.toLowerCase().includes(q))) return true;
        if (entry.tags.some((t) => t.toLowerCase().includes(q))) return true;
        return false;
      })
      .slice(0, 6);
  }, [entries, debouncedQuery]);

  useEffect(() => {
    setActiveIndex(-1);
  }, [debouncedQuery]);

  const goToProduct = (slug: string) => {
    setOpen(false);
    setInputValue("");
    onNavigate?.();
    router.push(`/products/${slug}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && results[activeIndex]) {
      goToProduct(results[activeIndex].productSlug);
      return;
    }
    const q = inputValue.trim();
    setOpen(false);
    onNavigate?.();
    if (q) {
      router.push(`/products?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/products");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setOpen(true);
    }

    if (e.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
      }
    }
  };

  const showDropdown = open && debouncedQuery.length > 0;

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form onSubmit={handleSubmit} role="search" aria-label="Search medical devices">
        <div className="relative flex items-center">
          <Search
            className="pointer-events-none absolute left-3.5 h-4 w-4 text-ink-muted"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search products, codes (e.g. AHDC, AFN, ABG)..."
            aria-label="Search products, product codes, or lines"
            aria-autocomplete="list"
            aria-controls={showDropdown ? listboxId : undefined}
            aria-expanded={showDropdown}
            aria-activedescendant={
              activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined
            }
            role="combobox"
            className="min-h-[44px] w-full rounded-card border border-surface-border bg-surface-bg/70 pl-10 pr-20 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:bg-white focus:outline-none"
          />
          {inputValue && (
            <button
              type="button"
              onClick={() => {
                setInputValue("");
                setDebouncedQuery("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-11 inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-muted hover:text-navy-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="submit"
            aria-label="Submit product search"
            className="absolute right-1 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white transition-colors hover:bg-navy-900"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>

      {showDropdown && (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Matching products"
          className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-card border border-surface-border bg-white shadow-card-hover"
        >
          {results.length === 0 ? (
            <div className="px-4 py-5 text-center text-sm text-ink-muted">
              No devices found matching &ldquo;{debouncedQuery}&rdquo;.
            </div>
          ) : (
            <ul className="divide-y divide-surface-border">
              {results.map((entry, idx) => {
                const isActive = idx === activeIndex;
                const matchingCode = entry.variantCodes.find((c) =>
                  c.toLowerCase().includes(debouncedQuery.toLowerCase())
                );
                return (
                  <li
                    key={entry.productSlug}
                    id={`${listboxId}-opt-${idx}`}
                    role="option"
                    aria-selected={isActive}
                  >
                    <button
                      type="button"
                      onClick={() => goToProduct(entry.productSlug)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                        isActive ? "bg-surface-bg" : "bg-white hover:bg-surface-bg/70"
                      }`}
                    >
                      <ProductImage
                        src={entry.image}
                        alt={entry.imageAlt}
                        width={44}
                        height={44}
                        sizes="44px"
                        className="h-11 w-11 shrink-0 rounded-lg border border-surface-border object-contain p-1"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-heading text-sm font-bold text-navy-900">
                          {getProductTitleWithoutBrand(
                            entry.productName,
                            entry.productLine
                          )}
                        </p>
                        <p className="truncate text-xs text-ink-muted">
                          {getProductBrandName(entry.productLine)} &bull;{" "}
                          {entry.categoryName}
                          {matchingCode ? ` • Code: ${matchingCode}` : ""}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-brand-600"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onNavigate?.();
                    router.push(`/products?q=${encodeURIComponent(inputValue.trim())}`);
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center bg-surface-bg px-4 py-2.5 text-xs font-bold text-brand-600 hover:bg-brand-600 hover:text-white"
                >
                  View all results for &ldquo;{inputValue.trim()}&rdquo; &rarr;
                </button>
              </li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
