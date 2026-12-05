import type { Metadata } from "next";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { FeatureStrip } from "@/components/home/FeatureStrip";
import { QuoteTriggerButton } from "@/components/forms/QuoteTriggerButton";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "IT Services in Silchar & Barak Valley | Digital Solution",
  description:
    "Computer and laptop repair, CCTV installation, biometric attendance systems, office networking, IT products, and AMC support across Silchar and Barak Valley.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Complete IT Solutions for Your Business & Home in Silchar and Across Barak Valley, Assam."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-white py-10 md:py-14">
        <div className="ds-container">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div className="mt-10 rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] p-6 text-center md:p-8">
            <h2 className="font-heading text-[20px] font-bold text-[var(--ink)] uppercase md:text-[24px]">
              Not Sure Which Solution Fits Best?
            </h2>
            <p className="mx-auto mt-2 max-w-[600px] text-[15px] text-[var(--body)]">
              Tell us about your home, shop, school, or office requirement and our team will
              recommend the right setup.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <QuoteTriggerButton>Get a Free Quote</QuoteTriggerButton>
              <ButtonLink href="/contact" variant="outline-light">
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <FeatureStrip />
    </>
  );
}
