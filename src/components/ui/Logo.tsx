import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "header" | "footer";
  className?: string;
};

export function Logo({ variant = "header", className }: LogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 focus-visible:rounded", className)}
    >
      <svg viewBox="0 0 56 56" className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" aria-hidden="true">
        <rect
          width="56"
          height="56"
          rx="10"
          fill={isFooter ? "#0B2A7A" : "#0A1F5C"}
          stroke={isFooter ? "rgba(255,255,255,0.2)" : "none"}
        />
        <path
          d="M10 14h12c8.8 0 14 5.2 14 14s-5.2 14-14 14H10V14zm7 6v16h5c4.8 0 8-3.1 8-8s-3.2-8-8-8h-5z"
          fill="#0A6CFF"
        />
        <path
          d="M31.5 19.5c0-3.1 2.6-5.4 6.6-5.4 3.1 0 5.7 1.1 7.4 2.8l-3.1 3.8c-1.2-1.1-2.6-1.7-4.2-1.7-1.6 0-2.5.7-2.5 1.7 0 1.2 1.2 1.7 4 2.6 4 1.2 6.5 3 6.5 6.7 0 4-3.2 6.9-8.1 6.9-3.7 0-6.8-1.3-8.8-3.5l3.3-4c1.5 1.5 3.4 2.3 5.4 2.3 1.7 0 2.8-.7 2.8-1.8 0-1.2-1.1-1.8-3.8-2.6-4-1.2-6.5-3-6.5-6.8z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="font-heading text-[18px] font-extrabold tracking-[0.03em] sm:text-[20px]">
          <span className={isFooter ? "text-white" : "text-[var(--blue-600)]"}>DIGITAL</span>{" "}
          <span className={isFooter ? "text-[#55A5FF]" : "text-[var(--navy-900)]"}>SOLUTION</span>
        </div>
        <span
          className={cn(
            "font-heading mt-1 text-[8.5px] font-semibold tracking-[0.14em] uppercase sm:text-[9px]",
            isFooter ? "text-white/80" : "text-[var(--navy-900)]"
          )}
        >
          SMART SOLUTION FOR A DIGITAL FUTURE
        </span>
      </div>
    </Link>
  );
}
