import React from "react";
import { ShieldCheck, Sparkles, Truck, Stethoscope } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Certified Quality",
    detail: "CE, ISO 13485:2016, ISO 9001:2015 & GMP",
  },
  {
    icon: Sparkles,
    title: "Sterile Single-Use",
    detail: "Ethylene Oxide (EO) sterilised devices",
  },
  {
    icon: Truck,
    title: "Pan-India Supply",
    detail: "Hospitals, dialysis centres & distributors",
  },
  {
    icon: Stethoscope,
    title: "Clinical Portfolio",
    detail: "Dialysis, vascular access & biopsy lines",
  },
];

export function TrustBadges() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {TRUST_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="flex items-center gap-3 rounded-card border border-surface-border bg-white px-4 py-3.5 shadow-card"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-bg text-brand-600">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-heading text-sm font-bold text-navy-900">{item.title}</p>
              <p className="truncate text-xs text-ink-muted">{item.detail}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
