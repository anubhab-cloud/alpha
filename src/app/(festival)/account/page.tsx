import Link from "next/link";
import { redirect } from "next/navigation";
import { FestivalHeading } from "@/components/shared/FestivalHeading";
import { authClient } from "@/lib/supabase/server";
import { signOut } from "@/lib/auth/actions";
import { getEvent } from "@/data/events";

export const metadata = { title: "My account", robots: { index: false, follow: false } };

export default async function Account() {
  const client = await authClient();
  if (!client) redirect("/login?next=%2Faccount");
  const { data: { user } } = await client.auth.getUser();
  if (!user) redirect("/login?next=%2Faccount");
  const { data: rows, error } = await client.from("registrations")
    .select("id, event_slug, reference, team_size").eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return <>
    <FestivalHeading title="My account"><p>Your demo registrations and RoboPass references.</p></FestivalHeading>
    {error ? <p className="rf-notice">Registration history is currently unavailable.</p>
      : !rows?.length ? <p className="rf-panel">You have no saved demo registrations. Start with the event directory.</p>
      : <ul className="rf-agenda">{rows.map((row) => <li key={row.id}>
        <Link href={`/events/${row.event_slug}`}><span className="rf-kicker">{row.reference}</span>
          <span><strong>{getEvent(row.event_slug)?.title ?? row.event_slug}</strong><small>{row.team_size} members</small></span><span aria-hidden="true">↗</span></Link>
      </li>)}</ul>}
    <div className="rf-section rf-actions"><Link className="rf-button rf-primary" href="/events">Explore events</Link>
      <form action={signOut}><button className="rf-button" type="submit">Sign out</button></form></div>
  </>;
}
