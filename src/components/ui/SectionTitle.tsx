import { cn } from "@/lib/utils";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
  return (
    <div className={cn("text-center", className)}>
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <span className="h-[2px] w-7 bg-[var(--ink)] sm:w-10" aria-hidden="true" />
        <h2 className="font-heading text-[20px] font-bold tracking-[0.04em] text-[var(--ink)] uppercase md:text-[24px]">
          {title}
        </h2>
        <span className="h-[2px] w-7 bg-[var(--ink)] sm:w-10" aria-hidden="true" />
      </div>
      {subtitle && (
        <p className="font-heading mt-1.5 text-[13px] font-medium tracking-[0.04em] text-[var(--body)] uppercase md:text-[15px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
