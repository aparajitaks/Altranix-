import React from "react";
import type { Metadata } from "next";
import {
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { buildWhatsAppUrl, getCompany, getSiteUrl } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";

const company = getCompany();
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Contact ALTRANIX",
  description: `Contact ${company.brand} in Bengaluru for hospital quotes, dialysis centre supply, and distributor partnerships.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage({
  searchParams,
}: {
  searchParams?: { topic?: string };
}) {
  const isDistributor = searchParams?.topic === "distributor";
  const initialMessage = isDistributor
    ? "We would like to discuss regional distributorship opportunities with ALTRANIX®."
    : "";

  const mapsQuery = encodeURIComponent(company.address);
  const mapsOpenUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact",
        item: `${siteUrl}/contact`,
      },
    ],
  };

  const localBusinessLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.brand,
    url: `${siteUrl}/contact`,
    telephone: company.phone,
    email: company.emails[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.addressParts.street}, ${company.addressParts.locality}`,
      addressLocality: company.addressParts.city,
      addressRegion: company.addressParts.state,
      postalCode: company.addressParts.postalCode,
      addressCountry: "IN",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={localBusinessLd} />

      <Breadcrumbs items={[{ label: "Contact" }]} />

      <div className="mb-8 rounded-card border border-surface-border bg-white p-6 shadow-card sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
          {company.brand} &bull; {company.services.join(" | ")}
        </p>
        <h1 className="mt-1 font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Contact Us
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Reach our Bengaluru procurement and distribution desk for hospital supply
          enquiries, technical datasheets, and regional distributor partnerships.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left info & map */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-card border border-surface-border bg-white p-6 shadow-card">
            <h2 className="font-heading text-xl font-bold text-navy-900">
              Office &amp; Direct Channels
            </h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-bold text-navy-900">Registered Address</dt>
                  <dd className="mt-0.5 leading-relaxed text-ink-muted">
                    {company.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-bold text-navy-900">Phone / WhatsApp</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`tel:${company.phone.replace(/\s+/g, "")}`}
                      className="font-semibold text-brand-600 hover:underline"
                    >
                      {company.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-bold text-navy-900">Emails</dt>
                  <dd className="mt-0.5 space-y-1">
                    {company.emails.map((email) => (
                      <div key={email}>
                        <a
                          href={`mailto:${email}`}
                          className="break-all font-medium text-brand-600 hover:underline"
                        >
                          {email}
                        </a>
                      </div>
                    ))}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-bold text-navy-900">Websites</dt>
                  <dd className="mt-0.5 text-ink-muted">
                    {[company.domain, ...company.alternateDomains].join(" / ")}
                  </dd>
                </div>
              </div>

              {company.businessHours.trim().length > 0 && (
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-bold text-navy-900">Business Hours</dt>
                    <dd className="mt-0.5 text-ink-muted">{company.businessHours}</dd>
                  </div>
                </div>
              )}
            </dl>

            <div className="mt-6 border-t border-surface-border pt-5">
              <a
                href={buildWhatsAppUrl(
                  "Hello ALTRANIX team, I would like to connect regarding your medical devices."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-card bg-navy-900 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-600"
              >
                <MessageCircle className="h-4 w-4 text-brand-300" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Lazy-loaded Google Map with fallback link */}
          <div className="overflow-hidden rounded-card border border-surface-border bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-surface-border px-5 py-3.5">
              <h2 className="font-heading text-base font-bold text-navy-900">
                Location Map (Bengaluru)
              </h2>
              <a
                href={mapsOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 text-xs font-bold text-brand-600 hover:underline"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="relative h-64 w-full bg-surface-bg">
              <iframe
                title="ALTRANIX Bengaluru Office Location Map"
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
            <div className="border-t border-surface-border bg-surface-bg/60 px-5 py-3 text-xs text-ink-muted">
              If the embedded map does not load on your network,{" "}
              <a
                href={mapsOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-600 underline"
              >
                Open in Google Maps
              </a>
              .
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <EnquiryForm
            whatsappNumber={company.whatsappNumber}
            mode="contact"
            initialMessage={initialMessage}
          />
        </div>
      </div>
    </div>
  );
}
