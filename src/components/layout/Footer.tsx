"use client";

import Link from "next/link";
import { ChevronsRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { trackEvent } from "@/lib/analytics";
import { useCookieConsent } from "../analytics/CookieConsentContext";
import { Logo } from "../ui/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { setManageOpen } = useCookieConsent();

  return (
    <footer className="bg-[var(--navy-950)] pb-[64px] text-white md:pb-0">
      <div className="ds-container py-10 lg:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-white/15">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 lg:pr-7">
            <Logo variant="footer" />
            <p className="mt-4 text-[13px] leading-[1.6] text-[var(--white-80)]">
              {siteConfig.footer.description}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-[var(--blue-500)] hover:bg-[var(--blue-600)]"
              >
                <FaFacebookF className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-[var(--blue-500)] hover:bg-[var(--blue-600)]"
              >
                <FaInstagram className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_whatsapp", { location: "footer" })}
                aria-label="Chat with Digital Solution on WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-[var(--whatsapp)] hover:bg-[var(--whatsapp)]"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.maps}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_get_directions", { location: "footer" })}
                aria-label="Find Digital Solution on Google Maps"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-[var(--blue-500)] hover:bg-[var(--blue-600)]"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 lg:px-6">
            <h3 className="font-heading text-[14px] font-bold tracking-[0.04em] text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-2">
              {siteConfig.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-[13px] text-[var(--white-80)] transition-colors hover:text-white"
                  >
                    <ChevronsRight
                      className="h-3.5 w-3.5 shrink-0 text-[var(--blue-500)]"
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3 lg:px-6">
            <h3 className="font-heading text-[14px] font-bold tracking-[0.04em] text-white uppercase">
              Our Services
            </h3>
            <ul className="mt-3.5 space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13px] text-[var(--white-80)] transition-colors hover:text-white"
                  >
                    <ChevronsRight
                      className="h-3.5 w-3.5 shrink-0 text-[var(--blue-500)]"
                      aria-hidden="true"
                    />
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="lg:col-span-3 lg:pl-7">
            <h3 className="font-heading text-[14px] font-bold tracking-[0.04em] text-white uppercase">
              Contact Us
            </h3>
            <ul className="mt-3.5 space-y-3 text-[13px] text-[var(--white-80)]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--blue-500)]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.social.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("click_get_directions", { location: "footer_address" })}
                  className="hover:text-white hover:underline"
                >
                  {siteConfig.address}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--blue-500)]"
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+91${phone}`}
                      onClick={() =>
                        trackEvent("click_call", { number: phone, location: "footer" })
                      }
                      className="hover:text-white"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--blue-500)]"
                  aria-hidden="true"
                />
                <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-white">
                  {siteConfig.email}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--blue-500)]"
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  {siteConfig.hours.map((entry) => (
                    <span key={entry.days}>
                      {entry.days}: {entry.time}
                    </span>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="border-t border-white/10 bg-[#04133D]">
        <div className="ds-container flex flex-col items-center justify-between gap-2 py-3.5 text-center text-[12px] text-[var(--white-80)] sm:flex-row sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>
              © {currentYear} {siteConfig.name}. All Rights Reserved.
            </span>
            <span className="hidden text-white/30 sm:inline" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-3">
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
              <button
                type="button"
                onClick={() => setManageOpen(true)}
                className="cursor-pointer hover:text-white"
              >
                Cookie Settings
              </button>
            </span>
          </div>
          <p>
            Website developed and designed by{" "}
            <a
              href="https://nilakshithenterprise.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:underline"
            >
              nilakshithenterprise
            </a>{" "}
            and{" "}
            <a
              href="https://bakhtiar-abid-laskar.github.io/bakhtiarabidlaskar.github.io/#hero"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:underline"
            >
              Bakhtiar Abid Laskar
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
