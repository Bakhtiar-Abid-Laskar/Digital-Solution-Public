import Image from "next/image";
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
      aria-label="Digital Solution – Smart Solution for a Digital Future"
      className={cn(
        "inline-flex items-center focus-visible:rounded",
        isFooter && "rounded-[8px] bg-white p-1.5 shadow-sm",
        className
      )}
    >
      <Image
        src="/images/logo.webp"
        alt="Digital Solution – Smart Solution for a Digital Future"
        width={512}
        height={512}
        priority={!isFooter}
        unoptimized
        className={cn(
          "object-contain",
          isFooter ? "h-[76px] w-[76px]" : "h-[62px] w-[62px] xl:h-[74px] xl:w-[74px]"
        )}
      />
    </Link>
  );
}
