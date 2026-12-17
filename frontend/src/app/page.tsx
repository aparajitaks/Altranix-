import React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardList,
  Crosshair,
  Download,
  Droplets,
  FileText,
  HeartPulse,
  Layers,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Waypoints,
} from "lucide-react";
import {
  getCategories,
  getCategoryProductCounts,
  getCertifications,
  getCompany,
  getFeaturedProducts,
  getProducts,
} from "@/lib/data";
import type { Category, Product } from "@/lib/schemas";
import { getProductBrandName } from "@/lib/product-display";
import { CATALOGUE_PDF_FILENAME, CATALOGUE_PDF_PATH } from "@/lib/catalogue";
import { HeroCinematic } from "@/components/HeroCinematic";
import { CertBadges } from "@/components/CertBadges";
import { ProductImage } from "@/components/ProductImage";
import { ProductCard } from "@/components/ProductCard";

const BRAND_PANELS = [
  {
    name: "AltraCath™",
    line: "Altracath",
    focus: "Hemodialysis & Central Venous Catheters",
    summary:
      "Short-term multi-lumen dialysis catheters, 14.5 Fr tunnelled cuffed long-term catheters, and polyurethane central venous catheter kits with nitinol guidewire.",
    points: [
      "Multiple lumen options: single, double & triple",
      "Straight, curved and pre-curved tip profiles",
      "Centimetre shaft markings & colour-coded hubs",
    ],
    image: "/images/products/altracath-short-term-catheter-v3-lg.webp",
    imageAlt:
      "AltraCath short-term double-lumen hemodialysis catheters with centimetre depth markings, fixation wings and colour-coded hubs",
  },
  {
    name: "AltraFlow™",
    line: "AltraFlow",
    focus: "AV Fistula Needles & Hemodialysis Blood Tubing",
    summary:
      "Back-eye cut arteriovenous fistula needles in 15G–17G and medical-grade transparent PVC blood lines for smooth, reliable extracorporeal circulation.",
    points: [
      "Back-eye cut for optimal blood flow",
      "Rotating & fixed wing configurations",
      "Pre-pump and post-pump line options",
    ],
    image: "/images/products/altraflow-av-fistula-needle-v3-lg.webp",
    imageAlt:
      "AltraFlow AV fistula needles with rotating and fixed wings and back-eye cut detail",
  },
  {
    name: "AltraCore™",
    line: "AltraCore",
    focus: "Core Biopsy & Interventional Access Solutions",
    summary:
      "Spring-loaded, fully automatic disposable core biopsy guns across 14G–20G with echogenic tips and a 19 mm sample notch for solid-organ procedures.",
    points: [
      "10 mm / 20 mm sampling throw length",
      "Echogenic, centimetre-marked needle",
      "Sterile single-use disposable design",
    ],
    image: "/images/products/altracore-biopsy-gun-v3-lg.webp",
    imageAlt:
      "AltraCore disposable core biopsy gun with spring-loaded actuator and centimetre-marked echogenic needle",
  },
];

const CARE_AREAS = [
  {
    icon: Droplets,
    title: "Dialysis Access",
    description:
      "Catheters, fistula needles and blood lines for hemodialysis and renal replacement therapy.",
  },
  {
    icon: Waypoints,
    title: "Vascular Access",
    description:
      "Central venous catheters, introducer needles and guidewires for secure venous access.",
  },
  {
    icon: HeartPulse,
    title: "Critical Care",
    description:
      "Reliable consumables for intensive care, acute settings and prolonged catheterisation.",
  },
  {
    icon: Crosshair,
    title: "Diagnostic Biopsy",
    description:
      "Disposable core biopsy instruments for solid-organ and tissue sampling procedures.",
  },
];

const WHY_CHOOSE = [
  {
    title: "Quality-Focused Sourcing",
    description:
      "Devices sourced from certified manufacturing partners and supplied against documented quality standards.",
  },
  {
    title: "Regulatory Documentation",
    description:
      "Regulatory and quality documentation available to support institutional procurement and tenders.",
  },
  {
    title: "Institutional B2B Supply",
    description:
      "Structured supply for hospitals, dialysis centres, nephrologists and authorised distribution partners.",
  },
  {
    title: "Reliable Distribution Support",
    description:
      "Order handling, logistics coordination and replenishment support across Indian clinical networks.",
  },
  {
    title: "Dedicated Clinical Support",
    description:
      "Responsive assistance for product selection, sizing, kit contents and specification queries.",
  },
];

const SUPPLY_STEPS = [
  {
    title: "Enquiry & Specification",
    description:
      "Share your product codes, French sizes, gauges and quantities through the enquiry workspace.",
  },
  {
    title: "Quotation & Documentation",
    description:
      "Receive formal institutional pricing along with the regulatory and quality documentation you require.",
  },
  {
    title: "Supply & Coordination",
    description:
      "We coordinate order fulfilment and logistics to your hospital, dialysis centre or distribution hub.",
  },
  {
    title: "Ongoing Support",
    description:
      "Continued assistance for replenishment, product queries and specification guidance.",
  },
];

const FAQS = [
  {
    q: "Who can place an order or request a quotation?",
    a: "ALTRANIX® operates as an enquiry-only B2B portal for qualified healthcare professionals and institutions — hospitals, dialysis centres, clinics, pharmacies and authorised distributors.",
  },
  {
    q: "How do I find the right size, gauge or configuration?",
    a: "Each product page lists specifications, variant tables and packaging details. Add the exact configurations to your enquiry list so our team can quote precisely.",
  },
  {
    q: "Are quality and regulatory documents available?",
    a: "Yes. Quality and regulatory information referenced across the catalogue — including our quality management and conformity documentation — can be provided to support procurement and tender requirements.",
  },
  {
    q: "Do you supply outside Bengaluru?",
    a: "Our distribution supports hospitals, dialysis centres and partners across India. Share your location with your enquiry so we can advise on supply and logistics.",
  },
  {
    q: "Can I become a distribution partner?",
    a: "We welcome enquiries from regional medical device distributors and hospital pharmacies. Use the distributor enquiry option and our team will follow up.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  const isLight = tone === "light";
  return (
    <div
      className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
      data-reveal
    >
      <p
        className={`text-xs font-bold uppercase tracking-[0.16em] ${
          isLight ? "text-brand-300" : "text-brand-600"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2.5 font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-[2rem] ${
          isLight ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            isLight ? "text-blue-100" : "text-ink-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function CategoryMosaicTile({
  category,
  productCount,
  className = "",
  delay = 0,
}: {
  category: Category;
  productCount: number;
  className?: string;
  delay?: number;
}) {
  const brand = category.productLines.map(getProductBrandName).join(" • ");
  return (
    <Link
      href={`/products/category/${category.slug}`}
      data-reveal
      style={{ transitionDelay: `${delay}ms` }}
      className={`group relative flex min-h-[220px] flex-col overflow-hidden rounded-card border border-surface-border bg-white shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-card-hover ${className}`}
    >
      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-surface-bg/50 p-5">
        <ProductImage
          src={category.image}
          alt={category.imageAlt}
          width={560}
          height={420}
          sizes="(min-width: 1024px) 420px, (min-width: 768px) 45vw, 92vw"
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span className="pointer-events-none absolute left-3 top-3 z-10 text-sm font-extrabold tracking-tight text-navy-800">
          ALTRANIX&reg;
        </span>
        <span className="absolute right-3 top-3 z-10 inline-flex items-center rounded-lg bg-brand-600 px-2.5 py-1 text-[11px] font-extrabold text-white shadow-sm">
          {brand}
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-surface-border/70 p-4">
        <div className="min-w-0">
          <h3 className="truncate font-heading text-base font-bold text-navy-900 group-hover:text-brand-600">
            {category.name}
          </h3>
          <p className="mt-0.5 text-xs text-ink-muted">
            {productCount} {productCount === 1 ? "product" : "products"}
          </p>
        </div>
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-bg text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const categories = getCategories();
  const products = getProducts();
  const featured = getFeaturedProducts();
  const certifications = getCertifications();
  const company = getCompany();

  const productCounts = getCategoryProductCounts();
  const categoryNameBySlug = new Map(categories.map((c) => [c.slug, c.name]));
  const totalConfigurations = products.reduce((total, p) => total + p.variants.length, 0);
  const brandCount = new Set(
    products.map((p) => p.productLine).filter((line) => line !== "ALTRANIX")
  ).size;

  const stats = [
    { value: `${categories.length}`, label: "Product Categories" },
    { value: `${brandCount}`, label: "Specialised Brands" },
    { value: `${totalConfigurations}`, label: "Product Configurations" },
  ];

  const [featureCategory, ...restCategories] = categories;

  return (
    <>
      {/* 1. Cinematic hero */}
      <HeroCinematic
        headline={company.heroHeadline}
        subline={company.heroSubline}
        descriptor={company.descriptor}
        services={company.services}
      />

      {/* 2. Credentials & portfolio at a glance */}
      <section aria-label="Quality credentials and portfolio at a glance" className="border-b border-surface-border bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-9 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7" data-reveal>
            <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              Quality-led supply for regulated clinical procurement
            </p>
            <div className="mt-4">
              <CertBadges certifications={certifications} variant="light" />
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-4 lg:col-span-5">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
                className="rounded-card border border-surface-border bg-surface-bg/50 px-4 py-5 text-center"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-heading text-3xl font-extrabold text-navy-900">
                    {stat.value}
                  </span>
                  <span className="mt-1 block break-words text-xs font-semibold leading-snug text-ink-muted">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. About ALTRANIX */}
      <section
        aria-labelledby="about-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative" data-reveal>
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-card border border-surface-border shadow-card">
              <ProductImage
                src="/images/about/dialysis-facility.webp"
                alt="Dialysis treatment area with hemodialysis machines and clinical seating"
                width={1600}
                height={1280}
                sizes="(min-width: 1024px) 600px, 92vw"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/10 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 text-white">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                  <Stethoscope className="h-5 w-5 text-brand-300" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold">
                    Bengaluru, India
                  </p>
                  <p className="text-xs text-blue-100">
                    Regulated B2B supply for clinical procurement
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div data-reveal style={{ transitionDelay: "120ms" }}>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
              About ALTRANIX&reg;
            </p>
            <h2
              id="about-heading"
              className="mt-2.5 font-heading text-2xl font-bold leading-tight text-navy-900 sm:text-3xl lg:text-[2rem]"
            >
              Healthcare-focused devices, backed by dependable supply
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {company.brand} is an Indian healthcare products company engaged in the
              sales, marketing and distribution of medical devices and healthcare
              consumables — focused on nephrology, dialysis, vascular access and critical
              care.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Rather than consumer retail, our portal operates as a direct technical
              reference and B2B quotation channel for qualified medical institutions and
              authorised distribution partners.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Hospitals & tertiary nephrology",
                "Dialysis centres & clinics",
                "Interventional clinicians",
                "Distributors & hospital pharmacies",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/about"
                prefetch={false}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-card bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-card transition-colors hover:bg-navy-900"
              >
                <span>Discover ALTRANIX&reg;</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/quality"
                prefetch={false}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-card border border-surface-border bg-white px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-brand-500"
              >
                <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden="true" />
                <span>Quality &amp; Certifications</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Product portfolio mosaic */}
      <section
        aria-labelledby="portfolio-heading"
        className="border-y border-surface-border bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div data-reveal>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                Our Product Range
              </p>
              <h2
                id="portfolio-heading"
                className="mt-2.5 font-heading text-2xl font-bold leading-tight text-navy-900 sm:text-3xl lg:text-[2rem]"
              >
                Devices for dialysis, access &amp; intervention
              </h2>
            </div>
            <Link
              href="/products"
              prefetch={false}
              data-reveal
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-navy-900"
            >
              <span>View the full catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featureCategory && (
              <CategoryMosaicTile
                category={featureCategory}
                productCount={productCounts.get(featureCategory.slug) ?? 0}
                className="md:col-span-2 lg:col-span-2 lg:min-h-[420px]"
              />
            )}
            {restCategories.map((cat, index) => (
              <CategoryMosaicTile
                key={cat.id}
                category={cat}
                productCount={productCounts.get(cat.slug) ?? 0}
                delay={(index + 1) * 60}
              />
            ))}
            <Link
              href="/products"
              data-reveal
              className="group flex min-h-[220px] flex-col justify-between rounded-card bg-brand-gradient p-6 text-white shadow-card transition-transform hover:-translate-y-0.5 lg:col-span-2 md:col-span-1"
            >
              <div className="flex items-center justify-between">
                <Layers className="h-8 w-8 text-brand-300" aria-hidden="true" />
                <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                  Catalogue
                </span>
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold">
                  Explore the complete ALTRANIX&reg; range
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-blue-50">
                  Browse every category, specification and variant configuration across
                  our specialised product lines.
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold">
                  <span>Browse all products</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Flagship brands */}
      <section
        aria-labelledby="brands-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <SectionHeading
          eyebrow="Specialised Product Lines"
          title={
            <>
              Three brands, one standard of quality
            </>
          }
          description="Our portfolio is organised around dedicated brands for catheters, extracorporeal flow and interventional access — each engineered for clinical reliability."
          align="center"
        />

        <div className="mt-14 space-y-16 lg:space-y-24">
          {BRAND_PANELS.map((brand, index) => {
            const reversed = index % 2 === 1;
            return (
              <div
                key={brand.line}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                <div
                  data-reveal
                  className={`relative overflow-hidden rounded-card border border-surface-border bg-gradient-to-br from-white via-[#F2F8FF] to-[#DCEEFF] shadow-card ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <div className="relative flex aspect-[4/3] items-center justify-center p-6 sm:p-8">
                    <ProductImage
                      src={brand.image}
                      alt={brand.imageAlt}
                      width={1080}
                      height={810}
                      sizes="(min-width: 1024px) 560px, 92vw"
                      className="h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(10,31,92,0.14)]"
                    />
                  </div>
                  <span className="absolute left-4 top-4 text-sm font-extrabold tracking-tight text-navy-800">
                    ALTRANIX&reg;
                  </span>
                  <span className="absolute right-4 top-4 inline-flex items-center rounded-lg bg-brand-600 px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                    {brand.name}
                  </span>
                </div>

                <div
                  data-reveal
                  style={{ transitionDelay: "100ms" }}
                  className={reversed ? "lg:order-1" : ""}
                >
                  <p className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-brand-600">
                    {brand.focus}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
                    {brand.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {brand.summary}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {brand.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
                        <BadgeCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/products?line=${encodeURIComponent(brand.line)}`}
                    className="mt-7 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-navy-900"
                  >
                    <span>Explore {brand.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Featured devices */}
      <section
        aria-labelledby="featured-heading"
        className="border-y border-surface-border bg-surface-bg py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div data-reveal>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                Featured Devices
              </p>
              <h2
                id="featured-heading"
                className="mt-2.5 font-heading text-2xl font-bold leading-tight text-navy-900 sm:text-3xl lg:text-[2rem]"
              >
                Clinically proven core range
              </h2>
            </div>
            <Link
              href="/products"
              prefetch={false}
              data-reveal
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-navy-900"
            >
              <span>View all products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="-mx-4 mt-9 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 [scrollbar-width:thin]">
            {featured.map((product: Product, index) => (
              <div
                key={product.id}
                data-reveal
                style={{ transitionDelay: `${index * 60}ms` }}
                className="w-[82%] min-w-[264px] max-w-[340px] shrink-0 snap-start sm:w-auto sm:min-w-[300px]"
              >
                <ProductCard
                  product={product}
                  categoryName={categoryNameBySlug.get(product.categorySlug) ?? ""}
                  headingAs="h3"
                  priorityImage={index < 2}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Clinical focus */}
      <section
        aria-labelledby="clinical-heading"
        className="relative isolate overflow-hidden bg-navy-900 py-16 text-white lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(0,185,223,0.5) 0, transparent 45%), radial-gradient(circle at 85% 75%, rgba(0,92,185,0.6) 0, transparent 45%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="Clinical Focus"
            title="Built around the realities of renal & vascular care"
            description="Our consumables support the day-to-day workflows of dialysis units, critical care departments and interventional teams."
          />

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {CARE_AREAS.map((area, index) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  data-reveal
                  style={{ transitionDelay: `${index * 90}ms` }}
                  className="border-t border-white/15 pt-6"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-brand-300">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Why choose ALTRANIX */}
      <section
        aria-labelledby="why-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Why ALTRANIX&reg;
            </p>
            <h2
              id="why-heading"
              className="mt-2.5 font-heading text-2xl font-bold leading-tight text-navy-900 sm:text-3xl lg:text-[2rem]"
            >
              A dependable procurement partner
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              We combine clinically relevant product ranges with the documentation and
              supply reliability that institutional buyers expect.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/enquiry"
                prefetch={false}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-card bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-card transition-colors hover:bg-navy-900"
              >
                <ClipboardList className="h-4 w-4" aria-hidden="true" />
                <span>Request a Quote</span>
              </Link>
              <a
                href={`tel:${company.phone.replace(/\s+/g, "")}`}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-card border border-surface-border bg-white px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-brand-500"
              >
                <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                <span>{company.phone}</span>
              </a>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {WHY_CHOOSE.map((item, index) => (
              <li
                key={item.title}
                data-reveal
                style={{ transitionDelay: `${index * 70}ms` }}
                className="flex gap-5 border-b border-surface-border py-5 first:pt-0 last:border-b-0"
              >
                <span
                  aria-hidden="true"
                  className="font-heading text-sm font-extrabold tabular-nums text-brand-600"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. Quality & compliance */}
      <section
        aria-labelledby="quality-heading"
        className="border-y border-surface-border bg-white py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5" data-reveal>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Quality &amp; Compliance
            </p>
            <h2
              id="quality-heading"
              className="mt-2.5 font-heading text-2xl font-bold leading-tight text-navy-900 sm:text-3xl lg:text-[2rem]"
            >
              Sourced and documented to recognised standards
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              Our devices are supplied from certified manufacturing partners, with quality
              and regulatory documentation available to support institutional
              procurement and tender requirements.
            </p>
            <div className="mt-6">
              <CertBadges certifications={certifications} variant="light" />
            </div>
          </div>

          <ul className="lg:col-span-7">
            {certifications.map((cert, index) => (
              <li
                key={cert.id}
                data-reveal
                style={{ transitionDelay: `${index * 60}ms` }}
                className="flex items-start gap-4 rounded-card border border-surface-border bg-surface-bg/40 p-5 [&:not(:first-child)]:mt-3"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-card">
                  <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-navy-900">
                    {cert.name}
                    <span className="ml-2 text-xs font-semibold text-ink-muted">
                      {cert.subtitle}
                    </span>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {cert.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Supply & distribution */}
      <section
        aria-labelledby="supply-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <SectionHeading
          eyebrow="How We Work"
          title="From enquiry to institutional supply"
          description="A clear, documentation-first process designed for hospitals, dialysis centres and distribution partners."
          align="center"
        />

        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SUPPLY_STEPS.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
              className="relative rounded-card border border-surface-border bg-white p-6 shadow-card"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient font-heading text-sm font-extrabold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-heading text-base font-bold text-navy-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
              {index < SUPPLY_STEPS.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute -right-3 top-9 hidden h-5 w-5 text-brand-400 lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* 11. FAQ */}
      <section
        aria-labelledby="faq-heading"
        className="border-y border-surface-border bg-surface-bg py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-4" data-reveal>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Common Questions
            </p>
            <h2
              id="faq-heading"
              className="mt-2.5 font-heading text-2xl font-bold leading-tight text-navy-900 sm:text-3xl"
            >
              Answers for institutional buyers
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Can&rsquo;t find what you need? Our team is happy to help with specifications,
              kit contents and documentation.
            </p>
            <Link
              href="/contact"
              prefetch={false}
              className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-navy-900"
            >
              <span>Contact our team</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            {FAQS.map((faq, index) => (
              <details
                key={faq.q}
                data-reveal
                style={{ transitionDelay: `${index * 50}ms` }}
                className="group border-b border-surface-border py-1 first:border-t"
              >
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-heading text-base font-bold text-navy-900 marker:content-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-surface-border bg-white text-brand-600 transition-transform group-open:rotate-45">
                    <span aria-hidden="true" className="text-lg leading-none">
                      +
                    </span>
                  </span>
                </summary>
                <p className="pb-5 pr-10 text-sm leading-relaxed text-ink-muted">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Catalogue download */}
      <section
        aria-labelledby="catalogue-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-card bg-brand-gradient p-8 text-white shadow-card sm:p-12 lg:grid-cols-2">
          <div data-reveal>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-300">
              Product Catalogue
            </p>
            <h2
              id="catalogue-heading"
              className="mt-2.5 font-heading text-2xl font-bold leading-tight sm:text-3xl"
            >
              Download the complete ALTRANIX&reg; catalogue
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-blue-50 sm:text-base">
              Explore the full range — including product photography, specifications,
              variant matrices and kit contents — in a single reference document.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={CATALOGUE_PDF_PATH}
                download={CATALOGUE_PDF_FILENAME}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-card bg-white px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-surface-bg"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Catalogue (PDF)</span>
              </a>
              <a
                href={CATALOGUE_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-card border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View in Browser</span>
              </a>
            </div>
          </div>

          <div className="relative flex justify-center" data-reveal style={{ transitionDelay: "120ms" }}>
            <div className="relative w-full max-w-sm rounded-card border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-600">
                  <FileText className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-white">
                    ALTRANIX&reg; Product Catalogue
                  </p>
                  <p className="text-xs text-blue-100">Complete clinical reference</p>
                </div>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm text-blue-50">
                {[
                  `${categories.length} product categories`,
                  "Specifications & variant matrices",
                  "Kit contents & packaging details",
                ].map((line) => (
                  <li key={line} className="flex items-center gap-2.5">
                    <Sparkles className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Partner & contact */}
      <section
        aria-labelledby="partner-heading"
        className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
      >
        <h2 id="partner-heading" className="sr-only">
          Partner with ALTRANIX
        </h2>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div
            data-reveal
            className="flex flex-col justify-between rounded-card border border-surface-border bg-white p-8 shadow-card"
          >
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-bg text-brand-600">
                <ClipboardList className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                Request institutional pricing
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Add exact sizes, gauges and tubing configurations to your enquiry list and
                receive formal institutional pricing and documentation.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/enquiry"
                prefetch={false}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-card bg-brand-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-900"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                prefetch={false}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-card border border-surface-border bg-white px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-brand-500"
              >
                <span>Contact Sales</span>
              </Link>
            </div>
          </div>

          <div
            data-reveal
            style={{ transitionDelay: "100ms" }}
            className="relative flex flex-col justify-between overflow-hidden rounded-card bg-navy-900 p-8 text-white shadow-card"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-brand-600/25 blur-2xl"
            />
            <div className="relative">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-brand-300">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold sm:text-2xl">
                Partner with ALTRANIX&reg;
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-blue-100">
                We welcome enquiries from hospitals, dialysis centres and authorised
                distributors across India. Our team supports sales, marketing, distribution
                and tender supply.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-blue-100">
                {["Sales support", "Marketing collateral", "Tender assistance"].map(
                  (item) => (
                    <li key={item} className="inline-flex items-center gap-2">
                      <Activity className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
            <div className="relative mt-7">
              <Link
                href="/contact?topic=distributor"
                prefetch={false}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-card bg-white px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-surface-bg"
              >
                <span>Become a Distribution Partner</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
