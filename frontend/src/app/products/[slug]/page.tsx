import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Package,
  ShieldCheck,
  Thermometer,
} from "lucide-react";
import {
  getCategoryBySlug,
  getCompany,
  getProductBySlug,
  getProducts,
  getSiteUrl,
} from "@/lib/data";
import { getProductBrandName, getProductTitleWithoutBrand } from "@/lib/product-display";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProfessionalNotice } from "@/components/ProfessionalNotice";
import { ProductDetailGallery } from "@/components/ProductDetailGallery";
import { SpecTable } from "@/components/SpecTable";
import { VariantTable } from "@/components/VariantTable";
import { ProductCard } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";

const company = getCompany();
const siteUrl = getSiteUrl();

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  const primaryImage = product.images[0];
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | ${company.brand}`,
      description: product.overview,
      url: `${siteUrl}/products/${product.slug}`,
      images: primaryImage
        ? [
            {
              url: primaryImage.lg,
              width: primaryImage.width,
              height: primaryImage.height,
              alt: primaryImage.alt,
            },
          ]
        : undefined,
    },
  };
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.categorySlug);
  const allProducts = getProducts();
  const related = allProducts
    .filter(
      (p) =>
        p.slug !== product.slug &&
        (p.categorySlug === product.categorySlug || p.productLine === product.productLine)
    )
    .slice(0, 3);

  const primaryImage = product.images[0];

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
      ...(category
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: category.name,
              item: `${siteUrl}/products/category/${category.slug}`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: category ? 4 : 3,
        name: product.name,
        item: `${siteUrl}/products/${product.slug}`,
      },
    ],
  };

  // Product JSON-LD strictly WITHOUT price/offers (enquiry-only B2B medical device)
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.displayTitle,
    description: product.overview,
    brand: {
      "@type": "Brand",
      name: `${product.productLine} / ${company.brand}`,
    },
    category: category?.name ?? product.categorySlug,
    image: primaryImage ? `${siteUrl}${primaryImage.lg}` : undefined,
    url: `${siteUrl}/products/${product.slug}`,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={productLd} />

      <Breadcrumbs
        items={[
          { label: "Products", href: "/products" },
          ...(category
            ? [
                {
                  label: category.name,
                  href: `/products/category/${category.slug}`,
                },
              ]
            : []),
          { label: product.name },
        ]}
      />

      <ProfessionalNotice text={company.professionalNotice} />

      {/* Main Product Hero */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ProductDetailGallery images={product.images} productName={product.name} />
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-card border border-surface-border bg-white p-6 shadow-card sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-3.5 py-2 text-white shadow-sm">
                <span className="text-[9px] font-bold uppercase tracking-widest text-blue-100">
                  Brand
                </span>
                <span className="font-heading text-sm font-extrabold">
                  {getProductBrandName(product.productLine)}
                </span>
              </span>
              {category && (
                <Link
                  href={`/products/category/${category.slug}`}
                  className="rounded-full bg-surface-bg px-3 py-1 text-xs font-semibold text-brand-600 hover:bg-brand-600 hover:text-white"
                >
                  {category.name}
                </Link>
              )}
              <span className="rounded-full border border-surface-border bg-white px-3 py-1 text-xs font-semibold text-ink-muted">
                {product.variants.length}{" "}
                {product.variants.length === 1 ? "Configuration" : "Configurations"}
              </span>
            </div>

            <h1 className="mt-4 font-heading text-2xl font-bold leading-tight text-navy-900 sm:text-3xl">
              {getProductTitleWithoutBrand(product.displayTitle, product.productLine)}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
              {product.overview}
            </p>

            {/* Quick metadata pills */}
            {(product.sterilization || product.storageInfo || product.packaging) && (
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {product.sterilization && (
                  <div className="flex items-start gap-2 rounded-lg bg-surface-bg p-3 text-xs">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-navy-900">Sterility</p>
                      <p className="text-ink-muted">{product.sterilization}</p>
                    </div>
                  </div>
                )}
                {product.storageInfo && (
                  <div className="flex items-start gap-2 rounded-lg bg-surface-bg p-3 text-xs">
                    <Thermometer
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-navy-900">Storage</p>
                      <p className="text-ink-muted">{product.storageInfo}</p>
                    </div>
                  </div>
                )}
                {product.packaging && (
                  <div className="flex items-start gap-2 rounded-lg bg-surface-bg p-3 text-xs">
                    <Package
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-navy-900">Supply Form</p>
                      <p className="text-ink-muted">{product.packaging}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#variants-table"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-card bg-brand-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-900"
              >
                <span>Select Variant &amp; Add to Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/enquiry"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-card border border-surface-border bg-surface-bg px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-brand-500"
              >
                <span>Request Institutional Quote</span>
              </Link>
            </div>

            {product.codeFormat && (
              <div className="mt-5 rounded-lg border border-surface-border bg-surface-bg/70 px-4 py-3 text-xs text-navy-900">
                <span className="font-bold">Product Code Format:</span>{" "}
                <span className="font-mono">{product.codeFormat}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Features, Indications, Kit / Pack Contents */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-card border border-surface-border bg-white p-6 shadow-card lg:col-span-6">
          <h2 className="font-heading text-xl font-bold text-navy-900">Key Features</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-ink">
            {product.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6 lg:col-span-6">
          {product.indications.length > 0 && (
            <div className="rounded-card border border-surface-border bg-white p-6 shadow-card">
              <h2 className="font-heading text-xl font-bold text-navy-900">
                Clinical Indications &amp; Applications
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                {product.indications.map((ind) => (
                  <li key={ind} className="flex items-start gap-2.5">
                    <ClipboardCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.clinicalClaims.length > 0 && (
            <div className="rounded-card border border-surface-border bg-white p-6 shadow-card">
              <h2 className="font-heading text-xl font-bold text-navy-900">
                Clinical Design Highlights
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-ink sm:grid-cols-2">
                {product.clinicalClaims.map((claim) => (
                  <li
                    key={claim}
                    className="flex items-start gap-2 rounded-lg bg-surface-bg px-3 py-2"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <span>{claim}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(product.kitContents.length > 0 || product.packContents.length > 0) && (
            <div className="rounded-card border border-surface-border bg-white p-6 shadow-card">
              <h2 className="font-heading text-xl font-bold text-navy-900">
                {product.kitContents.length > 0 ? "Kit Contents" : "Pack Contents"}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {(product.kitContents.length > 0
                  ? product.kitContents
                  : product.packContents
                ).map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-surface-border bg-surface-bg px-3.5 py-1.5 text-xs font-semibold text-navy-900"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* SpecTable (real HTML table) */}
      <div className="mt-8 min-w-0">
        <SpecTable specs={product.specs} />
      </div>

      {/* VariantTable (sortable, searchable HTML table with per-row Add to Enquiry) */}
      <div className="mt-8 min-w-0">
        <VariantTable product={product} />
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="mt-12 border-t border-surface-border pt-10"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2
              id="related-heading"
              className="font-heading text-2xl font-bold text-navy-900"
            >
              Related Devices
            </h2>
            <Link
              href="/products"
              className="text-sm font-semibold text-brand-600 hover:underline"
            >
              View All Products &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                categoryName={
                  getCategoryBySlug(item.categorySlug)?.name ?? item.categorySlug
                }
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
