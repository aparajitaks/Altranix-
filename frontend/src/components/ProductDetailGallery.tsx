"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
  const stripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const count = images.length;
  const current = images[selectedIndex] ?? images[0];

  // Single source of truth for the selected image; wraps around in both directions.
  const goTo = (index: number) => {
    if (count === 0) return;
    setSelectedIndex(((index % count) + count) % count);
  };

  // Keep the active thumbnail visible within the horizontal strip.
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = thumbRefs.current[selectedIndex];
    if (!strip || !thumb) return;
    const target = thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2;
    strip.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [selectedIndex]);

  if (!current) return null;

  return (
    <div className="space-y-3">
      <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-card border border-surface-border bg-white p-3 shadow-card sm:p-4">
        <ProductImage
          key={current.lg}
          src={current.lg}
          alt={current.alt || productName}
          width={1200}
          height={900}
          sizes="(min-width: 1024px) 560px, 100vw"
          priority
          className="h-full w-full object-contain"
        />

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(selectedIndex - 1)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-surface-border bg-white/90 text-navy-900 shadow-card backdrop-blur transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 sm:left-3"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(selectedIndex + 1)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-surface-border bg-white/90 text-navy-900 shadow-card backdrop-blur transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 sm:right-3"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div
          ref={stripRef}
          className="flex flex-nowrap gap-3 overflow-x-auto pb-1"
          role="group"
          aria-label="Product views"
        >
          {images.map((img, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={img.sm}
                ref={(el) => {
                  thumbRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`View image ${idx + 1}: ${img.alt}`}
                aria-pressed={active}
                className={`relative h-24 w-24 shrink-0 overflow-hidden rounded-card border-2 bg-white p-1.5 transition-all ${
                  active
                    ? "border-brand-600 ring-2 ring-brand-400/30"
                    : "border-surface-border hover:border-brand-500"
                }`}
              >
                <ProductImage
                  src={img.sm}
                  alt={img.alt}
                  width={96}
                  height={96}
                  sizes="96px"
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
