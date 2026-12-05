import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { ProductsCatalog } from "@/components/products/ProductsCatalog";

export const metadata: Metadata = buildMetadata({
  title: "IT Hardware & Peripherals Store | Digital Solution",
  description:
    "Browse laptops, desktop PCs, CCTV cameras, biometric devices, routers, printers, UPS, and upgrades in Silchar & Barak Valley. Call 7002204047 for prices.",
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
