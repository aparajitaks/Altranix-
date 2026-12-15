"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Download, Phone, X } from "lucide-react";
import type { Category, CompanyInfo } from "@/lib/schemas";
import type { SearchableEntry } from "@/lib/data";
import { CATALOGUE_PDF_FILENAME, CATALOGUE_PDF_PATH } from "@/lib/catalogue";
import { SearchBar } from "./SearchBar";

const PRODUCT_BRANDS = [
  { label: "AltraCath", line: "Altracath" },
  { label: "AltraFlow", line: "AltraFlow" },
  { label: "AltraCore", line: "AltraCore" },
];

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  company: CompanyInfo;
  searchEntries: SearchableEntry[];
  returnFocusRef?: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({
  isOpen,
  onClose,
  categories,
  company,
  searchEntries,
  returnFocusRef,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [productsOpen, setProductsOpen] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const returnFocusElement = returnFocusRef?.current;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      returnFocusElement?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-navy-900/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white shadow-card-hover"
      >
        <div className="flex items-center justify-between border-b border-surface-border px-4 py-3">
          <span className="font-heading text-lg font-bold text-navy-900">
            {company.brand} Menu
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close mobile navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-navy-900 hover:bg-surface-bg"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-surface-border p-4">
          <SearchBar entries={searchEntries} onNavigate={onClose} />
        </div>

        <nav aria-label="Mobile primary navigation" className="flex-1 px-4 py-4">
          <ul className="space-y-1">
            <li>
              <Link
                href="/"
                prefetch={false}
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 font-semibold text-navy-900 hover:bg-surface-bg"
              >
                Home
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setProductsOpen((v) => !v)}
                aria-expanded={productsOpen}
                className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 font-semibold text-navy-900 hover:bg-surface-bg"
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    productsOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {productsOpen && (
                <ul className="mt-1 space-y-1 border-l-2 border-surface-border pl-3">
                  <li>
                    <Link
                      href="/products"
                      prefetch={false}
                      onClick={onClose}
                      className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-brand-600 hover:bg-surface-bg"
                    >
                      All Products
                    </Link>
                  </li>
                  <li className="px-3 pb-1 pt-3 text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                    Browse by Category
                  </li>
                  {categories.map((cat) => (
                    <li key={cat.id}>
                      <Link
                        href={`/products/category/${cat.slug}`}
                        prefetch={false}
                        onClick={onClose}
                        className="flex min-h-[44px] items-center rounded-lg px-3 text-sm text-ink-muted hover:bg-surface-bg hover:text-brand-600"
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/products#product-categories"
                      prefetch={false}
                      onClick={onClose}
                      className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-brand-600 hover:bg-surface-bg"
                    >
                      View All Categories &rarr;
                    </Link>
                  </li>
                  <li className="px-3 pb-1 pt-3 text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                    Browse by Brand
                  </li>
                  {PRODUCT_BRANDS.map(({ label, line }) => (
                    <li key={line}>
                      <Link
                        href={`/products?line=${encodeURIComponent(line)}`}
                        prefetch={false}
                        onClick={onClose}
                        className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-bold text-navy-900 hover:bg-surface-bg hover:text-brand-600"
                      >
                        {label}™
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <a
                href={CATALOGUE_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 font-semibold text-navy-900 hover:bg-surface-bg"
              >
                Catalogue
              </a>
            </li>
            <li>
              <Link
                href="/quality"
                prefetch={false}
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 font-semibold text-navy-900 hover:bg-surface-bg"
              >
                Quality &amp; Certifications
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                prefetch={false}
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 font-semibold text-navy-900 hover:bg-surface-bg"
              >
                About ALTRANIX
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                prefetch={false}
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 font-semibold text-navy-900 hover:bg-surface-bg"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="border-t border-surface-border bg-surface-bg p-4">
          <Link
            href="/enquiry"
            prefetch={false}
            onClick={onClose}
            className="flex min-h-[44px] w-full items-center justify-center rounded-card bg-brand-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-navy-900"
          >
            Request a Quote
          </Link>
          <a
            href={`tel:${company.phone.replace(/\s+/g, "")}`}
            className="mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-card border border-surface-border bg-white px-4 py-2 text-sm font-semibold text-navy-900"
          >
            <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
            <span>{company.phone}</span>
          </a>
          <a
            href={CATALOGUE_PDF_PATH}
            download={CATALOGUE_PDF_FILENAME}
            className="mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-card border border-surface-border bg-white px-4 py-2 text-sm font-semibold text-brand-600"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Catalogue</span>
          </a>
        </div>
      </div>
    </div>
  );
}
