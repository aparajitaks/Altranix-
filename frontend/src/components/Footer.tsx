import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import type { Category, CertificationItem, CompanyInfo } from "@/lib/schemas";
import { CATALOGUE_PDF_FILENAME, CATALOGUE_PDF_PATH } from "@/lib/catalogue";
import { CertBadges } from "./CertBadges";

interface FooterProps {
  company: CompanyInfo;
  categories: Category[];
  certifications: CertificationItem[];
}

export function Footer({ company, categories, certifications }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-700 bg-navy-900 text-blue-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Certifications strip */}
        <div className="mb-10 rounded-card border border-white/15 bg-white/5 p-5">
          <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quality &amp; Regulatory Certifications
            </p>
            <p className="text-xs text-blue-200">
              For use by qualified healthcare professionals only
            </p>
          </div>
          <CertBadges certifications={certifications} variant="dark" />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <div className="inline-block rounded-card bg-white px-3.5 py-2">
              <Image
                src="/images/brand/altranix-logo.png"
                alt={`${company.brand} — ${company.tagline}`}
                width={140}
                height={80}
                className="h-10 w-auto"
              />
            </div>
            <p className="mt-4 font-heading text-base font-bold text-white">
              {company.tagline}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-blue-200">
              {company.descriptor}
              <br />
              {company.services.join(" | ")}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-blue-200">
              Regulated B2B supply of dialysis, vascular access, and interventional
              devices for hospitals, dialysis centres, nephrologists, and distributors.
            </p>
            <p className="mt-4 inline-block rounded-md border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-xs font-semibold text-white">
              GSTIN: {company.gstin}
            </p>
            {company.mdLicenceNumber.trim().length > 0 && (
              <p className="mt-2 font-mono text-xs text-blue-100">
                MD Licence: {company.mdLicenceNumber}
              </p>
            )}
          </div>

          {/* Categories column */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Product Categories
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products/category/${cat.slug}`}
                    prefetch={false}
                    className="inline-flex min-h-[36px] items-center text-blue-100 transition-colors hover:text-brand-300"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/all-categories"
                  prefetch={false}
                  className="inline-flex min-h-[36px] items-center font-semibold text-brand-300 hover:text-white"
                >
                  All Categories &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Company &amp; Policies
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={CATALOGUE_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center text-blue-100 hover:text-brand-300"
                >
                  Catalogue
                </a>
              </li>
              <li>
                <a
                  href={CATALOGUE_PDF_PATH}
                  download={CATALOGUE_PDF_FILENAME}
                  className="inline-flex min-h-[36px] items-center text-blue-100 hover:text-brand-300"
                >
                  Download Catalogue
                </a>
              </li>
              <li>
                <Link
                  href="/enquiry"
                  className="inline-flex min-h-[36px] items-center text-blue-100 hover:text-brand-300"
                  prefetch={false}
                >
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link
                  href="/quality"
                  className="inline-flex min-h-[36px] items-center text-blue-100 hover:text-brand-300"
                  prefetch={false}
                >
                  Quality &amp; Certifications
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-flex min-h-[36px] items-center text-blue-100 hover:text-brand-300"
                  prefetch={false}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[36px] items-center text-blue-100 hover:text-brand-300"
                  prefetch={false}
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="inline-flex min-h-[36px] items-center text-blue-100 hover:text-brand-300"
                  prefetch={false}
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-conditions"
                  className="inline-flex min-h-[36px] items-center text-blue-100 hover:text-brand-300"
                  prefetch={false}
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="inline-flex min-h-[36px] items-center text-blue-100 hover:text-brand-300"
                  prefetch={false}
                >
                  Medical Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Registered Office &amp; Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-brand-300"
                  aria-hidden="true"
                />
                <span className="leading-relaxed text-blue-100">{company.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                <a
                  href={`tel:${company.phone.replace(/\s+/g, "")}`}
                  className="text-blue-100 hover:text-white"
                >
                  {company.phone}
                </a>
              </li>
              {company.emails.map((email) => (
                <li key={email} className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <a
                    href={`mailto:${email}`}
                    className="break-all text-blue-100 hover:text-white"
                  >
                    {email}
                  </a>
                </li>
              ))}
              {company.businessHours.trim().length > 0 && (
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span className="text-blue-100">{company.businessHours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-blue-200 sm:flex-row">
          <p>
            &copy; {year} {company.brand}. All rights reserved.
          </p>
          <p>
            Enquiry-only B2B medical device portal &bull; Domains:{" "}
            {[company.domain, ...company.alternateDomains].join(" / ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
