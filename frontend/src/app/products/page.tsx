import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  getCategories,
  getCategoryProductCounts,
  getCompany,
  getProducts,
  getSiteUrl,
} from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { CategoryTile } from "@/components/CategoryTile";
import { CatalogueSkeletonGrid } from "@/components/Skeleton";
import { JsonLd } from "@/components/JsonLd";
import { CTABanner } from "@/components/CTABanner";

const company = getCompany();
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Medical Device Catalogue",
  description: `Browse ${company.brand} dialysis catheters, central venous catheters, AV fistula needles, blood tubing, biopsy guns, and vascular access accessories.`,
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: `Medical Device Catalogue | ${company.brand}`,
    description:
      "Filter ALTRANIX® hemodialysis catheters, CVCs, AV fistula needles, blood lines, biopsy guns, and accessories.",
    url: `${siteUrl}/products`,
  },
};

export default function ProductsPage() {
  const products = getProducts();
  const categories = getCategories();
  const categoryCounts = getCategoryProductCounts();

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${siteUrl}/products`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs items={[{ label: "Products" }]} />

      <div className="mb-8 rounded-card border border-surface-border bg-white p-6 shadow-card sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
          {company.brand} &bull; Clinical Catalogue
        </p>
        <h1 className="mt-1 font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Medical Device Catalogue
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Explore regulated dialysis, vascular access, and interventional medical devices.
          Select any device to inspect technical specifications, size matrices, and add
          exact codes to your B2B quote enquiry.
        </p>
      </div>

      <section
        id="product-categories"
        aria-labelledby="product-categories-heading"
        className="mb-10 scroll-mt-28"
      >
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
            Browse the Portfolio
          </p>
          <h2
            id="product-categories-heading"
            className="mt-1 font-heading text-xl font-bold text-navy-900 sm:text-2xl"
          >
            Products by Category
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Browse the full range by clinical product category, then select a device for
            its specifications and available configurations.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <CategoryTile
              key={category.id}
              category={category}
              productCount={categoryCounts.get(category.slug) ?? 0}
            />
          ))}
        </div>
      </section>

      <Suspense fallback={<CatalogueSkeletonGrid count={6} />}>
        <CatalogueBrowser products={products} categories={categories} />
      </Suspense>

      <CTABanner variant="single" />
    </div>
  );
}
