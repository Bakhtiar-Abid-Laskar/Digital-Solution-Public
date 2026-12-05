import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline-dark" | "outline-light";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--blue-600)] text-white border border-transparent hover:bg-[var(--blue-500)] ds-btn-primary-shadow",
  "outline-dark":
    "bg-transparent text-white border-[1.5px] border-white hover:bg-white hover:text-[var(--navy-900)]",
  "outline-light":
    "bg-white text-[var(--blue-600)] border-[1.5px] border-[var(--blue-600)] hover:bg-[var(--blue-600)] hover:text-white",
};

const baseClasses =
  "group inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-[4px] px-5 font-heading text-[13px] font-semibold tracking-[0.04em] uppercase transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  showArrow?: boolean;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  showArrow = true,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(baseClasses, variantClasses[variant], className)} {...props}>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  showArrow?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

export function ButtonLink({
  href,
  variant = "primary",
  showArrow = true,
  className,
  children,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(baseClasses, variantClasses[variant], className)}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
