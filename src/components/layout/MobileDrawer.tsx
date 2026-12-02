"use client";

import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, Phone, X } from "lucide-react";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Logo } from "../ui/Logo";
import { Button, ButtonLink } from "../ui/Button";
import { useQuoteModal } from "../forms/QuoteContext";

type MobileDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pathname: string;
};

export function MobileDrawer({ open, onOpenChange, pathname }: MobileDrawerProps) {
  const { openQuoteModal } = useQuoteModal();

  const handleClose = () => onOpenChange(false);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--navy-950)]/60 backdrop-blur-[2px]" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[340px] flex-col bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3.5">
            <Dialog.Title className="sr-only">Mobile Navigation Menu</Dialog.Title>
            <Logo variant="header" />
            <Dialog.Close
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
            >
              <X className="h-6 w-6" />
            </Dialog.Close>
          </div>

          <nav aria-label="Mobile Navigation" className="flex-1 overflow-y-auto px-4 py-4">
            <ul className="space-y-1">
              {siteConfig.navLinks.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                if (item.hasDropdown) {
                  return (
                    <li key={item.href}>
                      <Accordion.Root type="single" collapsible>
                        <Accordion.Item value="services">
                          <Accordion.Header>
                            <Accordion.Trigger
                              className={cn(
                                "group font-heading flex min-h-[44px] w-full items-center justify-between rounded-[4px] px-3 text-[15px] font-semibold uppercase transition-colors hover:bg-[var(--surface-alt)]",
                                isActive ? "text-[var(--blue-600)]" : "text-[var(--ink)]"
                              )}
                            >
                              <span>{item.label}</span>
                              <ChevronDown
                                className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180"
                                aria-hidden="true"
                              />
                            </Accordion.Trigger>
                          </Accordion.Header>
                          <Accordion.Content className="overflow-hidden pl-3">
                            <ul className="space-y-0.5 border-l-2 border-[var(--border)] py-1 pl-3">
                              <li>
                                <Link
                                  href="/services"
                                  onClick={handleClose}
                                  className="flex min-h-[44px] items-center text-[13.5px] font-semibold text-[var(--blue-600)]"
                                >
                                  All Services Overview
                                </Link>
                              </li>
                              {services.map((service) => (
                                <li key={service.slug}>
                                  <Link
                                    href={`/services/${service.slug}`}
                                    onClick={handleClose}
                                    className="flex min-h-[44px] items-center text-[13.5px] text-[var(--body)] hover:text-[var(--ink)]"
                                  >
                                    {service.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </Accordion.Content>
                        </Accordion.Item>
                      </Accordion.Root>
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={handleClose}
                      className={cn(
                        "font-heading flex min-h-[44px] items-center rounded-[4px] px-3 text-[15px] font-semibold uppercase transition-colors hover:bg-[var(--surface-alt)]",
                        isActive ? "bg-[#EEF4FF] text-[var(--blue-600)]" : "text-[var(--ink)]"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="space-y-2.5 border-t border-[var(--border)] bg-[var(--surface-alt)] p-4">
            <Button
              type="button"
              className="w-full"
              onClick={() => {
                handleClose();
                openQuoteModal();
              }}
            >
              Get a Quote
            </Button>
            <ButtonLink
              href={`tel:+91${siteConfig.phones[0]}`}
              variant="outline-light"
              showArrow={false}
              className="w-full"
              onClick={() => trackEvent("click_call", { location: "mobile_drawer" })}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {siteConfig.phones[0]}</span>
            </ButtonLink>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
