import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, events } from "@/data/events";
import { FESTIVAL_FACTS } from "@/data/festival";

const FEATURED_SLUGS = [
  "robo-race",
  "robo-sumo",
  "build-your-web",
  "code-battle",
  "ctf",
  "tech-auction",
];

export default function HomePage() {
  const featured = FEATURED_SLUGS.map((slug) =>
    events.find((entry) => entry.slug === slug)
  ).filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const dayOnePreview = events
    .filter((entry) => entry.day === 1 && entry.hours)
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-14">
      {/* Editorial Hero — Industrial Future + Chrome Robotics */}
      <section className="border-b border-border pb-10 md:pb-14">
        <div className="grid gap-8 md:grid-cols-[1.35fr_0.65fr] md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">
              RVITM · Bengaluru · {FESTIVAL_FACTS.datesDisplay}
            </p>
            <h1 className="mt-3 text-[clamp(2.75rem,8.5vw,6rem)] font-extrabold leading-[0.96] tracking-[-0.045em] text-foreground">
              ROBOFIESTA<span className="text-accent">’26</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Two days of autonomous machines, code battles, and competitive
              arenas. Browse all {events.length} competitions, check IST
              timings, and test demo registration in under a minute.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-accent px-6 text-sm font-bold text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                <span>Register (Demo)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/events"
                className="inline-flex min-h-[44px] items-center justify-center border border-border-strong bg-surface px-6 text-sm font-bold text-foreground transition-colors hover:border-accent"
              >
                Explore {events.length} Events
              </Link>
            </div>
          </div>

          {/* Precision Telemetry Ledger */}
          <dl className="grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-1">
            <div className="bg-surface p-3.5">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Dates (IST)
              </dt>
              <dd className="mt-1 text-sm font-bold text-foreground">
                {FESTIVAL_FACTS.datesDisplay}
              </dd>
            </div>
            <div className="bg-surface p-3.5">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Venue
              </dt>
              <dd className="mt-1 text-sm font-bold text-foreground">
                {FESTIVAL_FACTS.venueShort}
              </dd>
            </div>
            <div className="bg-surface p-3.5">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Lineup
              </dt>
              <dd className="mt-1 text-sm font-bold text-foreground">
                {events.length} Competitions
              </dd>
            </div>
            <div className="bg-surface p-3.5">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Status
              </dt>
              <dd className="mt-1 text-sm font-bold text-accent">
                Demo Open · Official Sold Out
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Categories Strip */}
      <section className="border-b border-border py-8">
        <div className="grid gap-px border border-border bg-border sm:grid-cols-3">
          {categories.map((category) => {
            const count = events.filter((e) => e.category === category).length;
            return (
              <Link
                key={category}
                href={`/events?category=${encodeURIComponent(category)}`}
                className="group flex items-center justify-between bg-surface p-4 transition-colors hover:bg-surface-elevated"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Track
                  </span>
                  <h2 className="mt-0.5 text-lg font-extrabold tracking-tight text-foreground">
                    {category}
                  </h2>
                </div>
                <span className="font-mono text-sm font-bold text-accent">
                  {count} →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Events — Hairline Grid */}
      <section className="border-b border-border py-10">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
            Featured Competitions
          </h2>
          <Link
            href="/events"
            className="font-mono text-xs font-semibold uppercase tracking-wider text-accent hover:underline"
          >
            All {events.length} Events →
          </Link>
        </div>

        <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <li key={item.slug} className="min-w-0">
              <Link
                href={`/events/${item.slug}`}
                className="flex h-full flex-col justify-between gap-3 bg-surface p-4 transition-colors hover:bg-surface-elevated"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {item.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                </div>

                <p className="border-t border-border pt-2.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                  Day {item.day ?? "TBA"} ·{" "}
                  {item.team ? `${item.team[0]}–${item.team[1]} Members` : "Team TBA"} ·{" "}
                  {item.prize ? `₹${item.prize.toLocaleString("en-IN")} Prize` : "Prize TBA"}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Day 1 Agenda Snapshot & Quick Destinations */}
      <section className="grid gap-8 py-10 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-extrabold tracking-tight text-foreground">
              Day 1 · 9 Dec (IST)
            </h2>
            <Link
              href="/schedule"
              className="font-mono text-xs font-semibold uppercase tracking-wider text-accent hover:underline"
            >
              Full Schedule →
            </Link>
          </div>
          <div className="border-t border-border">
            {dayOnePreview.map((item) => (
              <Link
                key={item.slug}
                href={`/events/${item.slug}`}
                className="flex min-h-[52px] items-center justify-between gap-4 border-b border-border py-2.5 transition-colors hover:bg-surface"
              >
                <div className="min-w-0">
                  <strong className="block truncate text-sm font-bold text-foreground">
                    {item.title}
                  </strong>
                  <span className="font-mono text-[11px] text-muted">
                    {item.category}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-xs font-semibold text-foreground">
                  {item.hours ? `${item.hours[0]}–${item.hours[1]}` : "TBA"}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-px border border-border bg-border self-start">
          <Link
            href="/gallery"
            className="bg-surface p-5 transition-colors hover:bg-surface-elevated"
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
              Memory Orbit
            </p>
            <h3 className="mt-1 text-lg font-extrabold text-foreground">
              Previous-Edition Archive
            </h3>
            <p className="mt-1 text-sm text-muted">
              Panoramic rotating photo wall and filterable archive.
            </p>
          </Link>
          <Link
            href="/info"
            className="bg-surface p-5 transition-colors hover:bg-surface-elevated"
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
              Festival Desk
            </p>
            <h3 className="mt-1 text-lg font-extrabold text-foreground">
              Sponsors, FAQ & Contacts
            </h3>
            <p className="mt-1 text-sm text-muted">
              Verified organizer details, rules, and venue directions.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
