import { siteConfig } from "@/content/site";
import { ButtonLink } from "../ui/Button";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="ds-home-hero-bg relative overflow-hidden text-white">
      <div className="ds-container relative z-10 py-6 sm:py-9 md:py-10 lg:py-12 xl:py-14">
        <div className="grid grid-cols-1 items-center gap-5 sm:gap-7 md:grid-cols-[46fr_54fr] md:gap-6 lg:grid-cols-[45fr_55fr] lg:gap-8">
          {/* Left column (45% on desktop) */}
          <div className="min-w-0 text-left">
            <span className="font-heading inline-block rounded-[2px] border border-white/60 bg-[#04133d]/35 px-3 py-1 text-[10.5px] font-semibold tracking-[0.28em] text-white uppercase sm:text-[11px]">
              {hero.badge}
            </span>

            <h1 className="font-heading mt-3 text-[clamp(2.2rem,9vw,3.15rem)] leading-[0.95] font-extrabold tracking-[0.01em] uppercase sm:mt-3.5 md:text-[clamp(2.85rem,4.8vw,4.5rem)]">
              <span className="block text-white">{hero.titleLine1}</span>
              <span className="block text-[#2E93FF] drop-shadow-[0_0_22px_rgba(30,136,255,0.45)]">
                {hero.titleLine2}
              </span>
            </h1>

            <p className="font-heading mt-2.5 text-[clamp(0.92rem,3.6vw,1.15rem)] leading-[1.28] font-bold tracking-[0.03em] text-white uppercase sm:mt-3 md:text-[clamp(1.05rem,1.55vw,1.3rem)]">
              {hero.subtitle}
            </p>

            <p className="mt-2 max-w-[490px] text-[14px] leading-[1.55] text-white/90 sm:mt-2.5 sm:text-[15px] lg:text-[15.5px]">
              {hero.description}
            </p>

            <div className="mt-4 flex flex-col gap-2.5 min-[380px]:flex-row min-[380px]:flex-wrap min-[380px]:items-center sm:mt-6 sm:gap-3">
              <ButtonLink
                href={hero.primaryCta.href}
                variant="primary"
                className="w-full min-[380px]:w-auto"
              >
                {hero.primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={hero.secondaryCta.href}
                variant="outline-dark"
                className="w-full min-[380px]:w-auto"
              >
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>

          {/* Right column (55% on desktop) */}
          <div className="relative flex w-full min-w-0 items-center justify-center md:justify-end">
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1E88FF]/20 blur-3xl"
              aria-hidden="true"
            />
            <picture className="relative z-10 w-full max-w-[480px] md:max-w-full">
              <source
                media="(max-width: 767px)"
                srcSet="/images/digital-solution-hero-products-mobile.webp"
                type="image/webp"
              />
              {/* Native img inside picture enables responsive mobile WebP art direction without Next optimizer downscaling */}
              <img
                src={hero.image}
                alt={hero.imageAlt}
                width={1749}
                height={899}
                fetchPriority="high"
                decoding="async"
                className="h-auto w-full object-contain"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}
