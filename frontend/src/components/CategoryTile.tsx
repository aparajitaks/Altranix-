import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/lib/schemas";
import { getProductBrandName } from "@/lib/product-display";
import { ProductImage } from "./ProductImage";

interface CategoryTileProps {
  category: Category;
  productCount: number;
}

export function CategoryTile({ category, productCount }: CategoryTileProps) {
  return (
    <Link
      href={`/products/category/${category.slug}`}
      prefetch={false}
      className="group flex flex-col overflow-hidden rounded-card border border-surface-border bg-white shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-card-hover"
    >
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-surface-bg/60 p-4">
        <ProductImage
          src={category.image}
          alt={category.imageAlt}
          width={400}
          height={300}
          sizes="(min-width: 1280px) 400px, (min-width: 640px) 45vw, 92vw"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <span className="pointer-events-none absolute left-3 top-3 z-10 text-sm font-extrabold tracking-tight text-navy-800">
          ALTRANIX&reg;
        </span>
        <span className="absolute right-3 top-3 z-10 inline-flex items-center rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-extrabold text-white shadow-sm sm:px-3 sm:py-1.5 sm:text-sm">
          {category.productLines.map(getProductBrandName).join(" • ")}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-end gap-2">
          <span className="text-xs font-medium text-ink-muted">
            {productCount} {productCount === 1 ? "Product" : "Products"}
          </span>
        </div>
        <h3 className="font-heading text-lg font-bold text-navy-900 group-hover:text-brand-600">
          {category.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {category.shortDescription}
        </p>
        <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
          <span>View Category</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
