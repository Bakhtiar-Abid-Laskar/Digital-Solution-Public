"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

type QuoteContextValue = {
  isOpen: boolean;
  preselectedService: string;
  preselectedDetails: string;
  openQuoteModal: (options?: { service?: string; details?: string }) => void;
  closeQuoteModal: () => void;
};

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState("");
  const [preselectedDetails, setPreselectedDetails] = useState("");

  const openQuoteModal = useCallback((options?: { service?: string; details?: string }) => {
    setPreselectedService(options?.service ?? "");
    setPreselectedDetails(options?.details ?? "");
    setIsOpen(true);
    trackEvent("open_quote", { source: options?.service || "header_or_cta" });
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <QuoteContext.Provider
      value={{
        isOpen,
        preselectedService,
        preselectedDetails,
        openQuoteModal,
        closeQuoteModal,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuoteModal() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuoteModal must be used inside QuoteProvider");
  }
  return ctx;
}
