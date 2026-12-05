import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service | Digital Solution, Silchar, Assam",
  description:
    "Review the terms of service governing website usage, IT product enquiries, service quotations, and support requests with Digital Solution in Silchar.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageBanner
        title="Terms of Use"
        subtitle="General terms governing enquiries and use of this website."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
      />

      <section className="bg-white py-10 md:py-14">
        <div className="ds-container max-w-[820px] space-y-6 text-[15px] leading-[1.7] text-[var(--body)]">
          <div className="rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3 text-[13.5px] text-[var(--ink)]">
            <strong>Last updated:</strong> December 5, 2026 —{" "}
            <span className="text-[var(--body)]">
              General website terms; pending final owner legal review.
            </span>
          </div>

          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              1. Website Purpose
            </h2>
            <p className="mt-2">
              This website provides information about IT products and services offered by{" "}
              {siteConfig.name} (
              <a
                href={siteConfig.social.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0052CC] underline underline-offset-2 hover:text-[var(--ink)]"
              >
                {siteConfig.address}
              </a>
              ). Product listings and service descriptions are informational and do not constitute
              an online checkout or binding offer.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              2. Quotes, Availability &amp; Pricing
            </h2>
            <p className="mt-2">
              All product availability, project quotations, and service estimates are confirmed
              directly by our team after reviewing your requirements. Manufacturer warranties apply
              to branded hardware as per the respective manufacturer&apos;s terms.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              3. Acceptable Use
            </h2>
            <p className="mt-2">
              Visitors agree not to misuse enquiry forms, submit automated spam, or attempt to
              disrupt website operation.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              4. Governing Law &amp; Contact
            </h2>
            <p className="mt-2">
              These terms are governed by the laws of India, with jurisdiction in Silchar, Assam.
              For questions, contact{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#0052CC] underline underline-offset-2 hover:text-[var(--ink)]"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
