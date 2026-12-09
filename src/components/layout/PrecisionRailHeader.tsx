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
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 md:h-16">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-extrabold tracking-tight text-foreground transition-colors hover:text-accent"
          >
            <BrandMark className="h-6 w-6 shrink-0" />
            <span className="truncate text-base sm:text-lg">
              RoboFiesta<span className="text-accent">’26</span>
            </span>
          </Link>
          <span className="hidden border-l border-border pl-3 font-mono text-[11px] uppercase tracking-wider text-muted sm:inline-block">
            9–10 Dec · RVITM
          </span>
        </div>

        <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-1">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center px-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-foreground shadow-[inset_0_-2px_0_var(--rf-accent)]"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle className="rounded-none" />
          <Link
            href={PRIMARY_CTA.href}
            aria-current={pathname === PRIMARY_CTA.href ? "page" : undefined}
            className="inline-flex min-h-[44px] items-center gap-1.5 bg-accent px-3.5 text-sm font-bold text-accent-foreground transition-colors hover:bg-accent-hover sm:px-4"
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
            className="inline-flex h-11 w-11 items-center justify-center border border-border-strong bg-surface text-foreground transition-colors hover:border-accent md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Sheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={FESTIVAL_FACTS.name}
        description={`${FESTIVAL_FACTS.datesDisplay} · ${FESTIVAL_FACTS.venueShort}`}
        triggerRef={menuTriggerRef}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col border-t border-border">
          <Link
            href="/"
            onClick={() => setSheetOpen(false)}
            aria-current={pathname === "/" ? "page" : undefined}
            className={`flex min-h-[44px] items-center justify-between border-b border-border px-2 py-3 text-sm font-semibold transition-colors ${
              pathname === "/" ? "text-accent" : "text-foreground hover:text-accent"
            }`}
          >
            <span>Overview</span>
          </Link>

          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSheetOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[44px] items-center justify-between border-b border-border px-2 py-3 text-sm font-semibold transition-colors ${
                  isActive ? "text-accent" : "text-foreground hover:text-accent"
                }`}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-6">
          <p className="mb-3 font-mono text-xs text-muted">
            {FESTIVAL_FACTS.datesDisplay} · {FESTIVAL_FACTS.timezone}
            <br />
            {FESTIVAL_FACTS.venueShort}
          </p>
          <Link
            href={PRIMARY_CTA.href}
            onClick={() => setSheetOpen(false)}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 bg-accent px-4 py-2.5 text-sm font-bold text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            <span>{PRIMARY_CTA.label} (Demo)</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Sheet>
    </header>
  );
}
