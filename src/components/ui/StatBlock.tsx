"use client";

import { useEffect, useRef, useState } from "react";
import { Target, UserCheck, Users } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import type { StatItem } from "@/content/site";

const statIconMap = {
  users: Users,
  "user-check": UserCheck,
  target: Target,
};

export function StatBlock({ stat }: { stat: StatItem }) {
  const Icon = statIconMap[stat.icon];
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [displayCount, setDisplayCount] = useState(stat.numericValue);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (prefersReduced || hasAnimated.current) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        const start = performance.now();
        const duration = 900;
        const target = stat.numericValue;

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayCount(Math.max(1, Math.round(eased * target)));
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplayCount(target);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReduced, stat.numericValue]);

  const words = stat.label.split(" ");
  const firstLine = words.slice(0, -1).join(" ");
  const secondLine = words[words.length - 1] ?? "";

  return (
    <div ref={ref} className="flex items-center gap-4 px-5 py-4 sm:px-6">
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[#F5F8FD] text-[var(--blue-600)]"
        aria-hidden="true"
      >
        <Icon className="h-6 w-6 stroke-[1.75]" />
      </div>

      <div className="flex items-center gap-3">
        <span className="font-heading min-w-[88px] text-[30px] leading-none font-bold text-[var(--ink)] tabular-nums sm:min-w-[104px] sm:text-[36px]">
          {displayCount}
          {stat.suffix}
        </span>
        <span className="text-[13px] leading-[1.3] font-medium text-[var(--body)]">
          {firstLine}
          <br />
          {secondLine}
        </span>
      </div>
    </div>
  );
}
