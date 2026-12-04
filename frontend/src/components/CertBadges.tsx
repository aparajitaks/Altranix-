import React from "react";
import Link from "next/link";
import { Award, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import type { CertificationItem } from "@/lib/schemas";

interface CertBadgesProps {
  certifications: CertificationItem[];
  variant?: "light" | "dark";
  showLink?: boolean;
}

function getCertIcon(id: string) {
  switch (id) {
    case "cert-ce":
      return ShieldCheck;
    case "cert-iso-13485":
    case "cert-iso-9001":
      return Award;
    case "cert-gmp":
      return CheckCircle2;
    default:
      return FileCheck2;
  }
}

export function CertBadges({
  certifications,
  variant = "light",
  showLink = true,
}: CertBadgesProps) {
  const isDark = variant === "dark";

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {certifications.map((cert) => {
        const Icon = getCertIcon(cert.id);
        return (
          <Link
            key={cert.id}
            href="/quality"
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-card border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              isDark
                ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                : "border-surface-border bg-white text-navy-900 shadow-card hover:border-brand-500 hover:bg-surface-bg"
            }`}
            title={`${cert.name} — ${cert.subtitle}`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 ${
                isDark ? "text-brand-300" : "text-brand-600"
              }`}
              aria-hidden="true"
            />
            <span>{cert.name}</span>
            <span
              className={`hidden text-xs font-normal sm:inline ${
                isDark ? "text-blue-100" : "text-ink-muted"
              }`}
            >
              ({cert.subtitle})
            </span>
          </Link>
        );
      })}
      {showLink && (
        <Link
          href="/quality"
          className={`inline-flex min-h-[44px] items-center px-2 text-xs font-semibold underline-offset-4 hover:underline ${
            isDark ? "text-brand-300" : "text-brand-600"
          }`}
        >
          View Quality &amp; Certifications &rarr;
        </Link>
      )}
    </div>
  );
}
