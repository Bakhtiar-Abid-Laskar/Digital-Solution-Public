"use client";

import type { ReactNode } from "react";
import { Button } from "../ui/Button";
import { useQuoteModal } from "./QuoteContext";

type QuoteTriggerButtonProps = {
  service?: string;
  details?: string;
  variant?: "primary" | "outline-dark" | "outline-light";
  className?: string;
  children?: ReactNode;
};

export function QuoteTriggerButton({
  service,
  details,
  variant = "primary",
  className,
  children = "Get a Free Quote",
}: QuoteTriggerButtonProps) {
  const { openQuoteModal } = useQuoteModal();

  return (
    <Button
      type="button"
      variant={variant}
      className={className}
      onClick={() => openQuoteModal({ service, details })}
    >
      {children}
    </Button>
  );
}
