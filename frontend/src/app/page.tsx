import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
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
  getCompany,
  getFeaturedProducts,
} from "@/lib/data";
import { WaveDivider } from "@/components/WaveDivider";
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
  const company = getCompany();
  const categories = getCategories();
  const counts = getCategoryProductCounts();
  const featuredProducts = getFeaturedProducts();
  const certifications = getCertifications();

  const categoryNameMap = new Map(categories.map((c) => [c.slug, c.name]));

  return (
    <>
      {/* Hero section */}
      <section className="relative overflow-hidden bg-brand-gradient text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-brand-300/15 blur-2xl"
        />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-20 lg:pt-14">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
              <Award className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
              <span>{company.descriptor}</span>
            </span>

            <h1 className="mt-5 font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {company.heroHeadline}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-50 sm:text-lg">
              {company.heroSubline} Serving hospitals, dialysis centres, nephrologists,
              and medical distributors across India.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/products"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-card bg-white px-6 py-3 text-sm font-bold text-navy-900 shadow-card transition-colors hover:bg-surface-bg"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/enquiry"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-card border-2 border-white/60 bg-navy-900/35 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <span>Request a Quote</span>
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-blue-100 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-300" aria-hidden="true" />
                <span>AltraCath™ Catheters</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-300" aria-hidden="true" />
                <span>AltraFlow™ Fistula &amp; Tubing</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-300" aria-hidden="true" />
                <span>AltraCore™ Biopsy Systems</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-2xl border border-white/25 bg-white p-5 text-ink shadow-card-hover">
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/products/altracath-short-term-hemodialysis-catheter"
                  className="group col-span-2 flex items-center gap-4 rounded-xl border border-surface-border bg-surface-bg/50 p-3 transition-colors hover:border-brand-500"
                >
                  <Image
                    src="/images/products/altracath-cm-marked-sm.webp"
                    alt="Altracath centimetre-marked double-lumen hemodialysis catheter with red arterial and blue venous hubs"
                    width={180}
                    height={180}
                    priority
                    className="h-24 w-24 shrink-0 rounded-lg bg-white object-contain p-1 sm:h-28 sm:w-28"
                  />
                  <div className="min-w-0">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                      AltraCath™
                    </span>
                    <p className="font-heading text-base font-bold text-navy-900 group-hover:text-brand-600">
                      Short-Term Hemodialysis Catheter
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      Single, Double &amp; Triple Lumen &bull; Complete Insertion Kit
                    </p>
                  </div>
                </Link>

                <Link
                  href="/products/altraflow-av-fistula-needle"
                  className="group rounded-xl border border-surface-border bg-surface-bg/50 p-3 text-center transition-colors hover:border-brand-500"
                >
                  <Image
                    src="/images/products/altraflow-av-fistula-needle-sm.webp"
                    alt="AltraFlow AV Fistula Needle with back-eye cut"
                    width={160}
                    height={160}
                    priority
                    className="mx-auto h-24 w-24 rounded-lg bg-white object-contain p-1"
                  />
                  <p className="mt-2 font-heading text-xs font-bold text-navy-900 group-hover:text-brand-600">
                    AV Fistula Needle
                  </p>
                </Link>

                <Link
                  href="/products/altraflow-blood-tubing"
                  className="group rounded-xl border border-surface-border bg-surface-bg/50 p-3 text-center transition-colors hover:border-brand-500"
                >
                  <Image
                    src="/images/products/altraflow-blood-tubing-sm.webp"
                    alt="AltraFlow Hemodialysis Blood Tubing"
                    width={160}
                    height={160}
                    priority
                    className="mx-auto h-24 w-24 rounded-lg bg-white object-contain p-1"
                  />
                  <p className="mt-2 font-heading text-xs font-bold text-navy-900 group-hover:text-brand-600">
                    Blood Tubing
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <WaveDivider fillClassName="fill-surface-bg" />
      </section>

      {/* 4 Trust Badges */}
      <section
        aria-label="Quality and supply highlights"
        className="-mt-6 relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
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
