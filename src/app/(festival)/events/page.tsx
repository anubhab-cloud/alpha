import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { FestivalHeading } from "@/components/shared/FestivalHeading";
import { categories, dayLabel, events, teamLabel } from "@/data/events";

export const metadata: Metadata = { title: "Event directory" };

export default async function EventsPage({ searchParams }: { searchParams: Promise<{ q?: string | string[]; category?: string | string[] }> }) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const category = categories.find((value) => value === params.category);
  const results = events.filter((event) => (
    (!category || event.category === category) &&
    `${event.title} ${event.summary}`.toLowerCase().includes(q.toLowerCase())
  ));

  return <>
    <FestivalHeading label="9–10 DEC 2026 / RVITM BENGALURU" title="Explore the arenas">
      <p>Robotics, coding, games and team challenges. Compare events and find your way around the festival.</p>
    </FestivalHeading>
    <p className="rf-notice"><strong>Official registration closed.</strong> All 19 events are sold out.</p>
    <form className="rf-filters" action="/events">
      <label>Search events<input type="search" name="q" placeholder="Try Robo Race" defaultValue={q} maxLength={100} /></label>
      <label>Category<select name="category" defaultValue={category ?? ""}>
        <option value="">All categories</option>{categories.map((value) => <option key={value}>{value}</option>)}
      </select></label>
      <button className="rf-button rf-primary" type="submit"><Search size={17} aria-hidden="true" /> Apply filters</button>
    </form>
    <div className="rf-results rf-split">
      <h2>{results.length} {results.length === 1 ? "event" : "events"}</h2>
      {(q || category) && <Link className="rf-button" href="/events">Reset filters</Link>}
    </div>
    {results.length === 0 ? <p className="rf-panel">No events match these filters. Try another search or reset the filters.</p> :
      <ul className="rf-event-grid">
        {results.map((entry) => <li key={entry.slug}>
          <Link className="rf-event" href={`/events/${entry.slug}`}>
            <span className="rf-split"><span className="rf-kicker">{entry.category}</span><ArrowUpRight size={18} aria-hidden="true" /></span>
            <h3>{entry.title}</h3><p>{entry.summary}</p>
            <span className="rf-event-meta">{entry.day ? dayLabel(entry.day) : "Date TBA"} <span aria-hidden="true">/</span> {entry.team ? teamLabel(entry.team) : "Team size TBA"}</span>
          </Link>
        </li>)}
      </ul>}
  </>;
}
