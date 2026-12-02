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
        <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {siteConfig.featureStrip.map((item) => {
            const Icon = featureIconMap[item.icon];
            return (
              <div key={item.id} className="flex items-center gap-3">
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 text-white"
                  aria-hidden="true"
                >
                  <Icon className="h-[18px] w-[18px] stroke-[1.75]" />
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="font-heading text-[13.5px] font-bold text-white">{item.title}</p>
                  <p className="mt-0.5 text-[12px] text-white/80">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
