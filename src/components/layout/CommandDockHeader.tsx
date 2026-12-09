"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  CalendarDays,
  Cpu,
  Home,
  Info,
} from "lucide-react";
import { FESTIVAL_FACTS } from "@/data/festival";
import { PRIMARY_CTA, PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { BrandMark } from "../shared/BrandMark";
import { ThemeToggle } from "../shared/ThemeToggle";

const MOBILE_DOCK_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Events", href: "/events", icon: Cpu },
  { label: "Schedule", href: "/schedule", icon: CalendarDays },
  { label: "Info", href: "/info", icon: Info },
] as const;

export function CommandDockHeader() {
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-surface">
        {/* Desktop telemetry strip */}
        <div className="hidden border-b border-border bg-surface-elevated md:block">
          <div className="mx-auto flex h-8 max-w-6xl items-center justify-between px-6 font-mono text-[11px] tracking-wide text-muted">
            <span>{FESTIVAL_FACTS.venueShort.toUpperCase()}</span>
            <span>
              {FESTIVAL_FACTS.datesDisplay.toUpperCase()} ·{" "}
              {FESTIVAL_FACTS.timezone.toUpperCase()}
            </span>
            <span>DEMO PREVIEW · STAGE 1</span>
          </div>
        </div>

        {/* Main bar (Mobile compact top bar + Desktop architectural bar) */}
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6 md:h-16">
          <Link
            href="/"
            className="inline-flex min-h-[44px] min-w-0 items-center gap-2.5 rounded-md px-1 font-bold tracking-tight text-foreground transition-colors hover:text-accent"
          >
            <BrandMark className="h-7 w-7 shrink-0" />
            <div className="flex min-w-0 flex-col leading-none">
              <span className="truncate text-base sm:text-lg">
                {FESTIVAL_FACTS.name}
              </span>
              <span className="font-mono text-[10px] font-normal text-muted md:hidden">
                9–10 Dec · RVITM
              </span>
            </div>
          </Link>

          {/* Desktop segmented links */}
          <nav
            aria-label="Primary navigation"
            className="hidden h-full items-stretch md:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative inline-flex items-center border-l border-border px-4 text-sm font-medium transition-colors last:border-r ${
                    isActive
                      ? "bg-surface-elevated text-foreground"
                      : "text-muted hover:bg-background hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-accent"
                    />
                  ) : null}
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
          </div>
        </div>
      </header>

      {/* Mobile Bottom Dock (400px-first thumb zone) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden"
      >
        <div className="grid grid-cols-4">
          {MOBILE_DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex min-h-[52px] flex-col items-center justify-center gap-1 px-1 py-1.5 text-[11px] font-medium transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-accent"
                  />
                ) : null}
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
