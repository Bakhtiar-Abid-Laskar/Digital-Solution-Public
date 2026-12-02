import Image from "next/image";
import { siteConfig } from "@/content/site";
import { CheckItem } from "../ui/CheckItem";
import { ButtonLink } from "../ui/Button";
import { FadeIn } from "../ui/FadeIn";
import { StatsCard } from "./StatsCard";

export function WhyChoose() {
  const { whyChoose } = siteConfig;

  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface-alt)] py-8 md:py-10">
      <div className="ds-container">
        <FadeIn className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 lg:grid-cols-12">
          {/* Left column (~25%) */}
          <div className="md:col-span-2 lg:col-span-3">
            <h2 className="font-heading text-[20px] leading-[1.2] font-bold text-[var(--ink)] uppercase xl:text-[22px]">
              {whyChoose.titleLine1}
              <br />
              {whyChoose.titleLine2}
            </h2>

            <ul className="mt-4 space-y-2.5">
              {whyChoose.items.map((item) => (
                <CheckItem key={item} text={item} />
              ))}
            </ul>

            <div className="mt-5">
              <ButtonLink href={whyChoose.cta.href} variant="primary">
                {whyChoose.cta.label}
              </ButtonLink>
            </div>
          </div>

          {/* Middle column (~40%) */}
          <div className="lg:col-span-5">
            <StatsCard />
          </div>

          {/* Right column (~35%) */}
          <div className="lg:col-span-4">
            <div className="ds-card-shadow overflow-hidden rounded-[4px] border border-[var(--border)] bg-white">
              <Image
                src={whyChoose.shopImage}
                alt={whyChoose.shopImageAlt}
                width={800}
                height={600}
                sizes="(max-width: 767px) 94vw, (max-width: 1023px) 46vw, 380px"
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
