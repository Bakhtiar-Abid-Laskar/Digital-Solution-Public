"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ChevronDown, Menu } from "lucide-react";
import { siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";
import { Logo } from "../ui/Logo";
import { Button } from "../ui/Button";
import { useQuoteModal } from "../forms/QuoteContext";
import { MobileDrawer } from "./MobileDrawer";

export function Header() {
  const pathname = usePathname() || "/";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { openQuoteModal } = useQuoteModal();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-white shadow-[0_2px_10px_rgba(11,27,77,0.06)]">
      <div className="ds-container flex h-[72px] items-center justify-between gap-4 xl:h-[84px]">
        <Logo variant="header" />

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex xl:gap-7">
          {siteConfig.navLinks.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            if (item.hasDropdown) {
              return (
                <DropdownMenu.Root key={item.href}>
                  <DropdownMenu.Trigger asChild>
                    <button
                      type="button"
                      className={cn(
                        "font-heading relative inline-flex h-[72px] cursor-pointer items-center gap-1 text-[13px] font-semibold tracking-[0.03em] uppercase transition-colors hover:text-[var(--blue-600)] xl:h-[84px]",
                        isActive ? "text-[var(--blue-600)]" : "text-[var(--ink)]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      {isActive && (
                        <span
                          className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--blue-600)]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </DropdownMenu.Trigger>

                  <DropdownMenu.Portal>
                    <DropdownMenu.Content
                      align="start"
                      sideOffset={0}
                      className="z-50 min-w-[260px] rounded-[6px] border border-[var(--border)] bg-white p-1.5 shadow-xl"
                    >
                      <DropdownMenu.Item asChild>
                        <Link
                          href="/services"
                          className="font-heading block rounded-[4px] px-3 py-2 text-[12.5px] font-bold text-[var(--blue-600)] uppercase outline-none hover:bg-[var(--surface-alt)] focus:bg-[var(--surface-alt)]"
                        >
                          All Services Overview
                        </Link>
                      </DropdownMenu.Item>
                      <DropdownMenu.Separator className="my-1 h-px bg-[var(--border)]" />
                      {services.map((service) => (
                        <DropdownMenu.Item key={service.slug} asChild>
                          <Link
                            href={`/services/${service.slug}`}
                            className="block rounded-[4px] px-3 py-2 text-[13px] font-medium text-[var(--ink)] outline-none hover:bg-[var(--surface-alt)] hover:text-[var(--blue-600)] focus:bg-[var(--surface-alt)]"
                          >
                            {service.title}
                          </Link>
                        </DropdownMenu.Item>
                      ))}
                    </DropdownMenu.Content>
                  </DropdownMenu.Portal>
                </DropdownMenu.Root>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-heading relative inline-flex h-[72px] items-center text-[13px] font-semibold tracking-[0.03em] uppercase transition-colors hover:text-[var(--blue-600)] xl:h-[84px]",
                  isActive ? "text-[var(--blue-600)]" : "text-[var(--ink)]"
                )}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--blue-600)]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Button type="button" onClick={() => openQuoteModal()} showArrow={false}>
            Get a Quote
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-alt)] lg:hidden"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <MobileDrawer open={drawerOpen} onOpenChange={setDrawerOpen} pathname={pathname} />
    </header>
  );
}
