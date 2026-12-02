"use client";

import { useState } from "react";
import Image from "next/image";
import { productCategories, products, type ProductCategory } from "@/content/products";
import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";
import { useQuoteModal } from "../forms/QuoteContext";

export function ProductsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>("All");
  const { openQuoteModal } = useQuoteModal();

  const filtered =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Category Filter Buttons */}
      <div
        role="group"
        aria-label="Filter products by category"
        className="flex flex-wrap items-center justify-center gap-2.5"
      >
        {productCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedCategory(category)}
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

      {/* Products Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <article
            key={product.id}
            className="ds-card-shadow ds-card-shadow-hover flex flex-col overflow-hidden rounded-[6px] border border-[var(--border)] bg-white transition-all duration-200 hover:-translate-y-1"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F8FD]">
              <Image
                src={product.image}
                alt={product.alt}
                width={640}
                height={480}
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 360px"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading rounded-[3px] bg-[#EEF4FF] px-2.5 py-1 text-[11px] font-bold text-[var(--ink)] uppercase">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="text-[12px] font-semibold text-[var(--blue-600)]">
                    {product.badge}
                  </span>
                )}
              </div>

              <h2 className="font-heading mt-3 text-[17px] font-bold text-[var(--ink)]">
                {product.name}
              </h2>

              <p className="mt-1.5 flex-1 text-[14px] leading-[1.55] text-[var(--body)]">
                {product.summary}
              </p>

              <div className="mt-4 border-t border-[var(--border)] pt-3">
                <Button
                  type="button"
                  variant="outline-light"
                  className="w-full"
                  onClick={() =>
                    openQuoteModal({
                      service: product.serviceLabel,
                      details: `Product enquiry: ${product.name}`,
                    })
                  }
                >
                  Enquire
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
