import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getServiceBySlug, services } from "@/content/services";
import { galleryItems } from "@/content/gallery";
import { siteConfig } from "@/content/site";
import { serviceFaqs } from "@/content/faqs";
import { buildMetadata, getFaqSchema, getServiceSchema } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CheckItem } from "@/components/ui/CheckItem";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { QuoteTriggerButton } from "@/components/forms/QuoteTriggerButton";
import { TrackedAnchor } from "@/components/ui/TrackedAnchor";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {
      ...buildMetadata({
        title: "Service Not Found – Digital Solution",
        description:
          "Explore IT services from Digital Solution in Silchar and Barak Valley, Assam.",
        path: `/services/${slug}`,
      }),
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedWork = galleryItems.filter((item) => item.category === service.galleryCategory);
  const otherServices = services.filter((s) => s.slug !== service.slug);
  const faqs = serviceFaqs[service.slug] ?? [];
  const serviceSchema = getServiceSchema(service);
  const faqSchema = faqs.length > 0 ? getFaqSchema(faqs) : null;

  return (
    <>
      <PageBanner
        title={service.title}
        subtitle={service.shortDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      {/* Intro + What we offer */}
      <section className="bg-white py-10 md:py-14">
        <div className="ds-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-heading text-[22px] font-bold text-[var(--ink)] uppercase md:text-[26px]">
              Service Overview
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[var(--body)]">{service.intro}</p>

            <h3 className="font-heading mt-6 flex items-center gap-2 text-[16px] font-bold text-[var(--ink)] uppercase">
              <span>What We Offer</span>
              <InfoTooltip
                label="Service area coverage information"
                content="Available at our Rangirkhari Tarani Road store in Silchar and via on-site support across Barak Valley (Cachar, Karimganj, and Hailakandi), Mon–Sat 10:30 AM – 7:00 PM."
              />
            </h3>
            <ul className="mt-3 space-y-2.5">
              {service.offerings.map((offering) => (
                <CheckItem key={offering} text={offering} />
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <QuoteTriggerButton service={service.title}>Get a Free Quote</QuoteTriggerButton>
              <TrackedAnchor
                href={`tel:+91${siteConfig.phones[0]}`}
                eventName="click_call"
                eventParams={{ number: siteConfig.phones[0] ?? "", service: service.slug }}
                className="font-heading inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-[4px] border-[1.5px] border-[var(--blue-600)] bg-white px-5 text-[13px] font-semibold text-[var(--blue-600)] uppercase transition-colors hover:bg-[var(--blue-600)] hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {siteConfig.phones[0]}</span>
              </TrackedAnchor>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="ds-card-shadow overflow-hidden rounded-[6px] border border-[var(--border)] bg-[#F5F8FD]">
              <Image
                src={service.heroImage}
                alt={service.imageAlt}
                width={800}
                height={500}
                sizes="(max-width: 1023px) 94vw, 560px"
                className="aspect-[16/10] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Common Problems & Service Process */}
      <section className="border-t border-[var(--border)] bg-[var(--surface-alt)] py-10 md:py-12">
        <div className="ds-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="ds-card-shadow rounded-[6px] border border-[var(--border)] bg-white p-6 lg:col-span-5">
            <h2 className="font-heading text-[19px] font-bold text-[var(--ink)] uppercase">
              What Problems Does This Service Solve?
            </h2>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">
              Common issues we resolve for homes, shops, schools, and offices in Silchar and across
              Barak Valley:
            </p>
            <ul className="mt-4 space-y-2.5">
              {service.problems.map((problem) => (
                <CheckItem key={problem} text={problem} />
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-heading text-[19px] font-bold text-[var(--ink)] uppercase md:text-[21px]">
              How Does Our {service.title} Process Work?
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.process.map((item) => (
                <div
                  key={item.step}
                  className="ds-card-shadow rounded-[6px] border border-[var(--border)] bg-white p-5"
                >
                  <span className="font-heading inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-[var(--blue-600)] text-[13px] font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="font-heading mt-3 text-[15px] font-bold text-[var(--ink)] uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[var(--body)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related recent work */}
      {relatedWork.length > 0 && (
        <section className="border-t border-[var(--border)] bg-[var(--surface-alt)] py-10">
          <div className="ds-container">
            <SectionTitle title="RELATED RECENT WORK" />
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedWork.map((item) => (
                <Link
                  key={item.id}
                  href={`/gallery?category=${encodeURIComponent(item.category)}`}
                  className="group ds-card-shadow ds-card-shadow-hover block overflow-hidden rounded-[6px] border border-[var(--border)] bg-white p-3 transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="overflow-hidden rounded-[4px] bg-[#F5F8FD]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={800}
                      height={600}
                      sizes="(max-width: 767px) 92vw, 360px"
                      className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="font-heading mt-2.5 text-center text-[14px] font-bold text-[var(--ink)] group-hover:text-[var(--blue-600)]">
                    {item.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Frequently Asked Questions */}
      {faqs.length > 0 && (
        <section className="border-t border-[var(--border)] bg-[var(--surface-alt)] py-10 md:py-12">
          <div className="ds-container max-w-[900px]">
            <SectionTitle title="FREQUENTLY ASKED QUESTIONS" />
            <div className="mt-6 space-y-3.5">
              {faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="ds-card-shadow rounded-[6px] border border-[var(--border)] bg-white p-5"
                >
                  <h3 className="font-heading text-[15.5px] font-bold text-[var(--ink)]">
                    {faq.q}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[var(--body)]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA band */}
      <section className="bg-[var(--navy-900)] py-10 text-white">
        <div className="ds-container flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-[22px] font-bold uppercase md:text-[26px]">
              Need This Service? Get a Free Quote
            </h2>
            <p className="mt-1 text-[15px] text-white/85">
              Fast response across Silchar and Barak Valley — call {siteConfig.phones.join(" / ")}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <QuoteTriggerButton service={service.title}>Get a Free Quote</QuoteTriggerButton>
            <TrackedAnchor
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              eventName="click_whatsapp"
              eventParams={{ service: service.slug }}
              className="font-heading inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-[4px] bg-[#0F7B3C] px-5 text-[13px] font-semibold text-white uppercase transition-colors hover:bg-[#0C6631]"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </TrackedAnchor>
          </div>
        </div>
      </section>

      {/* Other five services */}
      <section className="bg-white py-10 md:py-14">
        <div className="ds-container">
          <SectionTitle title="EXPLORE OTHER SERVICES" />
          <div className="mt-8 grid grid-cols-1 gap-4 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {otherServices.map((other) => (
              <ServiceCard key={other.slug} service={other} />
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
