"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

type InfoTooltipProps = {
  label: string;
  content: string;
  className?: string;
};

export function InfoTooltip({ label, content, className }: InfoTooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const openedOnPointerRef = useRef(false);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <span
      ref={wrapperRef}
      className={cn("relative inline-flex items-center align-middle", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        onPointerDown={() => {
          if (!open) {
            openedOnPointerRef.current = true;
            setOpen(true);
          } else {
            openedOnPointerRef.current = false;
          }
        }}
        onClick={() => {
          if (openedOnPointerRef.current) {
            openedOnPointerRef.current = false;
            setOpen(true);
            return;
          }
          setOpen((prev) => !prev);
        }}
        onFocus={() => setOpen(true)}
        onBlur={(e) => {
          if (!wrapperRef.current?.contains(e.relatedTarget as Node | null)) {
            setOpen(false);
          }
        }}
        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[#EEF4FF] text-[var(--ink)] transition-colors hover:border-[var(--blue-600)] hover:bg-[var(--blue-600)] hover:text-white active:scale-95"
      >
        <Info className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-[6px] border border-white/15 bg-[var(--navy-950)] px-3.5 py-2.5 text-left text-[12.5px] leading-[1.5] font-normal text-white normal-case shadow-xl"
        >
          {content}
        </span>
      )}
    </span>
  );
}
