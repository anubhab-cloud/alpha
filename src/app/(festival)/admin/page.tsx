import { EventOrbit } from "@/components/arena/EventOrbit";
import Link from "next/link";
import { FestivalHeading } from "@/components/shared/FestivalHeading";
import { OrganizerBlocked } from "@/components/auth/OrganizerBlocked";
import { organizerAccess } from "@/lib/auth/organizer";
import { signOut } from "@/lib/auth/actions";
import { events, getEvent } from "@/data/events";

export const metadata = { title: "Organizer area", robots: { index: false, follow: false } };

type Query = { event?: string; page?: string };
const pageSize = 25;

export default async function OrganizerPage({ searchParams }: { searchParams: Promise<Query> }) {
  const access = await organizerAccess();
  if (access.status !== "granted") return <>
    <OrganizerBlocked status={access.status} />
    {access.status === "unavailable" && <EventOrbit entries={events.map(({ title, slug, category }) => ({ title, category, href: `/events/${slug}` }))} />}
  </>;
  const query = await searchParams;
  const selected = query.event ? getEvent(query.event) : undefined;
  const page = /^\d{1,5}$/.test(query.page ?? "") ? Math.max(1, Number(query.page)) : 1;
  let listing = access.client.from("registrations").select("id, reference, event_slug, team_size", { count: "exact" });
  if (selected) listing = listing.eq("event_slug", selected.slug);
  const [{ data: totals, error: totalError }, { data: rows, count, error: listError }] = await Promise.all([
    access.client.rpc("organizer_event_totals"),
    listing.order("created_at", { ascending: false }).order("id", { ascending: false }).range((page - 1) * pageSize, page * pageSize - 1),
  ]);
  if (totalError || listError) return <OrganizerBlocked status="unavailable" />;
  const byEvent = new Map((totals as { event_slug: string; total: number }[]).map((row) => [row.event_slug, row.total]));
  const pageHref = (n: number) => `/admin?${new URLSearchParams({ page: String(n), ...(selected ? { event: selected.slug } : {}) })}`;
  return <>
    <FestivalHeading label="DEMO REGISTRATIONS" title="Organizer area"><p>View saved demo registrations and event-wise totals.</p></FestivalHeading>
    <EventOrbit entries={events.map(({ title, slug, category }) => ({
      title, category, href: `/admin?event=${slug}`, total: byEvent.get(slug) ?? 0, selected: selected?.slug === slug,
    }))} />
    <form className="rf-filters" action="/admin">
      <label>Event<select name="event" defaultValue={selected?.slug ?? ""}><option value="">All events</option>
        {events.map((event) => <option value={event.slug} key={event.slug}>{event.title} ({byEvent.get(event.slug) ?? 0})</option>)}
      </select></label>
      <button className="rf-button rf-primary">Filter</button>
    </form>
    <div className="rf-section">
      <h2>{count ?? 0} demo registrations {selected && `· ${selected.title}`}</h2>
      {!rows?.length && <p className="rf-panel">There are no registrations on this page.</p>}
      <ul className="rf-agenda">{rows?.map((row) => <li key={row.id}>
        <Link href={`/admin/registrations/${row.id}`}><span className="rf-kicker">{row.reference}</span>
          <span><strong>{getEvent(row.event_slug)?.title ?? row.event_slug}</strong><small>{row.team_size} members</small></span><span aria-hidden="true">↗</span></Link>
      </li>)}</ul>
    </div>
    <div className="rf-actions">
      {page > 1 && <Link className="rf-button" href={pageHref(page - 1)}>Previous page</Link>}
      {(count ?? 0) > page * pageSize && <Link className="rf-button" href={pageHref(page + 1)}>Next page</Link>}
      <form action={signOut}><button className="rf-button">Sign out</button></form>
    </div>
  </>;
}
