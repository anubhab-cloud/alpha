import Link from "next/link";
import { notFound } from "next/navigation";
import { FestivalHeading } from "@/components/shared/FestivalHeading";
import { OrganizerBlocked } from "@/components/auth/OrganizerBlocked";
import { organizerAccess } from "@/lib/auth/organizer";
import { uuidPattern } from "@/lib/registration/input";
import type { RegistrationRow } from "@/lib/registration/database";
import { getEvent } from "@/data/events";

export const metadata = { title: "Registration details", robots: { index: false, follow: false } };

export default async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const access = await organizerAccess();
  if (access.status !== "granted") return <OrganizerBlocked status={access.status} />;
  const { id } = await params;
  if (!uuidPattern.test(id)) notFound();
  const { data, error } = await access.client.from("registrations")
    .select("reference,event_slug,captain,email,team_size,team_name,user_id,created_at").eq("id", id).maybeSingle();
  if (error) return <OrganizerBlocked status="unavailable" />;
  if (!data) notFound();
  const row = data as RegistrationRow;
  const detail = [
    ["Captain", row.captain],
    ["Contact email", row.email],
    ["Team size", row.team_size],
    ["Team name", row.team_name || "Solo entry"],
    ["Registration path", row.user_id ? "Participant account" : "Guest"],
    ["Saved", new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }).format(new Date(row.created_at)) + " IST"],
  ];
  return <>
    <Link className="rf-button" href="/admin">← Organizer area</Link>
    <FestivalHeading label={row.reference} title={getEvent(row.event_slug)?.title ?? row.event_slug}><p>Demo registration details</p></FestivalHeading>
    <dl className="rf-spec">{detail.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </>;
}
