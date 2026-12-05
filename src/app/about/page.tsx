import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CheckItem } from "@/components/ui/CheckItem";
import { StatsCard } from "@/components/home/StatsCard";
import { QuoteTriggerButton } from "@/components/forms/QuoteTriggerButton";
import { TrackedAnchor } from "@/components/ui/TrackedAnchor";

export const metadata: Metadata = buildMetadata({
  title: "About Digital Solution | IT Partner in Silchar, Assam",
  description:
    "12+ years of experience supplying and servicing computers, laptops, CCTV, biometric systems, and networks across Silchar and Barak Valley, Assam.",
  path: "/about",
});

const processSteps = [
  {
    step: "01",
    title: "Understand your need",
    description:
      "We listen to your home, shop, school, or office requirement and assess what is needed.",
  },
  {
    step: "02",
    title: "Recommend the right solution",
    description: "We suggest dependable, genuine hardware and services suited to your budget.",
  },
  {
    step: "03",
    title: "Install or repair",
    description:
      "Our experienced technicians complete setup, configuration, or repair neatly and on time.",
  },
  {
    step: "04",
    title: "Support and maintain",
    description: "We stay available for ongoing troubleshooting, AMC visits, and upgrades.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="Your Trusted IT Partner in Silchar"
        subtitle={siteConfig.tagline}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Story & Mission */}
      <section className="bg-white py-10 md:py-14">
        <div className="ds-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-heading inline-block rounded-[3px] border border-[var(--blue-600)]/25 bg-[#EEF4FF] px-3 py-1 text-[12px] font-bold tracking-[0.06em] text-[var(--ink)] uppercase">
              12+ Years Experience
            </span>
            <h2 className="font-heading mt-3 text-[22px] font-bold text-[var(--ink)] uppercase md:text-[26px]">
              About Digital Solution
            </h2>
            {/* TODO: Confirm final story wording with the business owner */}
            <p className="mt-4 text-[15px] leading-[1.7] text-[var(--body)]">
              Digital Solution provides reliable IT solutions for homes, shops, schools and offices
              across Silchar and Barak Valley. With 12+ years of experience, we have supplied and
              serviced computers, laptops, CCTV, biometric systems and networks with a focus on
              genuine products and fast, honest support.
            </p>

            <div className="mt-6 rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] p-5">
              <h3 className="font-heading text-[15px] font-bold text-[var(--ink)] uppercase">
                Our Mission
              </h3>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-[var(--ink)]">
                Make dependable technology simple and affordable for every customer.
              </p>
            </div>

            <div className="mt-6">
              <h3 className="font-heading text-[15px] font-bold text-[var(--ink)] uppercase">
                Why Choose Us
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {siteConfig.whyChoose.items.map((item) => (
                  <CheckItem key={item} text={item} />
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            {/* TODO: Replace shop front SVG placeholder with founder/team or real shop photo */}
            <div className="ds-card-shadow overflow-hidden rounded-[6px] border border-[var(--border)] bg-white">
              <Image
                src={siteConfig.whyChoose.shopImage}
                alt={siteConfig.whyChoose.shopImageAlt}
                width={800}
                height={600}
                sizes="(max-width: 1023px) 94vw, 460px"
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-center text-[13px] text-[var(--body)]">
              <a
                href={siteConfig.social.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--blue-600)] hover:underline"
              >
                {siteConfig.address}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="border-y border-[var(--border)] bg-[var(--surface-alt)] py-10 md:py-14">
        <div className="ds-container">
          <SectionTitle title="HOW WE WORK" subtitle="SIMPLE, TRANSPARENT 4-STEP SERVICE PROCESS" />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="ds-card-shadow rounded-[6px] border border-[var(--border)] bg-white p-5"
              >
                <span className="font-heading inline-flex h-9 w-9 items-center justify-center rounded-[5px] bg-[var(--blue-600)] text-[14px] font-bold text-white">
                  {item.step}
                </span>
                <h3 className="font-heading mt-3.5 text-[15px] font-bold text-[var(--ink)] uppercase">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[var(--body)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats + CTA row */}
      <section className="bg-white py-10 md:py-14">
        <div className="ds-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <StatsCard />
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-heading text-[22px] font-bold text-[var(--ink)] uppercase">
              Ready to Get Started?
            </h2>
            <p className="mt-2 text-[15px] leading-[1.6] text-[var(--body)]">
              Call us, send a message on WhatsApp, or request a free quote for your home or business
              in Silchar and the Barak Valley.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <TrackedAnchor
                href={`tel:+91${siteConfig.phones[0]}`}
                eventName="click_call"
                eventParams={{ number: siteConfig.phones[0] ?? "", location: "about_cta" }}
                className="font-heading inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-[4px] border-[1.5px] border-[var(--blue-600)] bg-white px-5 text-[13px] font-semibold text-[var(--blue-600)] uppercase transition-colors hover:bg-[var(--blue-600)] hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {siteConfig.phones[0]}</span>
              </TrackedAnchor>

              <TrackedAnchor
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="click_whatsapp"
                eventParams={{ location: "about_cta" }}
                className="font-heading inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-[4px] bg-[#0F7B3C] px-5 text-[13px] font-semibold text-white uppercase transition-colors hover:bg-[#0C6631]"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </TrackedAnchor>

              <QuoteTriggerButton>Get a Quote</QuoteTriggerButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
