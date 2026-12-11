import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Headphones,
  Layers,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import {
  getCategories,
  getCategoryProductCounts,
  getCertifications,
  getFeaturedProducts,
} from "@/lib/data";
import { HeroCarousel } from "@/components/HeroCarousel";
import { TrustBadges } from "@/components/TrustBadges";
import { CategoryTile } from "@/components/CategoryTile";
import { ProductCard } from "@/components/ProductCard";
import { ProductLineStrip } from "@/components/ProductLineStrip";
import { CTABanner } from "@/components/CTABanner";
import { CertBadges } from "@/components/CertBadges";

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Certified Quality",
    description:
      "Supplied in compliance with CE, ISO 13485:2016 (Medical Devices QMS), ISO 9001:2015, GMP, and Form MD-42 standards.",
  },
  {
    icon: Sparkles,
    title: "Sterile Single-Use Devices",
    description:
      "EO-sterilised, non-pyrogenic catheters, fistula needles, blood lines, biopsy guns, and vascular accessories.",
  },
  {
    icon: Layers,
    title: "Wide Dialysis Range",
    description:
      "Complete portfolio spanning short-term and long-term hemodialysis catheters, CVCs, AV needles, and blood tubing.",
  },
  {
    icon: Truck,
    title: "Pan-India Supply",
    description:
      "Reliable distribution and supply operations from Bengaluru supporting hospitals and dialysis centres nationwide.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Direct procurement assistance via phone, WhatsApp, and institutional email for specifications and documentation.",
  },
  {
    icon: Building2,
    title: "Bulk & Institutional Orders",
    description:
      "Structured B2B quotation workflows tailored for hospitals, nephrology centres, tenders, and regional distributors.",
  },
];

export default function HomePage() {
  const categories = getCategories();
  const counts = getCategoryProductCounts();
  const featuredProducts = getFeaturedProducts();
  const certifications = getCertifications();

  const categoryNameMap = new Map(categories.map((c) => [c.slug, c.name]));

  return (
    <>
      <HeroCarousel />

      {/* 4 Trust Badges */}
      <section
        aria-label="Quality and supply highlights"
        className="relative z-10 mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <TrustBadges />
      </section>

      {/* Shop by Category */}
      <section
        aria-labelledby="categories-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Clinical Device Portfolio
            </p>
            <h2
              id="categories-heading"
              className="mt-1 font-heading text-2xl font-bold text-navy-900 sm:text-3xl"
            >
              Browse by Category
            </h2>
          </div>
          <Link
            href="/products#product-categories"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-navy-900"
          >
            <span>View All Categories</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <CategoryTile
              key={cat.id}
              category={cat}
              productCount={counts.get(cat.slug) ?? 0}
            />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section
        aria-labelledby="featured-heading"
        className="border-y border-surface-border bg-white py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                Core Clinical Devices
              </p>
              <h2
                id="featured-heading"
                className="mt-1 font-heading text-2xl font-bold text-navy-900 sm:text-3xl"
              >
                Featured Products
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-navy-900"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={
                  categoryNameMap.get(product.categorySlug) ?? product.categorySlug
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Two Promo Banners */}
      <section
        aria-label="Clinical focus areas"
        className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-card bg-navy-900 p-8 text-white shadow-card">
            <div className="relative z-10 max-w-lg">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-300">
                Dialysis &amp; Renal Care
              </span>
              <h2 className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
                Complete Hemodialysis Access &amp; Circuit Line
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-blue-100">
                Short-term &amp; tunnelled cuffed AltraCath™ catheters, AltraFlow™ AV
                fistula needles with back-eye cut, and Pre-Pump / Post-Pump blood tubing
                sets.
              </p>
              <Link
                href="/products/category/hemodialysis-catheters"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-card bg-white px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-surface-bg"
              >
                <span>Explore Dialysis Range</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-card border border-surface-border bg-white p-8 shadow-card">
            <div className="relative z-10 max-w-lg">
              <span className="inline-block rounded-full bg-surface-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-600">
                Vascular Access
              </span>
              <h2 className="mt-3 font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
                Central Venous Catheters &amp; Interventional Accessories
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Polyurethane CVCs in 8.5–12 Fr, 18 percutaneous introducer needle
                configurations, and 0.035 in J-tip nitinol guidewires for guided catheter
                placement.
              </p>
              <Link
                href="/products/category/central-venous-catheters"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-card bg-brand-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-900"
              >
                <span>Explore Vascular Access</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Product Lines strip */}
      <ProductLineStrip />

      {/* Why Choose ALTRANIX */}
      <section
        aria-labelledby="why-choose-heading"
        className="border-y border-surface-border bg-white py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Built for Healthcare Procurement
            </p>
            <h2
              id="why-choose-heading"
              className="mt-1 font-heading text-2xl font-bold text-navy-900 sm:text-3xl"
            >
              Why Choose ALTRANIX
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              Focused on quality assurance, regulatory compliance, and dependable
              institutional supply across India.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-card border border-surface-border bg-surface-bg/40 p-6 transition-colors hover:border-brand-500 hover:bg-white"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-600 shadow-card">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dual CTA blocks */}
      <CTABanner variant="dual" />

      {/* Certification Strip */}
      <section
        aria-label="Certifications and compliance standards"
        className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8"
      >
        <div className="rounded-card border border-surface-border bg-white p-6 shadow-card">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-lg font-bold text-navy-900">
                Quality Standards &amp; Certifications
              </h2>
              <p className="text-xs text-ink-muted">
                Standards displayed in the ALTRANIX® product catalogue
              </p>
            </div>
          </div>
          <CertBadges certifications={certifications} variant="light" />
        </div>
      </section>
    </>
  );
}
