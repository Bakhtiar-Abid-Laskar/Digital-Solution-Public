"use client";

import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppFloat() {
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("click_whatsapp", { location: "floating_button" })}
      aria-label="Chat with Digital Solution on WhatsApp"
      data-floating-whatsapp="true"
      className="fixed right-5 bottom-5 z-40 hidden h-12 w-12 items-center justify-center rounded-full bg-[var(--whatsapp)] text-white shadow-[0_6px_20px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-105 md:inline-flex"
    >
      <span
        className="animate-whatsapp-pulse pointer-events-none absolute inset-0 rounded-full bg-[var(--whatsapp)]"
        aria-hidden="true"
      />
      <FaWhatsapp className="relative h-6 w-6" aria-hidden="true" />
    </a>
  );
}
