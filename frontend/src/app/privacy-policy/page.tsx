import React from "react";
import type { Metadata } from "next";
import { getCompany, getSiteUrl } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

const company = getCompany();
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for institutional B2B enquiries submitted on ${company.domain} (${company.brand}).`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Privacy Policy",
        item: `${siteUrl}/privacy-policy`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

      <article className="rounded-card border border-surface-border bg-white p-6 shadow-card sm:p-10">
        <h1 className="font-heading text-3xl font-extrabold text-navy-900">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-ink-muted">
          Entity: {company.brand} &bull; GSTIN: {company.gstin}
        </p>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-ink">
          <section>
            <h2 className="font-heading text-lg font-bold text-navy-900">
              1. Information Collected via B2B Enquiries
            </h2>
            <p className="mt-2 text-ink-muted">
              When you submit a quotation or product enquiry on {company.domain}, we
              collect the contact and institutional details you voluntarily provide: your
              name, hospital or organisation name, organisation category, phone number,
              email address, city, pincode, requested product codes, and notes.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-navy-900">
              2. Browser Local Storage
            </h2>
            <p className="mt-2 text-ink-muted">
              Your selected product configurations and quantities in the enquiry drawer
              are saved locally in your browser&rsquo;s <code>localStorage</code> so your
              quote list persists while you browse the catalogue. No consumer tracking
              cookies, payment credentials, or user accounts are stored on this website.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-navy-900">
              3. Purpose &amp; Use of Information
            </h2>
            <p className="mt-2 text-ink-muted">
              Submitted enquiry information is used strictly to prepare institutional
              quotations, share product specifications and regulatory documentation, and
              coordinate medical device supply or distributorship discussions.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-navy-900">
              4. Contact for Data Requests
            </h2>
            <p className="mt-2 text-ink-muted">
              For questions or data updates, contact {company.brand} at {company.address}{" "}
              or via phone at {company.phone}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
