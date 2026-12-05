import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getBreadcrumbSchema } from "@/lib/seo";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageBannerProps = {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
};

export function PageBanner({ title, subtitle, breadcrumbs }: PageBannerProps) {
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);

  return (
    <section className="ds-hero-bg relative overflow-hidden py-10 text-white md:py-14">
      {/* Subtle circuit line accent */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
        viewBox="0 0 1440 280"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="#60A5FA" strokeWidth="1.2" fill="none">
          <path d="M0 70 H210 L250 110 H410" />
          <circle cx="410" cy="110" r="4" fill="#60A5FA" />
          <path d="M1040 190 H1210 L1250 150 H1440" />
          <circle cx="1040" cy="190" r="4" fill="#60A5FA" />
        </g>
      </svg>

      <div className="ds-container relative z-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex flex-wrap items-center gap-1.5 text-[12.5px] text-white/80"
        >
          {breadcrumbs.map((crumb, index) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight className="h-3.5 w-3.5 text-white/55" aria-hidden="true" />
              )}
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-white">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-white" aria-current="page">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="font-heading text-[28px] leading-[1.15] font-extrabold tracking-[0.02em] text-white uppercase md:text-[38px]">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-2.5 max-w-[680px] text-[15px] leading-[1.55] text-white/90 md:text-[16px]">
            {subtitle}
          </p>
        )}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </section>
  );
}
