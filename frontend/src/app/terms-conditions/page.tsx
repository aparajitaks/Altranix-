import React from "react";
import type { Metadata } from "next";
import { getCompany, getSiteUrl } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

const company = getCompany();
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `B2B portal Terms & Conditions governing institutional enquiries and product information on ${company.domain}.`,
  alternates: {
    canonical: "/terms-conditions",
  },
};

export default function TermsConditionsPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Terms & Conditions",
        item: `${siteUrl}/terms-conditions`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />

      <article className="rounded-card border border-surface-border bg-white p-6 shadow-card sm:p-10">
        <h1 className="font-heading text-3xl font-extrabold text-navy-900">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-xs text-ink-muted">
          Entity: {company.brand} &bull; GSTIN: {company.gstin}
        </p>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-ink">
          <section>
            <h2 className="font-heading text-lg font-bold text-navy-900">
              1. Enquiry-Only B2B Portal
            </h2>
            <p className="mt-2 text-ink-muted">
              This website is an informational and quotation-enquiry portal for hospitals,
              dialysis centres, nephrologists, authorised medical distributors, and
              procurement teams. No direct online sales, checkouts, or consumer purchases
              occur on this website.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-navy-900">
              2. Quotations, Codes &amp; Availability
            </h2>
            <p className="mt-2 text-ink-muted">
              Submitting an enquiry list generates a reference number for B2B follow-up
              and does not constitute a binding purchase order. Final product codes,
              packaging quantities, regulatory documentation, and supply terms are
              confirmed against the approved product master and formal proforma invoice
              issued by {company.brand}.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-navy-900">
              3. Regulated Clinical Use
            </h2>
            <p className="mt-2 text-ink-muted">
              All dialysis, vascular access, and biopsy devices listed are intended for
              use exclusively by qualified healthcare professionals in accordance with
              printed Instructions for Use (IFU) and applicable regulations.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-navy-900">
              4. Jurisdiction
            </h2>
            <p className="mt-2 text-ink-muted">
              All commercial supply matters are subject to applicable Indian laws and the
              jurisdiction of courts in Bengaluru, Karnataka.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
