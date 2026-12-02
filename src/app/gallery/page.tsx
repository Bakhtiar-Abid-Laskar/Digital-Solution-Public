import { Suspense } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = buildMetadata({
  title: "Recent Work Gallery in Silchar – Digital Solution",
  description:
    "View CCTV installation, office networking, biometric setup, server racks and PC repair work by Digital Solution, Silchar.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        title="Our Recent Work"
        subtitle="Explore CCTV, networking, biometric attendance, server setup, and repair installations."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />

      <section className="bg-[var(--surface-alt)] py-10 md:py-14">
        <div className="ds-container">
          <Suspense
            fallback={
              <div className="py-12 text-center text-[14px] text-[var(--body)]">
                Loading gallery...
              </div>
            }
          >
            <GalleryGrid />
          </Suspense>
        </div>
      </section>
    </>
  );
}
