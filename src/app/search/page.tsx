import { Suspense } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { SiteSearch } from "@/components/ui/SiteSearch";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Search Services & IT Guides | Digital Solution, Silchar",
    description:
      "Search Digital Solution IT services, computer repair, CCTV, biometric systems, networking, AMC, and helpful guides for Silchar and Barak Valley.",
    path: "/search",
  }),
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <>
      <PageBanner
        title="Search"
        subtitle="Find IT services, repair solutions, and practical guides."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />

      <section className="bg-[var(--surface-alt)] py-10 md:py-14">
        <div className="ds-container max-w-[820px]">
          <Suspense
            fallback={
              <div className="py-6 text-center text-[14px] text-[var(--body)]">
                Loading search...
              </div>
            }
          >
            <SiteSearch />
          </Suspense>
        </div>
      </section>
    </>
  );
}
