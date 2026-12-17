"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ClipboardList, Mail, Menu, Phone } from "lucide-react";
import type { Category, CompanyInfo } from "@/lib/schemas";
import type { SearchableEntry } from "@/lib/data";
import { useEnquiry } from "@/context/EnquiryContext";
import { CATALOGUE_PDF_PATH } from "@/lib/catalogue";
import { SearchBar } from "./SearchBar";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";

interface HeaderProps {
  company: CompanyInfo;
  categories: Category[];
  searchEntries: SearchableEntry[];
}

export function Header({ company, categories, searchEntries }: HeaderProps) {
  const { totalItems, mounted, setDrawerOpen } = useEnquiry();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const primaryEmail = company.emails[0] ?? "";

  return (
    <>
      {/* Top utility bar */}
      <div className="bg-navy-900 text-xs text-blue-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <p className="font-medium leading-tight text-white">
            {company.descriptor}
            <br />
            {company.services.join(" | ")}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${company.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 text-blue-100 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
              <span>{company.phone}</span>
            </a>
            {primaryEmail && (
              <a
                href={`mailto:${primaryEmail}`}
                className="hidden items-center gap-1.5 text-blue-100 transition-colors hover:text-white sm:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                <span>{primaryEmail}</span>
              </a>
            )}
            <span className="hidden text-blue-200 md:inline">GSTIN: {company.gstin}</span>
          </div>
        </div>
      </div>

      {/* Sticky main header */}
      <header
        ref={headerRef}
        onMouseLeave={() => setMegaOpen(false)}
        className="sticky top-0 z-40 border-b border-surface-border bg-white/95 shadow-header backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              ref={mobileBtnRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="-ml-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-navy-900 hover:bg-surface-bg lg:hidden"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>

            <Link
              href="/"
              prefetch={false}
              className="flex shrink-0 items-center gap-2.5 rounded-lg py-1"
              aria-label={`${company.brand} Home`}
            >
              <Image
                src="/images/brand/altranix-logo.png"
                alt={`${company.brand} — ${company.tagline}`}
                width={188}
                height={107}
                priority
                className="h-12 w-auto sm:h-14 lg:h-16"
              />
            </Link>
          </div>

          {/* Primary desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <div className="relative">
              <button
                type="button"
                onClick={() => setMegaOpen((prev) => !prev)}
                onMouseEnter={() => setMegaOpen(true)}
                aria-expanded={megaOpen}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-bg hover:text-brand-600"
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
            <a
              href={CATALOGUE_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-bg hover:text-brand-600"
            >
              Catalogue
            </a>
            <Link
              href="/quality"
              prefetch={false}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-bg hover:text-brand-600"
            >
              Quality
            </Link>
            <Link
              href="/about"
              prefetch={false}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-bg hover:text-brand-600"
            >
              About
            </Link>
            <Link
              href="/contact"
              prefetch={false}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-bg hover:text-brand-600"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop search */}
          <div className="hidden max-w-xs flex-1 md:block xl:max-w-sm">
            <SearchBar entries={searchEntries} />
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open enquiry list with ${mounted ? totalItems : 0} items`}
              className="relative inline-flex min-h-[44px] items-center gap-2 rounded-card border border-surface-border bg-white px-3 py-2 text-sm font-semibold text-navy-900 transition-colors hover:border-brand-500 hover:bg-surface-bg"
            >
              <ClipboardList className="h-4 w-4 text-brand-600" aria-hidden="true" />
              <span className="hidden sm:inline">Enquiry</span>
              <span
                data-testid="enquiry-count-badge"
                className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-navy-900 px-1.5 text-xs font-bold text-white"
              >
                {mounted ? totalItems : 0}
              </span>
            </button>

            <Link
              href="/enquiry"
              prefetch={false}
              className="hidden min-h-[44px] items-center justify-center rounded-card bg-brand-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-navy-900 sm:inline-flex"
            >
              Request a Quote
            </Link>
          </div>
        </div>

        {/* Mobile/Tablet search bar row below header on < md */}
        <div className="border-t border-surface-border/70 px-4 py-2 md:hidden">
          <SearchBar entries={searchEntries} />
        </div>

        <MegaMenu
          categories={categories}
          isOpen={megaOpen}
          onClose={() => setMegaOpen(false)}
        />
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        categories={categories}
        company={company}
        searchEntries={searchEntries}
        returnFocusRef={mobileBtnRef}
      />
    </>
  );
}
