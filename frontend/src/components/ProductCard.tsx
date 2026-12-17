"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import type { Product } from "@/lib/schemas";
import { getProductBrandName, getProductTitleWithoutBrand } from "@/lib/product-display";
import { useEnquiry } from "@/context/EnquiryContext";
import { ProductImage } from "./ProductImage";

interface ProductCardProps {
  product: Product;
  categoryName: string;
  headingAs?: "h2" | "h3";
  priorityImage?: boolean;
}

export function ProductCard({
  product,
  categoryName,
  headingAs = "h3",
  priorityImage = false,
}: ProductCardProps) {
  const { addItem } = useEnquiry();
  const primaryImage = product.images[0];
  const firstVariant = product.variants[0];
  const HeadingTag = headingAs;

  const handleQuickAdd = () => {
    if (!firstVariant) return;
    addItem({
      internalKey: firstVariant.internalKey,
      productSlug: product.slug,
      productName: product.name,
      productLine: product.productLine,
      variantCode: firstVariant.code,
      variantLabel: firstVariant.enquiryLabel,
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-surface-border bg-white shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-card-hover">
      <Link
        href={`/products/${product.slug}`}
        prefetch={false}
        className="relative flex aspect-square w-full items-center justify-center overflow-hidden border-b border-surface-border/70 bg-white p-4"
      >
        <ProductImage
          src={primaryImage?.sm ?? "/images/placeholder-product.svg"}
          alt={primaryImage?.alt ?? product.name}
          width={480}
          height={480}
          sizes="(min-width: 1280px) 320px, (min-width: 640px) 45vw, 92vw"
          priority={priorityImage}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <span className="pointer-events-none absolute left-3 top-3 z-10 text-sm font-extrabold tracking-tight text-navy-800">
          ALTRANIX&reg;
        </span>
        <span className="absolute right-3 top-3 z-10 inline-flex items-center rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-extrabold text-white shadow-sm sm:px-3 sm:py-1.5 sm:text-sm">
          {getProductBrandName(product.productLine)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="truncate font-medium text-brand-600">{categoryName}</span>
          <span className="shrink-0 rounded bg-surface-bg px-2 py-0.5 font-semibold text-navy-700">
            {product.variants.length}{" "}
            {product.variants.length === 1 ? "Config" : "Variants"}
          </span>
        </div>

        <HeadingTag className="font-heading text-lg font-bold leading-snug text-navy-900">
          <Link
            href={`/products/${product.slug}`}
            prefetch={false}
            className="line-clamp-2 transition-colors hover:text-brand-600"
          >
            {getProductTitleWithoutBrand(product.name, product.productLine)}
          </Link>
        </HeadingTag>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Link
            href={`/products/${product.slug}`}
            prefetch={false}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-card border border-brand-600 bg-white px-3 py-2 text-sm font-semibold text-brand-600 transition-colors hover:bg-surface-bg"
          >
            <span>Specs &amp; Sizes</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {product.variants.length === 1 && firstVariant ? (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-card bg-brand-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Enquire</span>
            </button>
          ) : (
            <Link
              href={`/products/${product.slug}#variants-table`}
              prefetch={false}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-card bg-brand-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Select</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
