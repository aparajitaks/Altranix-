"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Download, Layers } from "lucide-react";
import type { Category } from "@/lib/schemas";
import { getProductBrandName } from "@/lib/product-display";
import { CATALOGUE_PDF_FILENAME, CATALOGUE_PDF_PATH } from "@/lib/catalogue";
import { ProductImage } from "./ProductImage";

const PRODUCT_BRANDS = [
  { label: "AltraCath", line: "Altracath" },
  { label: "AltraFlow", line: "AltraFlow" },
  { label: "AltraCore", line: "AltraCore" },
];

interface MegaMenuProps {
  categories: Category[];
  isOpen: boolean;
  onClose: () => void;
}

export function MegaMenu({ categories, isOpen, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      role="region"
      aria-label="Products menu"
      className="absolute left-0 right-0 top-full z-40 border-b border-t border-surface-border bg-white shadow-card-hover"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-7 lg:grid-cols-12">
        <div className="lg:col-span-9">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-ink-muted">
              Browse by Category
            </h3>
            <Link
              href="/products#product-categories"
              prefetch={false}
              onClick={onClose}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-navy-900"
            >
              <span>All Categories</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products/category/${cat.slug}`}
                prefetch={false}
                onClick={onClose}
                className="group flex items-center gap-3 rounded-card border border-surface-border bg-surface-bg/40 p-3 transition-colors hover:border-brand-500 hover:bg-surface-bg"
              >
                <ProductImage
                  src={cat.image}
                  alt={cat.imageAlt}
                  width={52}
                  height={52}
                  sizes="48px"
                  className="h-12 w-12 shrink-0 rounded-lg border border-surface-border bg-white object-contain p-1"
                />
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-bold text-navy-900 group-hover:text-brand-600">
                    {cat.name}
                  </p>
                  <p className="truncate text-xs text-ink-muted">
                    {cat.productLines.map(getProductBrandName).join(", ")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-card bg-surface-bg p-5 lg:col-span-3">
          <div>
            <div className="mb-3 flex items-center gap-2 text-brand-600">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Product Lines
              </span>
            </div>
            <ul className="space-y-1.5">
              {PRODUCT_BRANDS.map(({ label, line }) => (
                <li key={line}>
                  <Link
                    href={`/products?line=${encodeURIComponent(line)}`}
                    prefetch={false}
                    onClick={onClose}
                    className="flex min-h-[38px] items-center justify-between rounded-lg px-2.5 py-1.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-white hover:text-brand-600"
                  >
                    <span>{label}™</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/products"
            prefetch={false}
            onClick={onClose}
            className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-card bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
          >
            All Products
          </Link>
          <Link
            href="/enquiry"
            prefetch={false}
            onClick={onClose}
            className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-card border border-surface-border bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:border-brand-500"
          >
            Request Institutional Quote
          </Link>
          <a
            href={CATALOGUE_PDF_PATH}
            download={CATALOGUE_PDF_FILENAME}
            onClick={onClose}
            className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-card border border-surface-border bg-white px-4 py-2 text-sm font-semibold text-brand-600 transition-colors hover:border-brand-500"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Catalogue</span>
          </a>
        </div>
      </div>
    </div>
  );
}
