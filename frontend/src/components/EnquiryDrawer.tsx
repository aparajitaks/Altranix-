"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ClipboardList, Minus, Plus, Trash2, X } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { getProductBrandName, getProductTitleWithoutBrand } from "@/lib/product-display";

export function EnquiryDrawer() {
  const {
    items,
    mounted,
    drawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    clearItems,
  } = useEnquiry();

  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setDrawerOpen(false);
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerOpen, setDrawerOpen]);

  if (!drawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry items drawer"
    >
      <div
        className="fixed inset-0 bg-navy-900/50 backdrop-blur-sm"
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-card-hover"
      >
        <div className="flex items-center justify-between border-b border-surface-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <h2 className="font-heading text-lg font-bold text-navy-900">
              Enquiry List ({mounted ? items.length : 0})
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close enquiry drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-bg hover:text-navy-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {!mounted || items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-surface-bg text-brand-600">
                <ClipboardList className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="font-heading text-base font-bold text-navy-900">
                Your enquiry list is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-ink-muted">
                Browse products and add exact catheter sizes, gauges, or tubing
                configurations to request an institutional quote.
              </p>
              <Link
                href="/products"
                onClick={() => setDrawerOpen(false)}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-card bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-900"
              >
                <span>Browse Catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.internalKey}
                  className="rounded-card border border-surface-border bg-surface-bg/50 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-brand-600">
                        {getProductBrandName(item.productLine)}
                      </span>
                      <Link
                        href={`/products/${item.productSlug}`}
                        prefetch={false}
                        onClick={() => setDrawerOpen(false)}
                        className="block truncate font-heading text-sm font-bold text-navy-900 hover:text-brand-600"
                      >
                        {getProductTitleWithoutBrand(item.productName, item.productLine)}
                      </Link>
                      <p className="mt-0.5 text-xs text-ink-muted">{item.variantLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.internalKey)}
                      aria-label={`Remove ${item.variantLabel} from enquiry`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-white hover:text-semantic-danger"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-navy-900">
                      Quantity (Units / Boxes)
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.internalKey, item.quantity - 1)
                        }
                        aria-label={`Decrease quantity for ${item.variantLabel}`}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-surface-border bg-white text-navy-900 hover:bg-surface-bg"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={100000}
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(
                            item.internalKey,
                            parseInt(e.target.value, 10) || 1
                          )
                        }
                        aria-label={`Quantity for ${item.variantLabel}`}
                        className="h-11 w-16 rounded-lg border border-surface-border bg-white text-center text-sm font-semibold text-navy-900"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.internalKey, item.quantity + 1)
                        }
                        aria-label={`Increase quantity for ${item.variantLabel}`}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-surface-border bg-white text-navy-900 hover:bg-surface-bg"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-surface-border bg-surface-bg p-5">
          {mounted && items.length > 0 && (
            <button
              type="button"
              onClick={clearItems}
              className="mb-3 flex min-h-[44px] w-full items-center justify-center rounded-card border border-surface-border bg-white px-4 py-2 text-xs font-semibold text-ink-muted hover:border-semantic-danger hover:text-semantic-danger"
            >
              Clear Enquiry List
            </button>
          )}
          <Link
            href="/enquiry"
            onClick={() => setDrawerOpen(false)}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-card bg-brand-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-900"
          >
            <span>Proceed to Quote Request</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
