import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { getCertifications, getCompany, getSiteUrl } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CertBadges } from "@/components/CertBadges";
import { ProductLineStrip } from "@/components/ProductLineStrip";
import { CTABanner } from "@/components/CTABanner";
import { JsonLd } from "@/components/JsonLd";

const company = getCompany();
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "About ALTRANIX",
  description: `Learn about ${company.brand} (${company.descriptor}), our dialysis and vascular access product lines, and our institutional supply operations in Bengaluru, India.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const certifications = getCertifications();

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "About ALTRANIX",
        item: `${siteUrl}/about`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs items={[{ label: "About ALTRANIX" }]} />

      <section className="rounded-card bg-brand-gradient p-8 text-white shadow-card sm:p-12">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-300">
          {company.descriptor}
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
          About {company.brand}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-blue-50 sm:text-lg">
          {company.tagline}. {company.brand} is an Indian supplier of dialysis,
          vascular-access, and interventional medical devices serving hospitals, dialysis
          centres, nephrologists, distributors, and institutional procurement teams.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {company.services.map((service) => (
            <span
              key={service}
              className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white"
            >
              {service}
            </span>
          ))}
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-card border border-surface-border bg-white p-6 shadow-card lg:col-span-7 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            Clinical Focus &amp; B2B Supply Scope
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            Based in Bengaluru, Karnataka, {company.brand} focuses exclusively on
            regulated clinical devices for nephrology, critical care, vascular access, and
            solid-organ biopsy workflows. Rather than consumer retail, our portal operates
            as a direct technical reference and B2B quotation channel for qualified
            medical institutions.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-ink">
            {[
              "Hospitals & tertiary nephrology departments",
              "Standalone and institutional hemodialysis centres",
              "Interventional clinicians & nephrologists",
              "Regional medical device distributors & hospital pharmacies",
            ].map((audience) => (
              <li key={audience} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                <span>{audience}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-card bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-900"
            >
              <span>Browse Catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/quality"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-card border border-surface-border bg-surface-bg px-5 py-2.5 text-sm font-semibold text-navy-900 hover:border-brand-500"
            >
              <span>Quality &amp; Certifications</span>
            </Link>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-card border border-surface-border bg-white p-6 shadow-card">
            <div className="mb-3 flex items-center gap-2 text-brand-600">
              <Building2 className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-lg font-bold text-navy-900">
                Corporate Details
              </h2>
            </div>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="font-semibold text-navy-900">Registered Address</dt>
                <dd className="mt-0.5 text-ink-muted">{company.address}</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-900">GSTIN</dt>
                <dd className="mt-0.5 font-mono text-ink">{company.gstin}</dd>
              </div>
              {company.mdLicenceNumber.trim().length > 0 && (
                <div>
                  <dt className="font-semibold text-navy-900">MD Licence</dt>
                  <dd className="mt-0.5 font-mono text-ink">{company.mdLicenceNumber}</dd>
                </div>
              )}
              <div>
                <dt className="font-semibold text-navy-900">Phone / WhatsApp</dt>
                <dd className="mt-0.5 text-ink-muted">{company.phone}</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-900">Emails</dt>
                <dd className="mt-0.5 space-y-0.5 text-ink-muted">
                  {company.emails.map((email) => (
                    <div key={email}>{email}</div>
                  ))}
                </dd>
              </div>
              {company.businessHours.trim().length > 0 && (
                <div>
                  <dt className="font-semibold text-navy-900">Business Hours</dt>
                  <dd className="mt-0.5 text-ink-muted">{company.businessHours}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="rounded-card border border-surface-border bg-white p-6 shadow-card">
            <div className="mb-3 flex items-center gap-2 text-brand-600">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-lg font-bold text-navy-900">
                Compliance Standards
              </h2>
            </div>
            <CertBadges certifications={certifications} showLink />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <ProductLineStrip />
      </div>

      <div className="mt-2 rounded-card border border-surface-border bg-surface-bg p-6 text-sm text-ink-muted">
        <div className="flex items-start gap-2.5">
          <Layers className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
          <p>{company.professionalNotice}</p>
        </div>
      </div>

      <CTABanner variant="dual" />
    </div>
  );
}
