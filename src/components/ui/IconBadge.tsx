import { Cctv, Fingerprint, Globe, Headset, Monitor, ShoppingCart } from "lucide-react";
import type { ServiceIconKey } from "@/content/services";
import { cn } from "@/lib/utils";

const iconMap = {
  monitor: Monitor,
  cctv: Cctv,
  fingerprint: Fingerprint,
  globe: Globe,
  "shopping-cart": ShoppingCart,
  headset: Headset,
};

type IconBadgeProps = {
  icon: ServiceIconKey;
  className?: string;
};

export function IconBadge({ icon, className }: IconBadgeProps) {
  const Icon = iconMap[icon];
  return (
    <span
      className={cn(
        "inline-flex h-7 w-7 items-center justify-center rounded-[5px] bg-[var(--blue-600)] text-white shadow-sm ring-2 ring-white",
        className
      )}
      aria-hidden="true"
    >
      <Icon className="h-4 w-4 stroke-[2]" />
    </span>
  );
}
