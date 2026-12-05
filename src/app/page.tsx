import type { Metadata } from "next";
import { preload } from "react-dom";
import { Hero } from "@/components/home/Hero";
import { FeatureStrip } from "@/components/home/FeatureStrip";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { WhyChoose } from "@/components/home/WhyChoose";
import { RecentWork } from "@/components/home/RecentWork";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Digital Solution | IT, CCTV & Laptop Service in Silchar",
  description:
    "12+ years in Silchar & Barak Valley: computer & laptop sales and repair, CCTV cameras, biometric attendance, networking, IT products & AMC. Call 7002204047.",
  path: "/",
});

export default function HomePage() {
  preload("/images/hero-bg.webp", { as: "image", type: "image/webp" });

  return (
    <>
      <Hero />
      <FeatureStrip />
      <ServicesGrid />
      <WhyChoose />
      <RecentWork />
    </>
  );
}
