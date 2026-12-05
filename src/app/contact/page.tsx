import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { ContactForm } from "@/components/forms/ContactForm";
import { TrackedAnchor } from "@/components/ui/TrackedAnchor";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us | Digital Solution, Rangirkhari, Silchar",
  description:
    "Visit Digital Solution at Rangirkhari Tarani Road, Silchar, Assam or call 7002204047 / 7002611748 (Mon–Sat, 10:30 AM – 7:00 PM) for IT sales and support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Get in Touch"
        subtitle="Call, WhatsApp or send a message and we will reply quickly."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-[var(--surface-alt)] py-10 md:py-14">
        <div className="ds-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Contact form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Right: Business details */}
          <div className="space-y-5 lg:col-span-5">
            <div className="ds-card-shadow rounded-[6px] border border-[var(--border)] bg-white p-6">
              <h2 className="font-heading text-[20px] font-bold text-[var(--ink)] uppercase">
                Contact Details
              </h2>

              <ul className="mt-5 space-y-4 text-[14.5px]">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] bg-[#EEF4FF] text-[var(--blue-600)]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-[13px] font-bold text-[var(--ink)] uppercase">
                      Visit Us
                    </p>
                    <p className="mt-0.5 text-[var(--body)]">
                      <TrackedAnchor
                        href={siteConfig.social.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        eventName="click_get_directions"
                        eventParams={{ location: "contact_page_address" }}
                        className="hover:text-[var(--blue-600)] hover:underline"
                      >
                        {siteConfig.address}
                      </TrackedAnchor>
                    </p>
                    <TrackedAnchor
                      href={siteConfig.social.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      eventName="click_get_directions"
                      eventParams={{ location: "contact_page" }}
                      className="mt-1 inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--blue-600)] hover:underline"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </TrackedAnchor>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] bg-[#EEF4FF] text-[var(--blue-600)]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-[13px] font-bold text-[var(--ink)] uppercase">
                      Call Us
                    </p>
                    <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-1">
                      {siteConfig.phones.map((phone) => (
                        <TrackedAnchor
                          key={phone}
                          href={`tel:+91${phone}`}
                          eventName="click_call"
                          eventParams={{ number: phone, location: "contact_page" }}
                          className="font-semibold text-[var(--ink)] hover:text-[var(--blue-600)]"
                        >
                          {phone}
                        </TrackedAnchor>
                      ))}
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] bg-[#EEF4FF] text-[var(--blue-600)]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-[13px] font-bold text-[var(--ink)] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-0.5 block break-all text-[var(--body)] hover:text-[var(--blue-600)]"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] bg-[#EEF4FF] text-[var(--blue-600)]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-[13px] font-bold text-[var(--ink)] uppercase">
                      Business Hours
                    </p>
                    <div className="mt-0.5 space-y-0.5 text-[var(--body)]">
                      {siteConfig.hours.map((h) => (
                        <p key={h.days}>
                          <span className="font-medium text-[var(--ink)]">{h.days}:</span> {h.time}
                        </p>
                      ))}
                    </div>
                  </div>
                </li>
              </ul>

              <div className="mt-5 border-t border-[var(--border)] pt-5">
                <p className="font-heading text-[13px] font-bold text-[var(--ink)] uppercase">
                  Follow Us
                </p>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[5px] bg-[#EEF4FF] text-[var(--blue-600)] transition-colors hover:bg-[var(--blue-600)] hover:text-white"
                  >
                    <FaFacebookF className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[5px] bg-[#EEF4FF] text-[var(--blue-600)] transition-colors hover:bg-[var(--blue-600)] hover:text-white"
                  >
                    <FaInstagram className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--border)] pt-5">
                <TrackedAnchor
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="click_whatsapp"
                  eventParams={{ location: "contact_page" }}
                  className="font-heading inline-flex h-11 min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#0F7B3C] px-5 text-[13px] font-semibold text-white uppercase transition-colors hover:bg-[#0C6631]"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp ({siteConfig.whatsappDisplay})</span>
                </TrackedAnchor>
              </div>
            </div>
          </div>
        </div>

        {/* Google Map Embed */}
        <div className="ds-container mt-8">
          {/* TODO: Replace generic address query with exact Google Business Profile embed URL */}
          <div className="ds-card-shadow overflow-hidden rounded-[6px] border border-[var(--border)] bg-white">
            <iframe
              title="Digital Solution Location Map - Rangirkhari Tarani Road, Silchar, Assam"
              src="https://www.google.com/maps?q=Rangirkhari%20Tarani%20Road%2C%20Silchar%2C%20Assam&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full border-0 md:h-[380px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
