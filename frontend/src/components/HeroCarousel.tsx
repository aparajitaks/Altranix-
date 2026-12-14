"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Droplets,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface HeroSlide {
  id: string;
  eyebrow: string;
  brandLeft: string;
  brandRight: string;
  brandMark: string;
  headline: string;
  subline: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  mainImage: string;
  mainImageAlt: string;
  detailImage: string;
  detailImageAlt: string;
  detailCaption: string;
  pillars: Array<{
    label: string;
    iconKey:
      "shield" | "layers" | "branch" | "sparkles" | "droplets" | "crosshair" | "activity";
  }>;
}

const SLIDES: HeroSlide[] = [
  {
    id: "altracath-short-term",
    eyebrow: "OUR FLAGSHIP BRAND",
    brandLeft: "ALTRA",
    brandRight: "CATH",
    brandMark: "™",
    headline: "Dialysis & Renal Care. Vascular Access Solutions.",
    subline:
      "A complete range of dialysis and vascular access products for hospitals, dialysis centres, and clinical procurement.",
    primaryCtaLabel: "Explore Products",
    primaryCtaHref: "/products",
    secondaryCtaLabel: "Request a Quote",
    secondaryCtaHref: "/enquiry",
    mainImage: "/images/hero/hero-altracath-pair.webp",
    mainImageAlt:
      "Altracath multi-lumen short-term hemodialysis catheters showing centimetre shaft markings, fixation wings, and colour-coded hubs",
    detailImage: "/images/hero/hero-soft-tip-circle.webp",
    detailImageAlt: "Close-up of Altracath Infinity Transition Soft Tip",
    detailCaption: "Infinity Transition Soft Tip",
    pillars: [
      { label: "Multiple Lumen Options", iconKey: "shield" },
      { label: "Multiple Sizes & Lengths", iconKey: "layers" },
      { label: "Straight / Curved / Pre-curved", iconKey: "branch" },
      { label: "Biocompatible Polyurethane", iconKey: "sparkles" },
    ],
  },
  {
    id: "altracath-long-term-cvc",
    eyebrow: "PROLONGED & CRITICAL ACCESS",
    brandLeft: "ALTRA",
    brandRight: "CATH",
    brandMark: "™",
    headline: "Long-Term Tunnelled & Central Venous Catheters",
    subline:
      "14.5 Fr Dacron-cuffed hemodialysis catheters and polyurethane CVC kits with nitinol guidewire and fluoroscopy visibility.",
    primaryCtaLabel: "Explore Catheters",
    primaryCtaHref: "/products/category/hemodialysis-catheters",
    secondaryCtaLabel: "Request a Quote",
    secondaryCtaHref: "/enquiry",
    mainImage: "/images/hero/hero-long-term.webp",
    mainImageAlt:
      "Altracath 14.5 Fr long-term tunnelled cuffed double-lumen hemodialysis catheter",
    detailImage: "/images/products/altracath-cvc-kit-v2-sm.webp",
    detailImageAlt:
      "Altracath Triple Lumen Central Venous Catheter complete placement kit",
    detailCaption: "Complete Sterile CVC & Catheter Kits",
    pillars: [
      { label: "14.5 Fr Dacron Cuffed", iconKey: "shield" },
      { label: "8.5–12 Fr CVC Range", iconKey: "layers" },
      { label: "Radiopaque Fluoroscopy", iconKey: "activity" },
      { label: "EO Sterile, Non-Pyrogenic", iconKey: "sparkles" },
    ],
  },
  {
    id: "altraflow-line",
    eyebrow: "EXTRACORPOREAL FLOW LINE",
    brandLeft: "ALTRA",
    brandRight: "FLOW",
    brandMark: "™",
    headline: "AV Fistula Needles & Hemodialysis Blood Tubing",
    subline:
      "Back-eye cut fistula needles in 15G–17G and transparent medical-grade PVC blood lines with colour-coded ports.",
    primaryCtaLabel: "Explore AltraFlow™",
    primaryCtaHref: "/products?line=AltraFlow",
    secondaryCtaLabel: "Request a Quote",
    secondaryCtaHref: "/enquiry",
    mainImage: "/images/hero/hero-blood-tubing.webp",
    mainImageAlt:
      "AltraFlow hemodialysis blood tubing set with colour-coded arterial and venous connectors",
    detailImage: "/images/products/altraflow-av-fistula-needle-detail-sm.webp",
    detailImageAlt: "AltraFlow AV Fistula Needle with Back-Eye Cut detail",
    detailCaption: "AV Needle With Back-Eye Cut",
    pillars: [
      { label: "Smooth Blood Flow", iconKey: "droplets" },
      { label: "Rotating & Fixed Wings", iconKey: "branch" },
      { label: "Pre-Pump & Post-Pump", iconKey: "layers" },
      { label: "DEHP & Latex-Free Options", iconKey: "shield" },
    ],
  },
  {
    id: "altracore-vascular-accessories",
    eyebrow: "BIOPSY & VASCULAR INTERVENTION",
    brandLeft: "ALTRA",
    brandRight: "CORE",
    brandMark: "™",
    headline: "Disposable Core Biopsy Guns & Access Accessories",
    subline:
      "Spring-loaded automatic core biopsy guns (14G–20G), 18 introducer needle styles, and 0.035 in J-tip nitinol guidewires.",
    primaryCtaLabel: "Explore Biopsy & Access",
    primaryCtaHref: "/products/category/biopsy-solutions",
    secondaryCtaLabel: "Request a Quote",
    secondaryCtaHref: "/enquiry",
    mainImage: "/images/hero/hero-guidewire.webp",
    mainImageAlt:
      "ALTRANIX guidewire coiled in dispenser hoop with angled and straight distal tip profiles",
    detailImage: "/images/products/altracore-biopsy-gun-v2-sm.webp",
    detailImageAlt: "AltraCore Disposable Core Biopsy Gun with depth-marked needle",
    detailCaption: "AltraCore™ 14G–20G Biopsy Gun",
    pillars: [
      { label: "10 / 20 mm Throw Length", iconKey: "crosshair" },
      { label: "19 mm Sample Notch", iconKey: "layers" },
      { label: "18 Introducer Variants", iconKey: "activity" },
      { label: "0.035 in Nitinol J-Tip", iconKey: "shield" },
    ],
  },
];

function PillarIcon({ iconKey }: { iconKey: HeroSlide["pillars"][number]["iconKey"] }) {
  const cls = "h-6 w-6 text-brand-600";
  switch (iconKey) {
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "branch":
      return <GitBranch className={cls} aria-hidden="true" />;
    case "droplets":
      return <Droplets className={cls} aria-hidden="true" />;
    case "crosshair":
      return <Crosshair className={cls} aria-hidden="true" />;
    case "activity":
      return <Activity className={cls} aria-hidden="true" />;
    case "sparkles":
    default:
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentSlide = SLIDES[activeIndex] ?? SLIDES[0]!;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="ALTRANIX featured clinical product lines"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goPrev();
        if (e.key === "ArrowRight") goNext();
      }}
      className="relative overflow-hidden border-b border-surface-border bg-gradient-to-br from-white via-[#F2F8FF] to-[#DCEEFF]"
    >
      {/* Sweeping diagonal sky-blue curves matching reference banner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 560"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="heroCurve1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D6ECFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#9ED4FA" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="heroCurve2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00A8F0" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#4FDCEC" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path
          d="M640,0 C790,140 820,380 620,560 L1440,560 L1440,0 Z"
          fill="url(#heroCurve1)"
        />
        <path
          d="M960,560 C1120,340 1240,160 1440,80 L1440,220 C1280,310 1160,440 1070,560 Z"
          fill="url(#heroCurve2)"
        />
      </svg>

      {/* Desktop Left / Right carousel buttons */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous featured product slide"
        className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-surface-border bg-white/95 text-navy-900 shadow-card transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white md:inline-flex lg:left-5"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next featured product slide"
        className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-surface-border bg-white/95 text-navy-900 shadow-card transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white md:inline-flex lg:right-5"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 pb-14 pt-8 sm:px-8 lg:grid-cols-12 lg:px-14 lg:pb-16 lg:pt-12">
        {/* Left editorial typography column */}
        <div className="lg:col-span-6">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-navy-900 sm:text-sm">
            {currentSlide.eyebrow}
          </p>

          <div
            aria-hidden="true"
            className="mt-1 font-heading text-4xl font-extrabold italic leading-none tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="text-navy-900">{currentSlide.brandLeft}</span>
            <span className="text-brand-600">{currentSlide.brandRight}</span>
            <sup className="ml-0.5 text-2xl font-bold not-italic text-navy-900 sm:text-3xl">
              {currentSlide.brandMark}
            </sup>
          </div>

          {activeIndex === 0 ? (
            <h1 className="mt-2 font-heading text-2xl font-extrabold leading-tight text-navy-900 sm:text-3xl">
              {currentSlide.headline}
            </h1>
          ) : (
            <h2 className="mt-2 font-heading text-2xl font-extrabold leading-tight text-navy-900 sm:text-3xl">
              {currentSlide.headline}
            </h2>
          )}

          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-navy-700 sm:text-base">
            {currentSlide.subline}
          </p>

          {/* 4 inline feature pillars like reference banner */}
          <div className="mt-6 grid grid-cols-2 divide-surface-border/80 sm:grid-cols-4 sm:divide-x">
            {currentSlide.pillars.map((pillar, idx) => (
              <div
                key={pillar.label}
                className={`flex flex-col items-center py-2 text-center ${
                  idx === 0 ? "sm:pl-0 sm:pr-3" : "sm:px-3"
                }`}
              >
                <PillarIcon iconKey={pillar.iconKey} />
                <span className="mt-2 text-xs font-semibold leading-snug text-navy-900">
                  {pillar.label}
                </span>
              </div>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <Link
              href={currentSlide.primaryCtaHref}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-card bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-card transition-colors hover:bg-navy-900"
            >
              <span>{currentSlide.primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={currentSlide.secondaryCtaHref}
              className="inline-flex min-h-[48px] items-center justify-center rounded-card border-2 border-brand-600 bg-white px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-surface-bg"
            >
              {currentSlide.secondaryCtaLabel}
            </Link>
          </div>
        </div>

        {/* Right full-bleed transparent product visual + circular detail callout */}
        <div className="relative flex min-h-[300px] items-center justify-center sm:min-h-[360px] lg:col-span-6 lg:min-h-[410px]">
          <Image
            key={currentSlide.mainImage}
            src={currentSlide.mainImage}
            alt={currentSlide.mainImageAlt}
            width={760}
            height={660}
            priority={activeIndex === 0}
            className="relative z-10 max-h-[340px] w-auto object-contain drop-shadow-[0_14px_24px_rgba(10,31,92,0.16)] sm:max-h-[400px]"
          />

          {/* Circular detail bubble matching reference "Infinity Transition Soft Tip" */}
          <div className="absolute bottom-0 right-1 z-20 flex flex-col items-center sm:right-4">
            <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-white shadow-card-hover sm:h-32 sm:w-32">
              <Image
                key={currentSlide.detailImage}
                src={currentSlide.detailImage}
                alt={currentSlide.detailImageAlt}
                width={200}
                height={200}
                priority={activeIndex === 0}
                className="h-full w-full object-contain p-1"
              />
            </div>
            <span className="mt-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-center text-[11px] font-bold text-navy-900 shadow-sm sm:text-xs">
              {currentSlide.detailCaption}
            </span>
          </div>
        </div>
      </div>

      {/* Carousel indicators & mobile prev/next */}
      <div className="relative z-20 flex items-center justify-center gap-3 pb-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface-border bg-white text-navy-900 shadow-sm md:hidden"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Choose featured slide"
        >
          {SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
                onClick={() => setActiveIndex(idx)}
                className="inline-flex min-h-[44px] min-w-[24px] items-center justify-center px-1"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all ${
                    active
                      ? "w-7 bg-brand-600"
                      : "w-2.5 border border-brand-500/60 bg-white hover:bg-brand-400/50"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface-border bg-white text-navy-900 shadow-sm md:hidden"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
