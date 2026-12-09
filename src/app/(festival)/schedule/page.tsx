import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FestivalHeading } from "@/components/shared/FestivalHeading";
import { dayLabel, events, scheduleSource, timeLabel } from "@/data/events";

export const metadata: Metadata = { title: "Schedule" };

export default async function SchedulePage({ searchParams }: { searchParams: Promise<{ day?: string }> }) {
  const selection = (await searchParams).day;
  const day = selection === "2" ? 2 : 1;
  const tba = selection === "tba";
  const agenda = events.filter((entry) => tba ? !entry.day : entry.day === day)
    .sort((a, b) => (a.hours?.[0] ?? "99").localeCompare(b.hours?.[0] ?? "99"));
  return <>
    <FestivalHeading label="ASIA/KOLKATA / IST" title="Festival schedule">
      <p>Published times are tentative. Check with organizers before travelling.</p>
    </FestivalHeading>
    <nav className="rf-actions rf-day-nav" aria-label="Schedule date">
      <Link className="rf-button" aria-current={!tba && day === 1 ? "page" : undefined} href="/schedule?day=1">9 Dec</Link>
      <Link className="rf-button" aria-current={!tba && day === 2 ? "page" : undefined} href="/schedule?day=2">10 Dec</Link>
      <Link className="rf-button" aria-current={tba ? "page" : undefined} href="/schedule?day=tba">Date TBA</Link>
    </nav>
    <section className="rf-section">
      <h2>{tba ? "Date to be announced" : dayLabel(day) + " 2026"}</h2>
      {agenda.length === 0 && <p className="rf-panel">No events are listed for this date yet.</p>}
      <ol className="rf-agenda">
        {agenda.map((entry) => <li key={entry.slug}>
          <Link href={`/events/${entry.slug}`}>
            <span className="rf-kicker">{timeLabel(entry.hours)}</span>
            <span className="rf-agenda-item">
              <Image
                src={`/schedule-gifs/${entry.slug}.gif`}
                alt=""
                width={40}
                height={40}
                unoptimized
                className="rf-agenda-gif"
                aria-hidden="true"
              />
              <span><strong>{entry.title}</strong><small>{entry.category}</small></span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </li>)}
      </ol>
    </section>
    <a href={scheduleSource}>Organizer’s published schedule ↗</a>
  </>;
}
