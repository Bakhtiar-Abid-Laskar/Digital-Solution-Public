import Image from "next/image";
import { siteConfig } from "@/content/site";
import { ButtonLink } from "../ui/Button";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="ds-hero-bg relative overflow-hidden text-white">
      {/* Subtle SVG circuit lines and light rays overlay (10-20% opacity) */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ray" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#1E88FF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Light rays from top-right */}
        <polygon points="820,0 1120,0 1440,340 1440,520 960,520" fill="url(#ray)" />
        <polygon points="560,0 700,0 1180,520 980,520" fill="url(#ray)" />
        {/* Circuit traces */}
        <g stroke="#60A5FA" strokeWidth="1.2" fill="none">
          <path d="M0 90 H190 L230 130 H380" />
          <circle cx="380" cy="130" r="4" fill="#60A5FA" />
          <path d="M0 410 H140 L190 360 H310" />
          <circle cx="310" cy="360" r="4" fill="#60A5FA" />
          <path d="M980 60 H1160 L1210 110 H1440" />
          <circle cx="980" cy="60" r="4" fill="#60A5FA" />
          <path d="M1080 440 H1260 L1300 400 H1440" />
          <circle cx="1080" cy="440" r="4" fill="#60A5FA" />
          <path d="M680 35 V85 L720 125 H850" />
          <circle cx="850" cy="125" r="3.5" fill="#60A5FA" />
        </g>
      </svg>

      <div className="ds-container relative z-10 pt-8 pb-6 md:min-h-[368px] md:py-8 xl:min-h-[460px] xl:py-10">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-4">
          {/* Left column (~45%) */}
          <div className="text-left md:col-span-5">
            <span className="font-heading inline-block rounded-[2px] border border-white/60 px-3 py-1 text-[11px] font-semibold tracking-[0.3em] text-white uppercase">
              {hero.badge}
            </span>

            <h1 className="font-heading mt-3 text-[44px] leading-[0.95] font-extrabold tracking-[0.01em] uppercase md:text-[52px] lg:text-[62px] xl:text-[74px]">
              <span className="block text-white">{hero.titleLine1}</span>
              <span className="block text-[#2E93FF] drop-shadow-[0_0_20px_rgba(30,136,255,0.45)]">
                {hero.titleLine2}
              </span>
            </h1>

            <p className="font-heading mt-3 text-[16px] leading-[1.25] font-bold tracking-[0.03em] text-white uppercase md:text-[18px] xl:text-[21px]">
              {hero.subtitle}
            </p>

            <p className="mt-2.5 max-w-[480px] text-[15px] leading-[1.55] text-white/90 md:text-[15.5px]">
              {hero.description}
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink
                href={hero.primaryCta.href}
                variant="primary"
                className="w-full sm:w-auto"
              >
                {hero.primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={hero.secondaryCta.href}
                variant="outline-dark"
                className="w-full sm:w-auto"
              >
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>

          {/* Right column (~55%) */}
          <div className="relative flex justify-center md:col-span-7 md:-mb-4 md:justify-end xl:-mb-6">
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--blue-600)]/25 blur-3xl"
              aria-hidden="true"
            />
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              width={1100}
              height={760}
              priority
              sizes="(max-width: 767px) 94vw, (max-width: 1279px) 56vw, 660px"
              className="relative z-10 h-auto w-full max-w-[540px] object-contain md:max-w-[660px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
