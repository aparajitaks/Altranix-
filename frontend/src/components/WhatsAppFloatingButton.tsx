"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

interface WhatsAppFloatingButtonProps {
  whatsappNumber: string;
}

export function WhatsAppFloatingButton({ whatsappNumber }: WhatsAppFloatingButtonProps) {
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello ALTRANIX team, I would like to enquire about your dialysis and vascular access products."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ALTRANIX on WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 min-w-[48px] items-center gap-2 rounded-full bg-navy-900 px-4 text-sm font-semibold text-white shadow-card-hover ring-2 ring-white transition-transform hover:scale-105 hover:bg-brand-600 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 text-brand-300" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
