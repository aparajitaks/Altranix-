import React from "react";
import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { getCompany, getSiteUrl } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

const company = getCompany();
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Medical Device Disclaimer",
  description: `Clinical use disclaimer for regulated dialysis and vascular access medical devices supplied by ${company.brand}.`,
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Medical Disclaimer",
        item: `${siteUrl}/disclaimer`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs items={[{ label: "Medical Disclaimer" }]} />

      <article className="rounded-card border border-surface-border bg-white p-6 shadow-card sm:p-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-surface-bg px-3.5 py-1.5 text-xs font-bold text-navy-900">
          <AlertTriangle className="h-4 w-4 text-brand-600" aria-hidden="true" />
          <span>Regulated Medical Devices</span>
        </div>

        <h1 className="font-heading text-3xl font-extrabold text-navy-900">
          Medical Device &amp; Regulatory Disclaimer
        </h1>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-ink">
          <div className="rounded-card border border-brand-500/30 bg-surface-bg p-5 font-medium text-navy-900">
            {company.professionalNotice}
          </div>

          <section>
            <h2 className="font-heading text-lg font-bold text-navy-900">
              Clinical Reference Only
            </h2>
            <p className="mt-2 text-ink-muted">
              Product specifications, French sizes, needle gauges, lengths, kit contents,
              and configurations presented on {company.domain} are transcribed from
              product catalogue reference materials for institutional procurement and
              clinical awareness. They do not substitute for the printed Instructions for
              Use (IFU) accompanying each sterile device or clinical judgement by a
              licensed practitioner.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-navy-900">
              Single-Use &amp; Sterility Precautions
            </h2>
            <p className="mt-2 text-ink-muted">
              Single-use sterile medical devices must not be re-sterilised or reused.
              Inspect sterile barrier packaging integrity and verify product codes and
              storage conditions prior to clinical deployment.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
