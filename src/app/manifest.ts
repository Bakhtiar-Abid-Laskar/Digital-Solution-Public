import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: `${siteConfig.tagline} — Computer & laptop sales and service, CCTV, biometric, networking, IT products, and AMC in Silchar and Barak Valley.`,
    start_url: "/",
    display: "standalone",
    background_color: "#061a52",
    theme_color: "#0a6cff",
    icons: [
      {
        src: "/icons/icon-32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/icons/icon-180.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
