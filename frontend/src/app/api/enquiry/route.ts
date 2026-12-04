import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getCompany } from "@/lib/data";
import { EnquiryRequestSchema, type EnquiryRequestInput } from "@/lib/schemas";
import { escapeHtml, generateEnquiryReference, sanitizeText } from "@/lib/sanitize";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

interface RateEntry {
  timestamps: number[];
}

const rateLimitStore = new Map<string, RateEntry>();

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown-ip";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(ip) ?? { timestamps: [] };
  const recent = entry.timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)
    );
    rateLimitStore.set(ip, { timestamps: recent });
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  rateLimitStore.set(ip, { timestamps: recent });
  return { allowed: true, retryAfterSec: 0 };
}

function buildEmailContent(
  reference: string,
  data: EnquiryRequestInput
): { subject: string; text: string; html: string } {
  const subject = `[${reference}] ${
    data.enquiryType === "contact" ? "B2B Contact" : "Quote Enquiry"
  } — ${sanitizeText(data.organisation)}`;

  const itemLines =
    data.items.length > 0
      ? data.items
          .map(
            (item, i) =>
              `${i + 1}. ${sanitizeText(item.productName)} | ${sanitizeText(
                item.variantLabel
              )} | Code: ${sanitizeText(item.variantCode || "N/A")} | Qty: ${
                item.quantity
              }`
          )
          .join("\n")
      : "No specific items attached (General institutional enquiry).";

  const text = [
    `Reference: ${reference}`,
    `Enquiry Type: ${data.enquiryType}`,
    `Name: ${sanitizeText(data.name)}`,
    `Organisation: ${sanitizeText(data.organisation)} (${data.customerType})`,
    `Phone: ${sanitizeText(data.phone)}`,
    `Email: ${sanitizeText(data.email)}`,
    `City / Pincode: ${sanitizeText(data.city)} - ${sanitizeText(data.pincode)}`,
    `Urgency: ${data.urgency}`,
    "",
    "Requested Items:",
    itemLines,
    "",
    `Message: ${sanitizeText(data.message || "—")}`,
  ].join("\n");

  const itemsHtml =
    data.items.length > 0
      ? `<table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;width:100%;font-family:sans-serif;font-size:13px;">
          <thead>
            <tr style="background:#f5f9ff;">
              <th align="left">Product</th>
              <th align="left">Variant / Spec</th>
              <th align="left">Code</th>
              <th align="right">Qty</th>
            </tr>
          </thead>
          <tbody>
            ${data.items
              .map(
                (item) => `<tr>
                  <td>${escapeHtml(sanitizeText(item.productName))}</td>
                  <td>${escapeHtml(sanitizeText(item.variantLabel))}</td>
                  <td>${escapeHtml(sanitizeText(item.variantCode || "On Request"))}</td>
                  <td align="right">${item.quantity}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>`
      : "<p><em>No specific catalogue items attached.</em></p>";

  const html = `
    <div style="font-family:sans-serif;color:#0F172A;max-width:640px;">
      <h2 style="color:#0A1F5C;margin-bottom:4px;">ALTRANIX B2B Enquiry</h2>
      <p style="margin-top:0;color:#5B6B8A;">Reference: <strong>${escapeHtml(
        reference
      )}</strong></p>
      <p><strong>Name:</strong> ${escapeHtml(sanitizeText(data.name))}<br/>
      <strong>Organisation:</strong> ${escapeHtml(
        sanitizeText(data.organisation)
      )} (${escapeHtml(data.customerType)})<br/>
      <strong>Phone:</strong> ${escapeHtml(sanitizeText(data.phone))}<br/>
      <strong>Email:</strong> ${escapeHtml(sanitizeText(data.email))}<br/>
      <strong>Location:</strong> ${escapeHtml(
        sanitizeText(data.city)
      )} - ${escapeHtml(sanitizeText(data.pincode))}<br/>
      <strong>Urgency:</strong> ${escapeHtml(data.urgency)}</p>
      <h3 style="color:#0A3FA8;">Requested Products</h3>
      ${itemsHtml}
      <h3 style="color:#0A3FA8;">Notes</h3>
      <p>${escapeHtml(sanitizeText(data.message || "None provided."))}</p>
    </div>
  `;

  return { subject, text, html };
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        code: "RATE_LIMITED",
        error:
          "You have reached the maximum of 5 enquiry submissions per 10 minutes. Please use the WhatsApp button below or try again shortly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { code: "INVALID_JSON", error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = EnquiryRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        code: "VALIDATION_ERROR",
        error: "Please check the highlighted enquiry fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot spam check
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      {
        code: "SPAM_REJECTED",
        error: "Enquiry submission could not be processed.",
      },
      { status: 400 }
    );
  }

  const company = getCompany();
  const reference = generateEnquiryReference();
  const { subject, text, html } = buildEmailContent(reference, data);

  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || company.emails[0] || "";
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() || smtpUser || `no-reply@${company.domain}`;

  if (!smtpHost || !smtpUser || !smtpPass || !toEmail) {
    // SMTP env vars not configured — return friendly error so client displays WhatsApp fallback
    return NextResponse.json(
      {
        code: "EMAIL_NOT_CONFIGURED",
        error:
          "SMTP email delivery is not configured on this environment yet. Use the WhatsApp button below to send your complete quote request directly to our team.",
      },
      { status: 503 }
    );
  }

  try {
    const port = Number(process.env.SMTP_PORT || "465");
    const secure = process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: data.email,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true, reference });
  } catch {
    return NextResponse.json(
      {
        code: "EMAIL_DELIVERY_FAILED",
        error:
          "SMTP mail delivery could not complete. Please send your enquiry directly via WhatsApp below.",
      },
      { status: 503 }
    );
  }
}
