"use client";

import { useEffect } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/content/gallery";

type LightboxProps = {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
};

export function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = activeIndex !== null ? items[activeIndex] : undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, items.length, onNavigate]);

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--navy-950)]/85 backdrop-blur-xs" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-24px)] max-w-[880px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[6px] border border-white/15 bg-[var(--navy-950)] text-white shadow-2xl"
        >
          {activeItem && activeIndex !== null && (
            <>
              <div className="flex items-center justify-between gap-4 border-b border-white/15 px-4 py-3 sm:px-5">
                <div>
                  <Dialog.Title className="font-heading text-[16px] font-bold text-white uppercase sm:text-[18px]">
                    {activeItem.title}
                  </Dialog.Title>
                  <p className="text-[12.5px] text-white/75">
                    {activeItem.category} ({activeIndex + 1} of {items.length})
                  </p>
                </div>
                <Dialog.Close
                  aria-label="Close lightbox"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] text-white/90 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-6 w-6" />
                </Dialog.Close>
              </div>

              <div className="relative flex items-center justify-center bg-black/30 p-3 sm:p-6">
                <div className="relative aspect-[4/3] w-full max-w-[740px] overflow-hidden rounded-[4px] bg-[#0B1B4D]">
                  <Image
                    src={activeItem.image}
                    alt={activeItem.alt}
                    fill
                    sizes="(max-width: 768px) 94vw, 740px"
                    className="object-contain"
                  />
                </div>

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                      aria-label="Previous gallery image"
                      className="absolute left-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[var(--navy-950)]/85 text-white ring-1 ring-white/30 transition-colors hover:bg-[var(--blue-600)] sm:left-4"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate((activeIndex + 1) % items.length)}
                      aria-label="Next gallery image"
                      className="absolute right-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[var(--navy-950)]/85 text-white ring-1 ring-white/30 transition-colors hover:bg-[var(--blue-600)] sm:right-4"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
