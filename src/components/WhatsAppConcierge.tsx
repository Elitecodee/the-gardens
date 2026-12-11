"use client";

import { MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export default function WhatsAppConcierge() {
  const whatsappUrl = `https://wa.me/${SITE_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello The Garden Ikoyi, I would like to make an enquiry regarding a reservation."
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message The Garden Ikoyi on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-brass/50 bg-canopy px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory shadow-[0_12px_30px_rgba(17,34,26,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss hover:border-brass-light"
    >
      <MessageCircle className="h-4 w-4 text-brass-light" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
