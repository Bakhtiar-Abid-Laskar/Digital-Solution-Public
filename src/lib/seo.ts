import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import type { Service } from "@/content/services";
import type { FaqItem } from "@/content/faqs";
import type { BlogPost } from "@/content/blog";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://digitalsolution.cc";

const serviceAreas = [
  { "@type": "City", name: "Silchar" },
  { "@type": "AdministrativeArea", name: "Cachar" },
  { "@type": "AdministrativeArea", name: "Karimganj" },
  { "@type": "AdministrativeArea", name: "Hailakandi" },
  { "@type": "Place", name: "Barak Valley, Assam" },
];

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${siteUrl}/og/og-default.png`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/og/og-default.png`],
    },
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ComputerStore",
    "@id": `${siteUrl}/#business`,
    name: siteConfig.name,
    description:
      "Computer and laptop sales and service, CCTV, biometric attendance, networking and IT products in Silchar and across Barak Valley, Assam.",
    url: siteUrl,
    image: `${siteUrl}/images/logo.webp`,
    hasMap: siteConfig.social.maps,
    telephone: siteConfig.phones.map((p) => `+91-${p}`),
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rangirkhari Tarani Road",
      addressLocality: "Silchar",
      addressRegion: "Assam",
      addressCountry: "IN",
    },
    areaServed: serviceAreas,
    // TODO: Verify exact geo coordinates with client
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.817,
      longitude: 92.797,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:30",
        closes: "19:00",
      },
    ],
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      "https://share.google/FphfvcXeAF8DnsWa5",
    ],
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteConfig.name,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.webp`,
    email: siteConfig.email,
    telephone: siteConfig.phones.map((p) => `+91-${p}`),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rangirkhari Tarani Road",
      addressLocality: "Silchar",
      addressRegion: "Assam",
      addressCountry: "IN",
    },
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      "https://share.google/FphfvcXeAF8DnsWa5",
    ],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteConfig.name,
    url: siteUrl,
    publisher: {
      "@id": `${siteUrl}/#business`,
    },
  };
}

export function getServiceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.intro,
    serviceType: service.title,
    areaServed: serviceAreas,
    provider: {
      "@type": "ComputerStore",
      "@id": `${siteUrl}/#business`,
      name: siteConfig.name,
      url: siteUrl,
      telephone: `+91-${siteConfig.phones[0]}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rangirkhari Tarani Road",
        addressLocality: "Silchar",
        addressRegion: "Assam",
        addressCountry: "IN",
      },
    },
    url: `${siteUrl}/services/${service.slug}`,
  };
}

export function getBreadcrumbSchema(breadcrumbs: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href ? { item: `${siteUrl}${crumb.href === "/" ? "" : crumb.href}` } : {}),
    })),
  };
}

export function getFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function getBlogPostingSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image: `${siteUrl}/og/og-default.png`,
    author: {
      "@type": "Organization",
      name: post.author,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logo.webp`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
  };
}
