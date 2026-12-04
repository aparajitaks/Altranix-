"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, MessageCircle, Send } from "lucide-react";
import {
  CustomerTypeValues,
  EnquiryRequestSchema,
  UrgencyValues,
  type EnquiryItem,
  type EnquiryRequestInput,
} from "@/lib/schemas";
import { useEnquiry } from "@/context/EnquiryContext";

interface EnquiryFormProps {
  whatsappNumber: string;
  mode?: "quote" | "contact";
  initialMessage?: string;
}

function buildEncodedWhatsAppMessage(
  values: Partial<EnquiryRequestInput>,
  items: EnquiryItem[],
  whatsappNumber: string
): string {
  const lines: string[] = [
    "Hello ALTRANIX Team,",
    "Please share a B2B quote / product response for:",
    "",
    `Name: ${values.name || "Not provided"}`,
    `Organisation: ${values.organisation || "Not provided"} (${
      values.customerType || "Hospital"
    })`,
    `Phone: ${values.phone || "Not provided"}`,
    `Email: ${values.email || "Not provided"}`,
    `Location: ${values.city || ""} ${values.pincode ? `- ${values.pincode}` : ""}`.trim(),
    `Urgency: ${values.urgency || "Standard"}`,
  ];

  if (items.length > 0) {
    lines.push("", "Requested Items:");
    items.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. ${item.productName} | ${item.variantLabel} | Qty: ${item.quantity}`
      );
    });
  }

  if (values.message && values.message.trim().length > 0) {
    lines.push("", `Notes: ${values.message.trim()}`);
  }

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function EnquiryForm({
  whatsappNumber,
  mode = "quote",
  initialMessage = "",
}: EnquiryFormProps) {
  const { items, mounted, clearItems } = useEnquiry();
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [lastSubmittedValues, setLastSubmittedValues] =
    useState<EnquiryRequestInput | null>(null);
  const [lastSubmittedItems, setLastSubmittedItems] = useState<EnquiryItem[]>([]);

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<EnquiryRequestInput>({
    resolver: zodResolver(EnquiryRequestSchema),
    defaultValues: {
      name: "",
      organisation: "",
      customerType: "Hospital",
      phone: "",
      email: "",
      city: "",
      pincode: "",
      urgency: "Standard (7–14 days)",
      message: initialMessage,
      items: [],
      enquiryType: mode,
      website: "",
    },
  });

  useEffect(() => {
    if (initialMessage) {
      reset((prev) => ({ ...prev, message: initialMessage }));
    }
  }, [initialMessage, reset]);

  const onSubmit = async (formData: EnquiryRequestInput) => {
    setSubmitting(true);
    setApiError(null);

    const attachedItems = mode === "quote" && mounted ? items : [];
    const payload: EnquiryRequestInput = {
      ...formData,
      items: attachedItems,
      enquiryType: mode,
    };

    setLastSubmittedValues(payload);
    setLastSubmittedItems(attachedItems);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        reference?: string;
        error?: string;
      };

      if (!response.ok || !json.ok || !json.reference) {
        setApiError(
          json.error ||
            "We could not send your enquiry by email right now. Please send your enquiry immediately via WhatsApp below."
        );
        return;
      }

      setSubmittedRef(json.reference);
      if (mode === "quote" && attachedItems.length > 0) {
        clearItems();
      }
      reset();
    } catch {
      setApiError(
        "Unable to reach the enquiry server. Please send your complete request directly via WhatsApp below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    const waShareUrl = buildEncodedWhatsAppMessage(
      lastSubmittedValues ?? {},
      lastSubmittedItems,
      whatsappNumber
    );

    return (
      <div
        role="status"
        aria-live="polite"
        data-testid="enquiry-success"
        className="rounded-card border border-semantic-success/40 bg-white p-6 shadow-card sm:p-8"
      >
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-semantic-success">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="font-heading text-2xl font-bold text-navy-900">
          Enquiry Received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Thank you for contacting ALTRANIX®. Your institutional request has been logged
          with the reference number below:
        </p>

        <div className="my-5 inline-block rounded-card border border-surface-border bg-surface-bg px-5 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Enquiry Reference
          </p>
          <p
            data-testid="enquiry-reference-id"
            className="mt-1 font-mono text-xl font-extrabold text-navy-900"
          >
            {submittedRef}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={waShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-card bg-navy-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-600"
          >
            <MessageCircle className="h-4 w-4 text-brand-300" aria-hidden="true" />
            <span>Also Share on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="inline-flex min-h-[44px] items-center rounded-card border border-surface-border bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-surface-bg"
          >
            Submit Another Enquiry
          </button>
          <Link
            href="/products"
            className="inline-flex min-h-[44px] items-center rounded-card px-4 py-2.5 text-sm font-semibold text-brand-600 hover:underline"
          >
            Return to Catalogue &rarr;
          </Link>
        </div>
      </div>
    );
  }

  const currentValues = lastSubmittedValues ?? getValues();
  const fallbackWaHref = buildEncodedWhatsAppMessage(
    currentValues,
    mode === "quote" && mounted ? items : [],
    whatsappNumber
  );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-card border border-surface-border bg-white p-6 shadow-card sm:p-8"
    >
      <h2 className="font-heading text-xl font-bold text-navy-900">
        {mode === "contact"
          ? "Send an Institutional Message"
          : "Organisation & Contact Details"}
      </h2>
      <p className="mt-1 text-sm text-ink-muted">
        All enquiries are handled directly by the ALTRANIX® B2B supply team.
      </p>

      {/* Honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`website-${mode}`}>Website</label>
        <input
          id={`website-${mode}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {apiError && (
        <div
          role="alert"
          data-testid="enquiry-api-error"
          className="mt-5 rounded-card border border-semantic-danger/40 bg-red-50 p-4 text-sm text-ink"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-semantic-danger"
              aria-hidden="true"
            />
            <div className="flex-1">
              <p className="font-semibold text-navy-900">{apiError}</p>
              <a
                href={fallbackWaHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="whatsapp-fallback-btn"
                className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-card bg-navy-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-600"
              >
                <MessageCircle className="h-4 w-4 text-brand-300" aria-hidden="true" />
                <span>Send Enquiry via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`name-${mode}`}
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Full Name <span className="text-semantic-danger">*</span>
          </label>
          <input
            id={`name-${mode}`}
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `name-err-${mode}` : undefined}
            {...register("name")}
            className="min-h-[44px] w-full rounded-card border border-surface-border bg-white px-3.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
          />
          {errors.name && (
            <p
              id={`name-err-${mode}`}
              role="alert"
              className="mt-1 text-xs font-medium text-semantic-danger"
            >
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`organisation-${mode}`}
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Hospital / Organisation Name <span className="text-semantic-danger">*</span>
          </label>
          <input
            id={`organisation-${mode}`}
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={errors.organisation ? `org-err-${mode}` : undefined}
            {...register("organisation")}
            className="min-h-[44px] w-full rounded-card border border-surface-border bg-white px-3.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
          />
          {errors.organisation && (
            <p
              id={`org-err-${mode}`}
              role="alert"
              className="mt-1 text-xs font-medium text-semantic-danger"
            >
              {errors.organisation.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`customerType-${mode}`}
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Organisation Type <span className="text-semantic-danger">*</span>
          </label>
          <select
            id={`customerType-${mode}`}
            aria-invalid={Boolean(errors.customerType)}
            {...register("customerType")}
            className="min-h-[44px] w-full rounded-card border border-surface-border bg-white px-3.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
          >
            {CustomerTypeValues.map((val) => (
              <option key={val} value={val}>
                {val}
              </option>
            ))}
          </select>
          {errors.customerType && (
            <p role="alert" className="mt-1 text-xs font-medium text-semantic-danger">
              {errors.customerType.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`urgency-${mode}`}
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Requirement Urgency <span className="text-semantic-danger">*</span>
          </label>
          <select
            id={`urgency-${mode}`}
            aria-invalid={Boolean(errors.urgency)}
            {...register("urgency")}
            className="min-h-[44px] w-full rounded-card border border-surface-border bg-white px-3.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
          >
            {UrgencyValues.map((val) => (
              <option key={val} value={val}>
                {val}
              </option>
            ))}
          </select>
          {errors.urgency && (
            <p role="alert" className="mt-1 text-xs font-medium text-semantic-danger">
              {errors.urgency.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`phone-${mode}`}
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Phone / WhatsApp Number <span className="text-semantic-danger">*</span>
          </label>
          <input
            id={`phone-${mode}`}
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `phone-err-${mode}` : undefined}
            {...register("phone")}
            className="min-h-[44px] w-full rounded-card border border-surface-border bg-white px-3.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
          />
          {errors.phone && (
            <p
              id={`phone-err-${mode}`}
              role="alert"
              className="mt-1 text-xs font-medium text-semantic-danger"
            >
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`email-${mode}`}
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Work Email <span className="text-semantic-danger">*</span>
          </label>
          <input
            id={`email-${mode}`}
            type="email"
            autoComplete="email"
            placeholder="procurement@hospital.org"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `email-err-${mode}` : undefined}
            {...register("email")}
            className="min-h-[44px] w-full rounded-card border border-surface-border bg-white px-3.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
          />
          {errors.email && (
            <p
              id={`email-err-${mode}`}
              role="alert"
              className="mt-1 text-xs font-medium text-semantic-danger"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`city-${mode}`}
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            City <span className="text-semantic-danger">*</span>
          </label>
          <input
            id={`city-${mode}`}
            type="text"
            autoComplete="address-level2"
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? `city-err-${mode}` : undefined}
            {...register("city")}
            className="min-h-[44px] w-full rounded-card border border-surface-border bg-white px-3.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
          />
          {errors.city && (
            <p
              id={`city-err-${mode}`}
              role="alert"
              className="mt-1 text-xs font-medium text-semantic-danger"
            >
              {errors.city.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`pincode-${mode}`}
            className="mb-1.5 block text-sm font-semibold text-navy-900"
          >
            Pincode <span className="text-semantic-danger">*</span>
          </label>
          <input
            id={`pincode-${mode}`}
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="560036"
            aria-invalid={Boolean(errors.pincode)}
            aria-describedby={errors.pincode ? `pin-err-${mode}` : undefined}
            {...register("pincode")}
            className="min-h-[44px] w-full rounded-card border border-surface-border bg-white px-3.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
          />
          {errors.pincode && (
            <p
              id={`pin-err-${mode}`}
              role="alert"
              className="mt-1 text-xs font-medium text-semantic-danger"
            >
              {errors.pincode.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor={`message-${mode}`}
          className="mb-1.5 block text-sm font-semibold text-navy-900"
        >
          Additional Notes / Specifications Required
        </label>
        <textarea
          id={`message-${mode}`}
          rows={4}
          placeholder="Specify delivery timeline, tender terms, or specific documentation needed..."
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
          className="w-full rounded-card border border-surface-border bg-white p-3.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
        />
        {errors.message && (
          <p role="alert" className="mt-1 text-xs font-medium text-semantic-danger">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-card bg-brand-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{submitting ? "Submitting Enquiry..." : "Submit Quote Enquiry"}</span>
        </button>

        <a
          href={fallbackWaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-card border border-surface-border bg-surface-bg px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-brand-500"
        >
          <MessageCircle className="h-4 w-4 text-brand-600" aria-hidden="true" />
          <span>Send Directly via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
