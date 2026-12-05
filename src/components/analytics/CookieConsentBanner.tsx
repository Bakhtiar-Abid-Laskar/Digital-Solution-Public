"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { SlidersHorizontal, X } from "lucide-react";
import { useCookieConsent } from "./CookieConsentContext";
import { Button } from "../ui/Button";

export function CookieConsentBanner() {
  const {
    consent,
    hydrated,
    manageOpen,
    setManageOpen,
    acceptAll,
    rejectNonEssential,
    savePreferences,
  } = useCookieConsent();
  const [analyticsDraft, setAnalyticsDraft] = useState(false);

  useEffect(() => {
    setAnalyticsDraft(Boolean(consent?.analytics));
  }, [consent, manageOpen]);

  if (!hydrated) return null;

  const showBanner = consent === null && !manageOpen;

  return (
    <>
      {showBanner && (
        <aside
          aria-label="Cookie Consent"
          className="fixed inset-x-0 bottom-[64px] z-40 border-t border-[var(--border)] bg-white/95 px-4 py-3.5 shadow-[0_-8px_28px_rgba(11,27,77,0.14)] backdrop-blur-sm md:bottom-0"
        >
          <div className="ds-container flex flex-col items-start justify-between gap-3 px-0 lg:flex-row lg:items-center">
            <div className="max-w-[740px] text-[13px] leading-[1.55] text-[var(--body)]">
              <p className="font-heading text-[13.5px] font-bold text-[var(--ink)]">
                We respect your privacy
              </p>
              <p className="mt-0.5">
                Essential storage keeps this site functional. Optional analytics cookies load only
                with your permission. Read our{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[var(--blue-600)] hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex w-full flex-wrap items-center gap-2 lg:w-auto lg:justify-end">
              <Button
                type="button"
                variant="outline-light"
                showArrow={false}
                onClick={() => setManageOpen(true)}
                className="h-10 min-h-[44px] px-3.5 text-[12px]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Manage</span>
                </span>
              </Button>
              <Button
                type="button"
                variant="outline-light"
                showArrow={false}
                onClick={rejectNonEssential}
                className="h-10 min-h-[44px] px-3.5 text-[12px]"
              >
                Reject
              </Button>
              <Button
                type="button"
                variant="primary"
                showArrow={false}
                onClick={acceptAll}
                className="h-10 min-h-[44px] px-4 text-[12px]"
              >
                Accept
              </Button>
            </div>
          </div>
        </aside>
      )}

      <Dialog.Root open={manageOpen} onOpenChange={setManageOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--navy-950)]/65 backdrop-blur-xs" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-24px)] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-[8px] border border-[var(--border)] bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-3.5">
              <div>
                <Dialog.Title className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
                  Cookie Preferences
                </Dialog.Title>
                <p className="mt-0.5 text-[13px] text-[var(--body)]">
                  Manage optional scripts used on this website.
                </p>
              </div>
              <Dialog.Close
                aria-label="Close cookie preferences"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </Dialog.Close>
            </div>

            <div className="mt-4 space-y-3.5">
              <div className="rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-heading text-[14px] font-bold text-[var(--ink)]">
                    Essential Storage
                  </p>
                  <span className="rounded-[3px] bg-[#EEF4FF] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink)] uppercase">
                    Always Active
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-[1.5] text-[var(--body)]">
                  Remembers your cookie consent choice and supports core site navigation and enquiry
                  forms.
                </p>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-[6px] border border-[var(--border)] bg-white p-4">
                <div>
                  <span className="font-heading block text-[14px] font-bold text-[var(--ink)]">
                    Analytics Cookies (Google Analytics)
                  </span>
                  <span className="mt-1 block text-[13px] leading-[1.5] text-[var(--body)]">
                    Helps us understand which service pages and guides are most helpful. Disabled
                    unless you opt in.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsDraft}
                  onChange={(e) => setAnalyticsDraft(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[var(--blue-600)]"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2.5">
              <Button
                type="button"
                variant="outline-light"
                showArrow={false}
                onClick={rejectNonEssential}
              >
                Reject All
              </Button>
              <Button
                type="button"
                variant="primary"
                showArrow={false}
                onClick={() => savePreferences(analyticsDraft)}
              >
                Save Preferences
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
