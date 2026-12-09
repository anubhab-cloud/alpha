"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { FESTIVAL_FACTS } from "@/data/festival";
import { PRIMARY_CTA, PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { BrandMark } from "../shared/BrandMark";
import { ThemeToggle } from "../shared/ThemeToggle";
import { Sheet } from "../ui/Sheet";

export function PrecisionRailHeader() {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6 md:h-16">
        {/* Identity */}
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md px-1 font-bold tracking-tight text-foreground transition-colors hover:text-accent"
          >
            <BrandMark className="h-7 w-7 shrink-0" />
            <span className="truncate text-base sm:text-lg">
              {FESTIVAL_FACTS.shortName}
            </span>
          </Link>
          <span className="hidden rounded border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[11px] font-medium text-muted sm:inline-flex">
            9–10 DEC
          </span>
        </div>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-1">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-surface-elevated text-foreground underline decoration-accent decoration-2 underline-offset-8"
                    : "text-muted hover:bg-surface hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <Link
            href={PRIMARY_CTA.href}
            aria-current={pathname === PRIMARY_CTA.href ? "page" : undefined}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-accent px-3.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover sm:px-4"
          >
            <span>{PRIMARY_CTA.label}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            ref={menuTriggerRef}
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-expanded={sheetOpen}
            aria-haspopup="dialog"
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface-elevated text-foreground transition-colors hover:border-border-strong hover:bg-surface md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Sheet Menu (adapted from @ln-dev7 Classic Header with Sheet Menu pattern) */}
      <Sheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={FESTIVAL_FACTS.name}
        description={`${FESTIVAL_FACTS.datesDisplay} · ${FESTIVAL_FACTS.venueShort}`}
        triggerRef={menuTriggerRef}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
          <Link
            href="/"
            onClick={() => setSheetOpen(false)}
            aria-current={pathname === "/" ? "page" : undefined}
            className={`flex min-h-[44px] items-center justify-between rounded-md border px-3 py-2.5 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "border-accent bg-surface-elevated text-foreground"
                : "border-transparent text-foreground hover:bg-surface-elevated"
            }`}
          >
            <span>Home</span>
            <span className="font-mono text-[11px] text-muted">Overview</span>
          </Link>

          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSheetOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[44px] items-center justify-between rounded-md border px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-accent bg-surface-elevated text-foreground"
                    : "border-transparent text-foreground hover:bg-surface-elevated"
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-muted">
                  {item.provisional ? "Provisional" : ""}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 border-t border-border pt-4">
          <p className="mb-3 font-mono text-xs text-muted">
            {FESTIVAL_FACTS.datesDisplay} · {FESTIVAL_FACTS.timezone}
            <br />
            {FESTIVAL_FACTS.venueShort}
          </p>
          <Link
            href={PRIMARY_CTA.href}
            onClick={() => setSheetOpen(false)}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            <span>{PRIMARY_CTA.label} for RoboFiesta</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Sheet>
    </header>
  );
}
