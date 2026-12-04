"use client";

import React from "react";
import { CheckCircle2, Info, AlertCircle, X } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

export function Toast() {
  const { toast, dismissToast, setDrawerOpen } = useEnquiry();

  if (!toast) return null;

  const icon =
    toast.tone === "success" ? (
      <CheckCircle2
        className="h-5 w-5 shrink-0 text-semantic-success"
        aria-hidden="true"
      />
    ) : toast.tone === "error" ? (
      <AlertCircle className="h-5 w-5 shrink-0 text-semantic-danger" aria-hidden="true" />
    ) : (
      <Info className="h-5 w-5 shrink-0 text-brand-400" aria-hidden="true" />
    );

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 right-4 z-50 flex max-w-sm items-center gap-3 rounded-card border border-surface-border bg-white px-4 py-3 text-sm text-ink shadow-card-hover sm:bottom-6 sm:right-20"
    >
      {icon}
      <div className="flex-1">
        <p className="font-medium leading-snug text-ink">{toast.text}</p>
        {toast.tone === "success" && (
          <button
            type="button"
            onClick={() => {
              dismissToast();
              setDrawerOpen(true);
            }}
            className="mt-1 text-xs font-semibold text-brand-600 underline-offset-2 hover:underline"
          >
            View Enquiry List
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-bg hover:text-ink"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
