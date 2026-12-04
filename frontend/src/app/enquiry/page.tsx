import React from "react";
import type { Metadata } from "next";
import { getCompany, getSiteUrl } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryWorkspace } from "@/components/EnquiryWorkspace";
import { JsonLd } from "@/components/JsonLd";

const company = getCompany();
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Request a Quote & Enquiry List",
  description: `Submit an institutional B2B medical device quotation enquiry to ${company.brand} for hospitals, dialysis centres, and distributors.`,
  alternates: {
    canonical: "/enquiry",
  },
};

export default function EnquiryPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Request a Quote",
        item: `${siteUrl}/enquiry`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs items={[{ label: "Request a Quote" }]} />

      <div className="mb-8 rounded-card border border-surface-border bg-white p-6 shadow-card sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
          {company.brand} &bull; Institutional B2B Desk
        </p>
        <h1 className="mt-1 font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Request a Quote &amp; Product Enquiry
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Review your selected medical device codes and quantities below, and provide your
          hospital, dialysis centre, or distributor details to receive a formal B2B
          quotation.
        </p>
      </div>

      <EnquiryWorkspace whatsappNumber={company.whatsappNumber} />
    </div>
  );
}
