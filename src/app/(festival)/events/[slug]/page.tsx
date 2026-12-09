import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SaveEvent } from "@/components/arena/SaveEvent";
import { FestivalHeading } from "@/components/shared/FestivalHeading";
import { dayLabel, events, getEvent, rupees, teamLabel, timeLabel } from "@/data/events";

import { EventTimingStatus } from "@/components/shared/EventTimingStatus";

export const dynamicParams = false;
export function generateStaticParams() { return events.map(({ slug }) => ({ slug })); }

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getEvent((await params).slug)?.title ?? "Event unavailable" };
}

export default async function EventPage({ params }: Props) {
  const entry = getEvent((await params).slug);
  if (!entry) notFound();
  return <>
    <Link className="rf-button" href="/events">← All events</Link>
    <FestivalHeading label={entry.category} title={entry.title}><p>{entry.summary}</p></FestivalHeading>
    <p className="rf-notice"><strong>Sold out.</strong> Official registration has closed.</p>
    <EventTimingStatus day={entry.day} hours={entry.hours} /><dl className="rf-spec">
      <div><dt>When</dt><dd>{entry.day ? dayLabel(entry.day) + " 2026" : "Date TBA"}<br />{timeLabel(entry.hours)}</dd></div>
      <div><dt>Event venue</dt><dd>{entry.venue ?? "Campus location TBA"}</dd></div>
      <div><dt>Team size</dt><dd>{teamLabel(entry.team)}</dd></div>
      <div><dt>Official entry fee</dt><dd>{rupees(entry.fee)}</dd></div>
      <div><dt>Prize pool</dt><dd>{rupees(entry.prize)}</dd></div>
      <div><dt>Coordinator</dt><dd>{entry.coordinator ? <a href={`tel:+91${entry.coordinator.phone}`}>{entry.coordinator.name} · {entry.coordinator.phone}</a> : "TBA"}</dd></div>
    </dl>
    <section className="rf-section">
      <h2>Rules and sources</h2>{entry.teamNote && <p className="rf-muted">{entry.teamNote}</p>}
      {entry.rulebook && <p><a href={entry.rulebook}>Official rulebook (PDF)</a></p>}
      <p><a href={entry.source}>Organizer event listing ↗</a></p>
      {entry.detailsSource && <p><a href={entry.detailsSource}>Organizer’s additional event listing ↗</a></p>}
      {!entry.rulebook && !entry.detailsSource && <p className="rf-muted">Detailed rules TBA.</p>}
      {entry.hours && <p className="rf-muted">Published event times are tentative.</p>}
    </section>
    <div className="rf-actions"><Link className="rf-button rf-primary" href={`/register?event=${entry.slug}`}>Try demo registration</Link>
      <Link className="rf-button" href={entry.day ? `/schedule?day=${entry.day}` : "/schedule"}>View schedule</Link><SaveEvent slug={entry.slug} /></div>
  </>;
}
