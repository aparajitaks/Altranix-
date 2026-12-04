"use client";

import React, { useState } from "react";
import type { ProductImage as ProductImageType } from "@/lib/schemas";
import { ProductImage } from "./ProductImage";

export function ProductDetailGallery({
  images,
  productName,
}: {
  images: ProductImageType[];
  productName: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = images[selectedIndex] ?? images[0];

  if (!current) return null;

  return (
    <div className="space-y-3">
      <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-card border border-surface-border bg-white p-6 shadow-card">
        <ProductImage
          key={current.lg}
          src={current.lg}
          alt={current.alt || productName}
          width={current.width}
          height={current.height}
          priority
          className="h-full w-full object-contain"
        />
      </div>

      {images.length > 1 && (
        <div className="flex flex-wrap gap-3" role="group" aria-label="Product views">
          {images.map((img, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={img.sm}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View image ${idx + 1}: ${img.alt}`}
                aria-pressed={active}
                className={`relative h-20 w-20 overflow-hidden rounded-card border-2 bg-white p-1.5 transition-all ${
                  active
                    ? "border-brand-600 ring-2 ring-brand-400/30"
                    : "border-surface-border hover:border-brand-500"
                }`}
              >
                <ProductImage
                  src={img.sm}
                  alt={img.alt}
                  width={80}
                  height={80}
                  className="h-full w-full object-contain"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
