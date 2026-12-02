import { siteConfig } from "@/content/site";
import { StatBlock } from "../ui/StatBlock";

export function StatsCard() {
  return (
    <div className="ds-card-shadow divide-y divide-[var(--border)] rounded-[6px] border border-[var(--border)] bg-white">
      {siteConfig.stats.map((stat) => (
        <StatBlock key={stat.id} stat={stat} />
      ))}
    </div>
  );
}
