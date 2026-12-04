"use client";

import React, { useState } from "react";
import Image, { type ImageProps } from "next/image";

const FALLBACK_SRC = "/images/placeholder-product.svg";

interface ProductImageProps extends Omit<ImageProps, "src" | "alt" | "onError"> {
  src: string;
  alt: string;
  fallbackSrc?: string;
}

export function ProductImage({
  src,
  alt,
  fallbackSrc = FALLBACK_SRC,
  className,
  ...rest
}: ProductImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);

  const isSvg = currentSrc.toLowerCase().endsWith(".svg");

  return (
    <Image
      {...rest}
      src={currentSrc}
      alt={alt || "ALTRANIX medical device"}
      unoptimized={isSvg}
      className={className}
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
    />
  );
}
