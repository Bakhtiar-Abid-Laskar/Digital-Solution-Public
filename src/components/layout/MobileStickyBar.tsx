"use client";

import { CalendarCheck, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { useQuoteModal } from "../forms/QuoteContext";

export function MobileStickyBar() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-white/95 px-2.5 py-2 shadow-[0_-4px_16px_rgba(11,27,77,0.1)] backdrop-blur-sm md:hidden"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:+91${siteConfig.phones[0]}`}
          onClick={() =>
            trackEvent("click_call", {
              number: siteConfig.phones[0] ?? "",
              location: "mobile_sticky_bar",
            })
          }
          className="font-heading inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[var(--blue-600)] bg-white px-2 text-[12px] font-semibold text-[var(--blue-600)] uppercase transition-colors hover:bg-[#EEF4FF] active:scale-[0.98]"
        >
          <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={siteConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("click_whatsapp", { location: "mobile_sticky_bar" })}
          className="font-heading inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] bg-[#0F7B3C] px-2 text-[12px] font-semibold text-white uppercase transition-colors hover:bg-[#0C6631] active:scale-[0.98]"
        >
          <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="font-heading inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[4px] bg-[var(--blue-600)] px-2 text-[12px] font-semibold text-white uppercase transition-colors hover:bg-[var(--blue-500)] active:scale-[0.98]"
        >
          <CalendarCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Book</span>
        </button>
      </div>
    </div>
  );
}
