import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCategories,
  getCategoryBySlug,
  getCompany,
  getProductsByCategory,
  getSiteUrl,
} from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { CatalogueSkeletonGrid } from "@/components/Skeleton";
import { JsonLd } from "@/components/JsonLd";
import { CTABanner } from "@/components/CTABanner";
import { getProductBrandName } from "@/lib/product-display";

const company = getCompany();
const siteUrl = getSiteUrl();

export function generateStaticParams() {
  return getCategories().map((cat) => ({ slug: cat.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const category = getCategoryBySlug(params.slug);
  if (!category) {
    return {
      title: "Category Not Found",
    };
  }
  return {
    title: category.name,
    description: category.description,
    alternates: {
      canonical: `/products/category/${category.slug}`,
    },
    openGraph: {
      title: `${category.name} | ${company.brand}`,
      description: category.description,
      url: `${siteUrl}/products/category/${category.slug}`,
    },
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) {
    notFound();
  }

  const categories = getCategories();
  const categoryProducts = getProductsByCategory(category.slug);
  if (categoryProducts.length === 0) {
    notFound();
  }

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
      {
        "@type": "ListItem",
        position: 3,
        name: category.name,
        item: `${siteUrl}/products/category/${category.slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs
        items={[{ label: "Products", href: "/products" }, { label: category.name }]}
      />

      <div className="mb-8 rounded-card border border-surface-border bg-white p-6 shadow-card sm:p-8">
        <span className="inline-block rounded-full bg-surface-bg px-3 py-1 text-xs font-bold text-brand-600">
          {category.productLines.map(getProductBrandName).join(" • ")}
        </span>
        <h1 className="mt-3 font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
          {category.name}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {category.description}
        </p>
      </div>

      <Suspense fallback={<CatalogueSkeletonGrid count={3} />}>
        <CatalogueBrowser
          products={categoryProducts}
          categories={categories}
          lockedCategorySlug={category.slug}
        />
      </Suspense>

      <CTABanner variant="single" />
    </div>
  );
}
