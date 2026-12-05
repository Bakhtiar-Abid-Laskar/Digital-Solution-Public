"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type CookieConsentState = {
  essential: true;
  analytics: boolean;
  updatedAt: string;
};

type CookieConsentContextValue = {
  consent: CookieConsentState | null;
  hydrated: boolean;
  manageOpen: boolean;
  setManageOpen: (open: boolean) => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (analytics: boolean) => void;
};

const STORAGE_KEY = "ds_cookie_consent_v1";

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<CookieConsentState | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [manageOpen, setManageOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
        if (typeof parsed.analytics === "boolean") {
          setConsent({
            essential: true,
            analytics: parsed.analytics,
            updatedAt: parsed.updatedAt || new Date().toISOString(),
          });
        }
      }
    } catch {
      // Ignore storage errors in restricted environments
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = useCallback((analytics: boolean) => {
    const next: CookieConsentState = {
      essential: true,
      analytics,
      updatedAt: new Date().toISOString(),
    };
    setConsent(next);
    setManageOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const acceptAll = useCallback(() => persist(true), [persist]);
  const rejectNonEssential = useCallback(() => persist(false), [persist]);
  const savePreferences = useCallback((analytics: boolean) => persist(analytics), [persist]);

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        hydrated,
        manageOpen,
        setManageOpen,
        acceptAll,
        rejectNonEssential,
        savePreferences,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error("useCookieConsent must be used within CookieConsentProvider");
  }
  return ctx;
}
