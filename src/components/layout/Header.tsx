"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";
import { Logo } from "../ui/Logo";
import { Button } from "../ui/Button";
import { SiteSearch } from "../ui/SiteSearch";
import { useQuoteModal } from "../forms/QuoteContext";
import { MobileDrawer } from "./MobileDrawer";

export function Header() {
  const pathname = usePathname() || "/";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { openQuoteModal } = useQuoteModal();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-white shadow-[0_2px_10px_rgba(11,27,77,0.06)]">
      <div className="ds-container flex h-[92px] items-center justify-between gap-4 sm:h-[96px] xl:h-[112px]">
        <Logo variant="header" />

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {siteConfig.navLinks.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            if (item.hasDropdown) {
              return (
                <DropdownMenu.Root key={item.href}>
                  <DropdownMenu.Trigger asChild>
                    <button
                      type="button"
                      className={cn(
                        "font-heading relative inline-flex h-[92px] cursor-pointer items-center gap-1 text-[13px] font-semibold tracking-[0.03em] uppercase transition-colors hover:text-[var(--blue-600)] sm:h-[96px] xl:h-[112px]",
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
                  "font-heading relative inline-flex h-[92px] items-center text-[13px] font-semibold tracking-[0.03em] uppercase transition-colors hover:text-[var(--blue-600)] sm:h-[96px] xl:h-[112px]",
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

        {/* Desktop CTA + Search */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search services and IT guides"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-[var(--border)] text-[var(--ink)] transition-colors hover:border-[var(--blue-600)] hover:text-[var(--blue-600)] active:scale-95"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <Button type="button" onClick={() => openQuoteModal()} showArrow={false}>
            Get a Quote
          </Button>
        </div>

        {/* Mobile search + menu buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search services and IT guides"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-alt)] active:scale-95"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileDrawer open={drawerOpen} onOpenChange={setDrawerOpen} pathname={pathname} />

      <Dialog.Root open={searchOpen} onOpenChange={setSearchOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--navy-950)]/65 backdrop-blur-xs" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed top-6 left-1/2 z-50 max-h-[85vh] w-[calc(100%-24px)] max-w-[640px] -translate-x-1/2 overflow-y-auto rounded-[8px] border border-[var(--border)] bg-white p-5 shadow-2xl sm:top-16 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <Dialog.Title className="font-heading text-[18px] font-bold text-[var(--ink)] uppercase">
                Search Services &amp; Guides
              </Dialog.Title>
              <Dialog.Close
                aria-label="Close search dialog"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </Dialog.Close>
            </div>
            <Suspense
              fallback={<p className="text-[14px] text-[var(--body)]">Loading search...</p>}
            >
              <SiteSearch onNavigate={() => setSearchOpen(false)} />
            </Suspense>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  );
}
