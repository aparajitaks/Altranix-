"use client";

import React, { useEffect, useState } from "react";
import { Info, X } from "lucide-react";

const NOTICE_KEY = "altranix_hcp_notice_dismissed";

export function ProfessionalNotice({ text }: { text: string }) {
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(NOTICE_KEY) === "1") {
        setDismissed(true);
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setMounted(true);
    }
  }, []);

  if (mounted && dismissed) {
    return null;
  }

  return (
    <div
      role="note"
      className="mb-6 flex items-start justify-between gap-3 rounded-card border border-brand-500/30 bg-white px-4 py-3 text-sm text-navy-900 shadow-card"
    >
      <div className="flex items-start gap-2.5 pt-1">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
        <p className="leading-snug">{text}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          setDismissed(true);
          try {
            window.sessionStorage.setItem(NOTICE_KEY, "1");
          } catch {
            // Ignore
          }
        }}
        aria-label="Dismiss healthcare professional notice"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-bg hover:text-navy-900"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
