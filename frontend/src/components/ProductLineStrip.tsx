import React from "react";
import Link from "next/link";
import { ArrowRight, Layers, Activity, Crosshair } from "lucide-react";

const PRODUCT_LINES = [
  {
    name: "Altracath™",
    slug: "Altracath",
    focus: "Hemodialysis & Central Venous Catheters",
    summary:
      "Short-term multi-lumen catheters, 14.5 Fr tunnelled cuffed catheters, and polyurethane CVC insertion kits.",
    icon: Activity,
  },
  {
    name: "AltraFlow™",
    slug: "AltraFlow",
    focus: "AV Fistula Needles & Blood Tubing",
    summary:
      "Back-eye cut fistula needles and medical-grade hemodialysis blood lines for smooth extracorporeal flow.",
    icon: Layers,
  },
  {
    name: "AltraCore™",
    slug: "AltraCore",
    focus: "Core Biopsy Solutions",
    summary:
      "Spring-loaded, fully automatic disposable core biopsy guns with echogenic tips across 14G–20G.",
    icon: Crosshair,
  },
];

export function ProductLineStrip() {
  return (
    <section
      aria-labelledby="product-lines-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
            Specialised Brands
          </p>
          <h2
            id="product-lines-heading"
            className="mt-1 font-heading text-2xl font-bold text-navy-900 sm:text-3xl"
          >
            Our Product Lines
          </h2>
        </div>
        <Link
          href="/products"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-navy-900"
        >
          <span>Browse All Devices</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {PRODUCT_LINES.map((line) => {
          const Icon = line.icon;
          return (
            <Link
              key={line.slug}
              href={`/products?line=${encodeURIComponent(line.slug)}`}
              className="group flex flex-col justify-between rounded-card border border-surface-border bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-card-hover"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-bg text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-surface-bg px-3 py-1 text-xs font-semibold text-navy-700">
                    Explore Line
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-navy-900">
                  {line.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-brand-600">{line.focus}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {line.summary}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 group-hover:text-brand-600">
                <span>View {line.name} Range</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
