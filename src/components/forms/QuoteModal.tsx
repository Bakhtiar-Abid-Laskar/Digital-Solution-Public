"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useQuoteModal } from "./QuoteContext";
import { QuoteForm } from "./QuoteForm";

export function QuoteModal() {
  const { isOpen, closeQuoteModal, preselectedService, preselectedDetails } = useQuoteModal();

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && closeQuoteModal()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--navy-950)]/65 backdrop-blur-[2px]" />
        <Dialog.Content
          className="fixed top-1/2 left-1/2 z-50 max-h-[92vh] w-[calc(100%-32px)] max-w-[520px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[6px] border border-[var(--border)] bg-white p-6 shadow-2xl"
          aria-describedby="quote-modal-desc"
        >
          <div className="mb-4 flex items-start justify-between gap-4 border-b border-[var(--border)] pb-3.5">
            <div>
              <Dialog.Title className="font-heading text-[20px] font-bold text-[var(--ink)] uppercase">
                Get a Free Quote
              </Dialog.Title>
              <Dialog.Description
                id="quote-modal-desc"
                className="mt-1 text-[13px] text-[var(--body)]"
              >
                Tell us what you need and our Silchar team will reply promptly.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Close quote modal"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] text-[var(--body)] hover:bg-[var(--surface-alt)] hover:text-[var(--ink)]"
            >
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>

          <QuoteForm
            preselectedService={preselectedService}
            preselectedDetails={preselectedDetails}
            onClose={closeQuoteModal}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
