import React from "react";
import Link from "next/link";
import { ArrowRight, Building2, ClipboardList } from "lucide-react";

interface CTABannerProps {
  variant?: "dual" | "single";
  title?: string;
  description?: string;
}

export function CTABanner({
  variant = "dual",
  title = "Institutional Procurement & Bulk Supply",
  description = "Supplying hospitals, dialysis centres, nephrologists, and medical distributors across India with certified dialysis and vascular access devices.",
}: CTABannerProps) {
  if (variant === "single") {
    return (
      <section
        aria-label="Request a quote"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-start justify-between gap-6 rounded-card bg-brand-gradient p-8 text-white shadow-card-hover md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-50 sm:text-base">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/enquiry"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-card bg-white px-5 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-surface-bg"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-card border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <span>Contact Sales</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Enquiry and distribution options"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-card bg-brand-gradient p-8 text-white shadow-card">
          <div>
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-brand-300">
              <ClipboardList className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-2xl font-bold">
              Request a Hospital or Clinic Quote
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-50">
              Add exact French sizes, gauges, and tubing configurations to your enquiry
              list and receive formal institutional pricing and documentation.
            </p>
          </div>
          <div className="mt-6">
            <Link
              href="/enquiry"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-card bg-white px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-surface-bg"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-card border border-surface-border bg-white p-8 shadow-card">
          <div>
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-bg text-brand-600">
              <Building2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-navy-900">
              Become a Distributor
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Partner with ALTRANIX® across regional hospital and dialysis networks. Our
              team supports sales, marketing, distribution, and tender supply.
            </p>
          </div>
          <div className="mt-6">
            <Link
              href="/contact?topic=distributor"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-card bg-navy-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-600"
            >
              <span>Become a Distributor</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
