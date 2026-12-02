import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { FeatureStrip } from "@/components/home/FeatureStrip";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { WhyChoose } from "@/components/home/WhyChoose";
import { RecentWork } from "@/components/home/RecentWork";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Digital Solution – Computer, CCTV & Biometric Services in Silchar",
  description:
    "Computer and laptop sales and service, CCTV, biometric, networking and IT products in Silchar, Assam. Call 7002204047.",
  path: "/",
});

export default function HomePage() {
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
