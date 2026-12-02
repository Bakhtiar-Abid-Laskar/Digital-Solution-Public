import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import type { Service } from "@/content/services";

// TODO: Replace fallback domain once client confirms production domain
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://digitalsolution-silchar.in";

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
    name: siteConfig.name,
    description:
      "Computer and laptop sales and service, CCTV, biometric attendance, networking and IT products in Silchar, Assam.",
    url: siteUrl,
    telephone: siteConfig.phones.map((p) => `+91-${p}`),
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rangirkhari Tarani Road, Shop No. 10",
      addressLocality: "Silchar",
      addressRegion: "Assam",
      addressCountry: "IN",
    },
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
        opens: "09:00",
        closes: "19:00",
      },
    ],
    sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
  };
}

export function getServiceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.intro,
    serviceType: service.title,
    areaServed: {
      "@type": "City",
      name: "Silchar",
    },
    provider: {
      "@type": "ComputerStore",
      name: siteConfig.name,
      url: siteUrl,
      telephone: `+91-${siteConfig.phones[0]}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rangirkhari Tarani Road, Shop No. 10",
        addressLocality: "Silchar",
        addressRegion: "Assam",
        addressCountry: "IN",
      },
    },
    url: `${siteUrl}/services/${service.slug}`,
  };
}
