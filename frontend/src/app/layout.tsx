import type { Metadata } from "next";
import { Saira, Inter } from "next/font/google";
import "./globals.css";
import {
  getCategories,
  getCertifications,
  getCompany,
  getSearchIndex,
  getSiteUrl,
} from "@/lib/data";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnquiryDrawer } from "@/components/EnquiryDrawer";
import { Toast } from "@/components/Toast";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { JsonLd } from "@/components/JsonLd";

const saira = Saira({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-saira",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const company = getCompany();
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.brand} — ${company.tagline}`,
    template: `%s | ${company.brand}`,
  },
  description: `${company.descriptor}: Dialysis catheters, CVCs, AV fistula needles, blood tubing, biopsy guns, and vascular access devices for hospitals and dialysis centres across India.`,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: company.brand,
    title: `${company.brand} — ${company.tagline}`,
    description: company.heroSubline,
    images: [
      {
        url: "/images/products/altracath-short-term-catheter-v2-lg.webp",
        width: 1200,
        height: 1200,
        alt: `${company.brand} dialysis and vascular access portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.brand} — ${company.tagline}`,
    description: company.heroSubline,
    images: ["/images/products/altracath-short-term-catheter-v2-lg.webp"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = getCategories();
  const certifications = getCertifications();
  const searchEntries = getSearchIndex();

  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: company.brand,
    legalName: company.legalName,
    url: siteUrl,
    logo: `${siteUrl}/images/brand/altranix-logo.png`,
    telephone: company.phone,
    email: company.emails[0],
    taxID: company.gstin,
    description: `${company.descriptor} — ${company.tagline}`,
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
    <html lang="en" className={`${saira.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-surface-bg text-ink antialiased">
        <JsonLd data={organizationLd} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <EnquiryProvider>
          <Header
            company={company}
            categories={categories}
            searchEntries={searchEntries}
          />
          <main id="main-content" className="flex-1">
            <ErrorBoundary>{children}</ErrorBoundary>
          </main>
          <Footer
            company={company}
            categories={categories}
            certifications={certifications}
          />
          <EnquiryDrawer />
          <WhatsAppFloatingButton whatsappNumber={company.whatsappNumber} />
          <Toast />
        </EnquiryProvider>
      </body>
    </html>
  );
}
