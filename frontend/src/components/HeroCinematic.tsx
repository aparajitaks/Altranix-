import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { CATALOGUE_PDF_FILENAME, CATALOGUE_PDF_PATH } from "@/lib/catalogue";

interface HeroCinematicProps {
  headline: string;
  subline: string;
  descriptor: string;
  services: string[];
}

export function HeroCinematic({
  headline,
  subline,
  descriptor,
  services,
}: HeroCinematicProps) {
  return (
    <section
      aria-label="ALTRANIX — dialysis, renal care and vascular access solutions"
      className="relative isolate overflow-hidden bg-navy-900"
    >
      <Image
        src="/images/hero/hero-dialysis-centre.webp"
        alt="Dialysis treatment bay with hemodialysis machines and reclining treatment chairs in a modern clinical centre"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Cinematic navy gradient — keeps the clinical environment visible on the right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900 via-navy-900/85 to-navy-900/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900 via-navy-900/10 to-navy-900/50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent"
      />

      <div className="mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl py-20 sm:py-24 lg:py-32">
          <p className="hero-rise inline-flex items-center gap-3 font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-brand-300 sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-brand-400" />
            {descriptor}
          </p>

          <h1 className="hero-rise hero-rise-delay-1 mt-5 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-[3.4rem]">
            {headline}
          </h1>

          <p className="hero-rise hero-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-blue-100 sm:text-lg">
            {subline}
          </p>

          <div className="hero-rise hero-rise-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/products"
              prefetch={false}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-card bg-brand-400 px-6 py-3.5 text-sm font-bold text-navy-900 shadow-card transition-colors hover:bg-white"
            >
              <span>Explore the Product Range</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={CATALOGUE_PDF_PATH}
              download={CATALOGUE_PDF_FILENAME}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-card border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/15"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Catalogue</span>
            </a>
          </div>

          <ul className="hero-rise hero-rise-delay-3 mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-semibold text-blue-100 sm:text-sm">
            {services.map((service) => (
              <li key={service} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-brand-400"
                />
                {service}
              </li>
            ))}
            <li className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              Hospitals, Dialysis Centres &amp; Distributors
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/15 py-4 text-[11px] leading-relaxed text-blue-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Illustrative clinical dialysis environment — not an ALTRANIX-owned facility.
          </p>
          <p className="sm:text-right">
            For use by qualified healthcare professionals only.
          </p>
        </div>
      </div>
    </section>
  );
}
