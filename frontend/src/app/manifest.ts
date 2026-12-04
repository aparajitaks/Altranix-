import type { MetadataRoute } from "next";
import { getCompany } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  const company = getCompany();
  return {
    name: `${company.brand} — ${company.tagline}`,
    short_name: company.legalName,
    description: `${company.descriptor} — Dialysis, vascular access, and interventional medical devices.`,
    start_url: "/",
    display: "standalone",
    background_color: "#F5F9FF",
    theme_color: "#0A1F5C",
    icons: [
      {
        src: "/images/brand/icon-64.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/images/brand/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/images/brand/favicon-badge-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
