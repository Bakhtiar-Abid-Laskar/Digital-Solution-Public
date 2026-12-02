import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy – Digital Solution, Silchar",
  description:
    "How Digital Solution handles enquiry, contact, and website information in Silchar, Assam.",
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

      {/* TODO: Review legal copy with Digital Solution business owner before launch */}
      <section className="bg-white py-10 md:py-14">
        <div className="ds-container max-w-[820px] space-y-6 text-[15px] leading-[1.7] text-[var(--body)]">
          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit our Get a Quote or Contact Us form, we collect your name, mobile
              number, optional email address, and details of your IT product or service enquiry.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use the information solely to respond to your enquiry, prepare quotes, schedule
              service or installation visits, and provide customer support. We do not sell, rent, or
              trade your personal contact details with third parties.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              3. Spam Protection &amp; Analytics
            </h2>
            <p className="mt-2">
              Our forms may use Cloudflare Turnstile to prevent automated spam submissions. We may
              also use privacy-friendly website analytics (such as Google Analytics) to understand
              overall site traffic and improve our service pages.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
              4. Contact &amp; Data Requests
            </h2>
            <p className="mt-2">
              If you have questions about this policy or wish to update or remove enquiry details
              you have shared with us, please contact{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[var(--blue-600)] hover:underline"
              >
                {siteConfig.email}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:+91${siteConfig.phones[0]}`}
                className="font-semibold text-[var(--blue-600)] hover:underline"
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
