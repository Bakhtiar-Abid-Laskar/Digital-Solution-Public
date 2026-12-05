import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Digital Solution IT Services Silchar",
  description:
    "Read how Digital Solution in Silchar, Assam collects, uses, and protects enquiry, contact, cookie consent, and analytics data on digitalsolution.cc.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageBanner
        title="Privacy Policy"
        subtitle="How we collect and use enquiry information responsibly."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-white py-10 md:py-14">
        <div className="ds-container max-w-[820px] space-y-6 text-[15px] leading-[1.7] text-[var(--body)]">
          <div className="rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3 text-[13.5px] text-[var(--ink)]">
            <strong>Last updated:</strong> December 5, 2026 —{" "}
            <span className="text-[var(--body)]">
              Draft policy reflecting current website data collection; pending final owner legal
              review.
            </span>
          </div>

          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit our Get a Quote or Contact Us form, we collect your name, 10-digit
              Indian mobile number, optional email address, selected service or subject, preferred
              contact method (Call or WhatsApp), and your enquiry details. These submissions are
              sent to our business inbox via email and are not stored in a public database.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use the information solely to respond to your enquiry, prepare service or product
              estimates, schedule visits across Silchar and Barak Valley, and provide customer
              support. We do not sell, rent, or trade your personal contact details with third
              parties.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              3. Cookies, Consent &amp; Spam Protection
            </h2>
            <p className="mt-2">
              Essential browser storage (`localStorage`) remembers your cookie consent preferences.
              Optional analytics scripts (Google Analytics 4) remain disabled until you choose
              Accept or enable Analytics in Cookie Settings, and you can update your choice anytime
              from the footer. Enquiry forms may also use Cloudflare Turnstile and rate limiting to
              prevent automated spam.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              4. Contact &amp; Data Requests
            </h2>
            <p className="mt-2">
              If you have questions about this policy or wish to update or remove enquiry details
              you have shared with{" "}
              <a
                href={siteConfig.social.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0052CC] underline underline-offset-2 hover:text-[var(--ink)]"
              >
                {siteConfig.name} ({siteConfig.address})
              </a>
              , please email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#0052CC] underline underline-offset-2 hover:text-[var(--ink)]"
              >
                {siteConfig.email}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:+91${siteConfig.phones[0]}`}
                className="font-semibold text-[#0052CC] underline underline-offset-2 hover:text-[var(--ink)]"
              >
                {siteConfig.phones[0]}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
