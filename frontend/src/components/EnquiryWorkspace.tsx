"use client";

import React from "react";
import Link from "next/link";
import { ClipboardList, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { getProductBrandName, getProductTitleWithoutBrand } from "@/lib/product-display";
import { EnquiryForm } from "./EnquiryForm";

export function EnquiryWorkspace({ whatsappNumber }: { whatsappNumber: string }) {
  const { items, mounted, updateQuantity, removeItem, clearItems } = useEnquiry();

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Selected Enquiry Items */}
      <div className="lg:col-span-5">
        <div className="rounded-card border border-surface-border bg-white p-6 shadow-card">
          <div className="flex items-center justify-between border-b border-surface-border pb-4">
            <div className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-brand-600" aria-hidden="true" />
              <h2 className="font-heading text-lg font-bold text-navy-900">
                Enquiry Items ({mounted ? items.length : 0})
              </h2>
            </div>
            {mounted && items.length > 0 && (
              <button
                type="button"
                onClick={clearItems}
                className="min-h-[36px] text-xs font-semibold text-ink-muted hover:text-semantic-danger"
              >
                Clear All
              </button>
            )}
          </div>

          {!mounted ? (
            <div className="space-y-3 py-6" aria-hidden="true">
              <div className="h-20 animate-pulse rounded-card bg-surface-bg" />
              <div className="h-20 animate-pulse rounded-card bg-surface-bg" />
            </div>
          ) : items.length === 0 ? (
            <div className="py-8 text-center">
              <p className="font-heading text-base font-bold text-navy-900">
                No specific configurations added yet
              </p>
              <p className="mt-1.5 text-sm text-ink-muted">
                You can still submit a general institutional quote request using the form,
                or add exact product codes from the catalogue first.
              </p>
              <Link
                href="/products"
                className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded-card border border-brand-600 px-4 py-2 text-sm font-semibold text-brand-600 hover:bg-surface-bg"
              >
                <span>Browse Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {items.map((item) => (
                <li
                  key={item.internalKey}
                  data-testid="enquiry-item-row"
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
                        className="block font-heading text-sm font-bold text-navy-900 hover:text-brand-600"
                      >
                        {getProductTitleWithoutBrand(item.productName, item.productLine)}
                      </Link>
                      <p className="mt-0.5 text-xs text-ink-muted">{item.variantLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.internalKey)}
                      aria-label={`Remove ${item.variantLabel}`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-white hover:text-semantic-danger"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-navy-900">Quantity</span>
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
                        aria-label={`Quantity input for ${item.variantLabel}`}
                        className="h-11 w-16 rounded-lg border border-surface-border bg-white text-center text-sm font-bold text-navy-900"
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
      </div>

      {/* Contact & Quote Request Form */}
      <div className="lg:col-span-7">
        <EnquiryForm whatsappNumber={whatsappNumber} mode="quote" />
      </div>
    </div>
  );
}
