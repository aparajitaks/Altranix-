import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCategories, getCompany, getProductsByCategory, getSiteUrl } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductImage } from "@/components/ProductImage";
import { CTABanner } from "@/components/CTABanner";
import { JsonLd } from "@/components/JsonLd";
import { getProductBrandName } from "@/lib/product-display";

const company = getCompany();
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "All Medical Device Categories",
  description: `Complete category directory of ${company.brand} dialysis, vascular access, and biopsy medical devices.`,
  alternates: {
    canonical: "/all-categories",
  },
};

export default function AllCategoriesPage() {
  const categories = getCategories();

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "All Categories",
        item: `${siteUrl}/all-categories`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs items={[{ label: "All Categories" }]} />

      <div className="mb-8 rounded-card border border-surface-border bg-white p-6 shadow-card sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
          {company.brand} &bull; Portfolio Index
        </p>
        <h1 className="mt-1 font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
          All Medical Device Categories
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Select a clinical category below to review available product lines, technical
          specifications, and institutional procurement configurations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {categories.map((cat) => {
          const catProducts = getProductsByCategory(cat.slug);
          return (
            <section
              key={cat.id}
              aria-labelledby={`cat-${cat.slug}`}
              className="flex flex-col justify-between rounded-card border border-surface-border bg-white p-6 shadow-card"
            >
              <div className="flex flex-col gap-5 sm:flex-row">
                <Link
                  href={`/products/category/${cat.slug}`}
                  className="flex h-32 w-full shrink-0 items-center justify-center rounded-xl border border-surface-border bg-surface-bg/50 p-3 sm:w-36"
                >
                  <ProductImage
                    src={cat.image}
                    alt={cat.imageAlt}
                    width={140}
                    height={140}
                    sizes="144px"
                    className="h-full w-full object-contain"
                  />
                </Link>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-surface-bg px-2.5 py-0.5 text-xs font-bold text-brand-600">
                      {cat.productLines.map(getProductBrandName).join(" • ")}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      {catProducts.length}{" "}
                      {catProducts.length === 1 ? "Product" : "Products"}
                    </span>
                  </div>
                  <h2
                    id={`cat-${cat.slug}`}
                    className="mt-2 font-heading text-xl font-bold text-navy-900"
                  >
                    <Link
                      href={`/products/category/${cat.slug}`}
                      className="hover:text-brand-600"
                    >
                      {cat.name}
                    </Link>
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-surface-border pt-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Devices in this Category
                </p>
                <ul className="space-y-1.5">
                  {catProducts.map((prod) => (
                    <li key={prod.id}>
                      <Link
                        href={`/products/${prod.slug}`}
                        prefetch={false}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-brand-600"
                      >
                        <span>{prod.name}</span>
                        <span className="text-xs font-normal text-ink-muted">
                          ({prod.variants.length}{" "}
                          {prod.variants.length === 1 ? "config" : "variants"})
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-4">
                  <Link
                    href={`/products/category/${cat.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-navy-900"
                  >
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CTABanner variant="single" />
    </div>
  );
}
