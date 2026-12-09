"use client";

import Link from "next/link";
import { dayLabel, events, timeLabel } from "@/data/events";
import { SaveEvent } from "./SaveEvent";
import { useArena } from "./arena-state";

export function ArenaPlanner() {
  const saved = useArena();
  const planned = events.filter((event) => saved.includes(event.slug))
    .sort((a, b) => (a.day ?? 3) - (b.day ?? 3) || (a.hours?.[0] ?? "99").localeCompare(b.hours?.[0] ?? "99"));
  const overlaps = planned.flatMap((first, index) => planned.slice(index + 1)
    .filter((second) => first.day && first.day === second.day && first.hours && second.hours &&
      first.hours[0] < second.hours[1] && second.hours[0] < first.hours[1])
    .map((second) => ({ first, second })));

  if (!planned.length) return <section className="rf-panel">
    <h2>No events saved</h2><p>Open an event and save it here to plan your day.</p>
    <Link className="rf-button rf-primary" href="/events">Explore events</Link>
  </section>;

  return <>
    {overlaps.length > 0 && <section className="rf-notice" aria-labelledby="arena-overlap">
      <h2 id="arena-overlap">Schedule overlaps</h2>
      <ul>{overlaps.map(({ first, second }) => <li key={first.slug + second.slug}>
        <strong>{first.title}</strong> and <strong>{second.title}</strong> overlap on {first.day ? dayLabel(first.day) : "the same day"}.
      </li>)}</ul>
    </section>}
    <section className="rf-section">
      <h2>Saved events</h2>
      <ul className="rf-arena-list">{planned.map((entry) => <li key={entry.slug}>
        <div><Link href={`/events/${entry.slug}`}><strong>{entry.title}</strong></Link>
          <p className="rf-muted">{entry.day ? dayLabel(entry.day) : "Date TBA"} · {timeLabel(entry.hours)}</p></div>
        <SaveEvent slug={entry.slug} title={entry.title} compact />
      </li>)}</ul>
    </section>
  </>;
}
