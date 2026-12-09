import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin, ShieldAlert } from "lucide-react";
import { FESTIVAL_FACTS } from "@/data/festival";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 md:py-10">
      {/* Provisional Stage 1 Identity & Primary Action (400px-first) */}
      <section className="rounded-lg border border-border bg-surface p-5 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs font-medium text-foreground">
            {FESTIVAL_FACTS.stageLabel}
          </span>
          <span className="rounded border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted">
            Demo Build
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          {FESTIVAL_FACTS.name}
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {FESTIVAL_FACTS.tagline}. Explore{" "}
          {FESTIVAL_FACTS.observedEventCount} robotics, coding, gaming, and
          technical competitions—built mobile-first for fast discovery and
          registration.
        </p>

        {/* Verified festival facts */}
        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-md border border-border bg-background p-3.5">
            <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
              <CalendarDays className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Dates</span>
            </dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">
              {FESTIVAL_FACTS.datesDisplay} ({FESTIVAL_FACTS.timezone})
            </dd>
          </div>

          <div className="rounded-md border border-border bg-background p-3.5">
            <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Venue</span>
            </dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">
              {FESTIVAL_FACTS.venueShort}
            </dd>
          </div>

          <div className="rounded-md border border-border bg-background p-3.5">
            <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
              <ShieldAlert className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Status</span>
            </dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">
              Demo Preview (Official: Sold Out)
            </dd>
          </div>
        </dl>

        {/* Primary actions: full-width at 400px, inline on sm+ */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/register"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover sm:w-auto"
          >
            <span>Register (Demo)</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/events"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-border bg-surface-elevated px-5 text-sm font-medium text-foreground transition-colors hover:border-border-strong sm:w-auto"
          >
            Browse Events (Stage 2)
          </Link>
        </div>

        <p className="mt-5 border-t border-border pt-4 font-mono text-xs leading-relaxed text-muted">
          {FESTIVAL_FACTS.officialStatusNote} Event-specific rules, timings,
          and prize details remain TBA until Stage 2 source verification.
        </p>
      </section>

      {/* Navigation Direction Comparison for Owner Approval */}
      <section className="mt-6 grid gap-4 md:grid-cols-2">
        <article className="rounded-lg border border-border bg-surface p-5">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
            Direction A
          </p>
          <h2 className="mt-1 text-lg font-bold text-foreground">
            Precision Rail + Mobile Sheet
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Single-row sticky header with brand, visible Register CTA, and a
            44px slide-over Sheet menu on mobile (adapted from @ln-dev7
            header-17 behavior with native focus trap and Escape handling).
          </p>
          <ul className="mt-3 space-y-1 font-mono text-xs text-muted">
            <li>• Zero bottom-bar footprint on 400px mobile</li>
            <li>• Clean horizontal rail on 768px+ desktop</li>
          </ul>
        </article>

        <article className="rounded-lg border border-border bg-surface p-5">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
            Direction B
          </p>
          <h2 className="mt-1 text-lg font-bold text-foreground">
            Command Dock + Telemetry Strip
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Compact top identity bar paired with a thumb-zone bottom navigation
            dock on 400px mobile, scaling to a two-tier telemetry strip and
            segmented rail on desktop.
          </p>
          <ul className="mt-3 space-y-1 font-mono text-xs text-muted">
            <li>• One-tap thumb access for Home / Events / Schedule / Info</li>
            <li>• Architectural segmented borders on desktop</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
