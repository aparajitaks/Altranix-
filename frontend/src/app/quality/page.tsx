import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, FileCheck2, Thermometer, Sparkles } from "lucide-react";
import { getCertifications, getCompany, getSiteUrl } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CertBadges } from "@/components/CertBadges";
import { ProductImage } from "@/components/ProductImage";
import { CTABanner } from "@/components/CTABanner";
import { JsonLd } from "@/components/JsonLd";

const company = getCompany();
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Quality & Certifications",
  description: `Review ${company.brand} regulatory compliance standards including CE, ISO 13485:2016, ISO 9001:2015, GMP Certified manufacturing, and MD Licence (Form MD-42).`,
  alternates: {
    canonical: "/quality",
  },
};

export default function QualityPage() {
  const certifications = getCertifications();

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Quality & Certifications",
        item: `${siteUrl}/quality`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs items={[{ label: "Quality & Certifications" }]} />

      <div className="rounded-card border border-surface-border bg-white p-6 shadow-card sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
          {company.brand} &bull; Regulatory Assurance
        </p>
        <h1 className="mt-1 font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Quality &amp; Certifications
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Quality and patient safety guide our sourcing, storage, and institutional supply
          across every dialysis and vascular-access product line.
        </p>

        <div className="mt-6">
          <CertBadges certifications={certifications} showLink={false} />
        </div>

        {company.mdLicenceNumber.trim().length > 0 && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-card border border-surface-border bg-surface-bg px-4 py-2.5 text-sm font-semibold text-navy-900">
            <FileCheck2 className="h-4 w-4 text-brand-600" aria-hidden="true" />
            <span>MD Licence (Form MD-42): {company.mdLicenceNumber}</span>
          </div>
        )}
      </div>

      {/* Quality pillars */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-card border border-surface-border bg-white p-6 shadow-card">
          <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-bg text-brand-600">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="font-heading text-lg font-bold text-navy-900">
            QMS &amp; GMP Alignment
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Quality systems aligned with ISO 13485:2016 (Medical Devices QMS), ISO
            9001:2015, CE conformity, and GMP Certified manufacturing standards as
            displayed in our product catalogue.
          </p>
        </div>

        <div className="rounded-card border border-surface-border bg-white p-6 shadow-card">
          <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-bg text-brand-600">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="font-heading text-lg font-bold text-navy-900">
            Sterility &amp; Biocompatibility
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Ethylene Oxide (EO) sterilised, non-pyrogenic single-use devices supplied in
            individual sterile packs using medical-grade PVC, biocompatible polyurethane,
            and stainless steel cannulas.
          </p>
        </div>

        <div className="rounded-card border border-surface-border bg-white p-6 shadow-card">
          <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-bg text-brand-600">
            <Thermometer className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="font-heading text-lg font-bold text-navy-900">
            Controlled Storage &amp; Documentation
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Standard device storage specified at 10 &deg;C to 40 &deg;C where printed.
            Official regulatory documentation and certificate copies are supplied upon
            institutional verification request.
          </p>
        </div>
      </div>

      {/* Certificate Pages Gallery */}
      <section aria-labelledby="cert-gallery-heading" className="mt-10">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              id="cert-gallery-heading"
              className="font-heading text-2xl font-bold text-navy-900"
            >
              Quality &amp; Certifications Documents
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Institutional buyers may request verified copies of active regulatory
              certificates via our{" "}
              <Link href="/enquiry" className="font-semibold text-brand-600 underline">
                quote &amp; documentation desk
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col overflow-hidden rounded-card border border-surface-border bg-white shadow-card"
            >
              <div className="flex items-center justify-center bg-surface-bg p-4">
                <ProductImage
                  src={cert.image}
                  alt={cert.imageAlt}
                  width={390}
                  height={510}
                  sizes="288px"
                  className="h-72 w-auto rounded-lg object-contain shadow-sm"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="inline-block self-start rounded-full bg-surface-bg px-3 py-1 text-xs font-bold text-brand-600">
                  {cert.badgeText}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-navy-900">
                  {cert.name} &mdash; {cert.subtitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {cert.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABanner variant="single" />
    </div>
  );
}
