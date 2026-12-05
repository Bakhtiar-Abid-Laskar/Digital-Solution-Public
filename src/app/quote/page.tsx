import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { TrackedAnchor } from "@/components/ui/TrackedAnchor";

export const metadata: Metadata = buildMetadata({
  title: "Request a Free IT Quote | Digital Solution, Silchar",
  description:
    "Request a free quote for computers, laptops, CCTV installation, biometric attendance, networking, or AMC across Silchar and Barak Valley, Assam.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <PageBanner
        title="Get a Quote"
        subtitle="Share your requirement and our Silchar team will get back to you quickly."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Get a Quote" }]}
      />

      <section className="bg-[var(--surface-alt)] py-10 md:py-14">
        <div className="ds-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="ds-card-shadow rounded-[6px] border border-[var(--border)] bg-white p-6 md:p-7 lg:col-span-7">
            <h2 className="font-heading text-[20px] font-bold text-[var(--ink)] uppercase">
              Request a Free Quote
            </h2>
            <p className="mt-1 mb-5 text-[14px] text-[var(--body)]">
              Select a service or product and let us know how you prefer to be contacted.
            </p>
            <QuoteForm />
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <div className="ds-card-shadow rounded-[6px] border border-[var(--border)] bg-white p-6">
              <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
                Need Urgent Assistance?
              </h2>
              <p className="mt-1.5 text-[14px] text-[var(--body)]">
                Call or message us directly during business hours for quick support.
              </p>

              <ul className="mt-5 space-y-3.5 text-[14px]">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--blue-600)]"
                    aria-hidden="true"
                  />
                  <TrackedAnchor
                    href={siteConfig.social.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_get_directions"
                    eventParams={{ location: "quote_page" }}
                    className="text-[var(--body)] hover:text-[var(--blue-600)] hover:underline"
                  >
                    {siteConfig.address}
                  </TrackedAnchor>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--blue-600)]"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap gap-x-3">
                    {siteConfig.phones.map((phone) => (
                      <TrackedAnchor
                        key={phone}
                        href={`tel:+91${phone}`}
                        eventName="click_call"
                        eventParams={{ number: phone, location: "quote_page" }}
                        className="font-semibold text-[var(--ink)] hover:text-[var(--blue-600)]"
                      >
                        {phone}
                      </TrackedAnchor>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--blue-600)]"
                    aria-hidden="true"
                  />
                  <div className="text-[var(--body)]">
                    {siteConfig.hours.map((h) => (
                      <p key={h.days}>
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>

              <div className="mt-5 border-t border-[var(--border)] pt-4">
                <TrackedAnchor
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="click_whatsapp"
                  eventParams={{ location: "quote_page" }}
                  className="font-heading inline-flex h-11 min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#0F7B3C] px-5 text-[13px] font-semibold text-white uppercase transition-colors hover:bg-[#0C6631]"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </TrackedAnchor>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
