import { Award, Smile, Users, Zap } from "lucide-react";
import { siteConfig } from "@/content/site";

const featureIconMap = {
  users: Users,
  zap: Zap,
  award: Award,
  smile: Smile,
};

export function FeatureStrip() {
  return (
    <section
      aria-label="Key Service Guarantees"
      className="border-t border-white/10 bg-[#07194D] text-white"
    >
      <div className="ds-container py-4 xl:py-5">
        <div className="grid grid-cols-2 gap-x-3 gap-y-3.5 sm:gap-x-5 sm:gap-y-4 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
          {siteConfig.featureStrip.map((item) => {
            const Icon = featureIconMap[item.icon];
            return (
              <div
                key={item.id}
                className="flex items-center gap-2.5 sm:gap-3 lg:px-5 lg:first:pl-0 lg:last:pr-0"
              >
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 text-white sm:h-9 sm:w-9"
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4 stroke-[1.75] sm:h-[18px] sm:w-[18px]" />
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="font-heading text-[12.5px] font-bold text-white sm:text-[13.5px]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/80 sm:text-[12px]">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
