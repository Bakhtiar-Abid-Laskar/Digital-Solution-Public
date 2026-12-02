import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { ProductsCatalog } from "@/components/products/ProductsCatalog";

export const metadata: Metadata = buildMetadata({
  title: "IT Products & Accessories in Silchar – Digital Solution",
  description:
    "Browse laptops, desktops, CCTV cameras, biometric devices, networking gear and peripherals in Silchar. Call for best price.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        title="Products"
        subtitle="Genuine laptops, desktops, CCTV, biometric systems, networking hardware and IT accessories. Call 7002204047 or enquire for best price."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <section className="bg-[var(--surface-alt)] py-10 md:py-14">
        <div className="ds-container">
          <ProductsCatalog />
        </div>
      </section>
    </>
  );
}
