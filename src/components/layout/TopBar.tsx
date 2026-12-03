"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

export function TopBar() {
  return (
    <div className="bg-[var(--navy-900)] text-white">
      <div className="ds-container flex min-h-[36px] items-center justify-between gap-3 py-1.5 text-[11.5px] xl:min-h-[40px] xl:text-[12px]">
        {/* Address - desktop & tablet */}
        <a
          href={siteConfig.social.maps}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("click_get_directions", { location: "topbar" })}
          className="hidden items-center gap-1.5 text-white/90 transition-colors hover:text-white hover:underline md:flex"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--blue-500)]" aria-hidden="true" />
          <span>{siteConfig.address}</span>
        </a>

        {/* Mobile phones + WhatsApp */}
        <div className="flex w-full items-center justify-between md:w-auto md:justify-end md:gap-4">
          {/* Email on desktop */}
          <a
            href={`mailto:${siteConfig.email}`}
            className="hidden items-center gap-1.5 text-white/90 transition-colors hover:text-white lg:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--blue-500)]" aria-hidden="true" />
            <span>{siteConfig.email}</span>
          </a>

          <span className="hidden h-3.5 w-px bg-white/25 lg:block" aria-hidden="true" />

          {/* Phones */}
          <div className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--blue-500)]" aria-hidden="true" />
            <a
              href={`tel:+91${siteConfig.phones[0]}`}
              onClick={() => trackEvent("click_call", { number: siteConfig.phones[0] ?? "" })}
              className="py-1 font-medium text-white/95 hover:text-white"
            >
              {siteConfig.phones[0]}
            </a>
            <span className="text-white/45" aria-hidden="true">
              |
            </span>
            <a
              href={`tel:+91${siteConfig.phones[1]}`}
              onClick={() => trackEvent("click_call", { number: siteConfig.phones[1] ?? "" })}
              className="py-1 font-medium text-white/95 hover:text-white"
            >
              {siteConfig.phones[1]}
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Digital Solution on Facebook"
              className="hidden h-6 w-6 items-center justify-center rounded-full border border-white/35 text-white/90 transition-colors hover:border-white hover:bg-white hover:text-[var(--navy-900)] md:inline-flex"
            >
              <FaFacebookF className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Digital Solution on Instagram"
              className="hidden h-6 w-6 items-center justify-center rounded-full border border-white/35 text-white/90 transition-colors hover:border-white hover:bg-white hover:text-[var(--navy-900)] md:inline-flex"
            >
              <FaInstagram className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("click_whatsapp", { location: "topbar" })}
              aria-label="Chat with Digital Solution on WhatsApp"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/35 text-white/95 transition-colors hover:border-white hover:bg-white hover:text-[var(--navy-900)] md:h-6 md:w-6"
            >
              <FaWhatsapp className="h-3.5 w-3.5 md:h-3 md:w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
