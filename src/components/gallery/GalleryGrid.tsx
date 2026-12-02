"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Expand } from "lucide-react";
import { galleryCategories, galleryItems, type GalleryCategory } from "@/content/gallery";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

export function GalleryGrid() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const isValidCategory = (val: string | null): val is GalleryCategory =>
    val !== null && (galleryCategories as readonly string[]).includes(val);

  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>(
    isValidCategory(initialParam) ? initialParam : "All"
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (isValidCategory(initialParam)) {
      setSelectedCategory(initialParam);
    }
  }, [initialParam]);

  const filtered =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Category Filters */}
      <div
        role="group"
        aria-label="Filter gallery by work category"
        className="flex flex-wrap items-center justify-center gap-2.5"
      >
        {galleryCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={cn(
                "font-heading min-h-[44px] cursor-pointer rounded-[4px] border px-4 py-2 text-[12.5px] font-semibold uppercase transition-colors",
                isActive
                  ? "border-[var(--blue-600)] bg-[var(--blue-600)] text-white"
                  : "border-[var(--border)] bg-white text-[var(--ink)] hover:border-[var(--blue-600)] hover:text-[var(--blue-600)]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group ds-card-shadow ds-card-shadow-hover cursor-pointer overflow-hidden rounded-[6px] border border-[var(--border)] bg-white p-3 text-left transition-all duration-200 hover:-translate-y-1"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#F5F8FD]">
              <Image
                src={item.image}
                alt={item.alt}
                width={800}
                height={600}
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 360px"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span
                className="absolute right-2.5 bottom-2.5 inline-flex h-9 w-9 items-center justify-center rounded-[4px] bg-[var(--navy-950)]/80 text-white opacity-90 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              >
                <Expand className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 px-1">
              <h2 className="font-heading text-[15px] font-bold text-[var(--ink)] group-hover:text-[var(--blue-600)]">
                {item.title}
              </h2>
              <span className="rounded-[3px] bg-[#EEF4FF] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink)]">
                {item.category}
              </span>
            </div>
          </button>
        ))}
      </div>

      <Lightbox
        items={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
