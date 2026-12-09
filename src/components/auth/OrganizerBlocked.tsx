import Link from "next/link";
import { FestivalHeading } from "@/components/shared/FestivalHeading";
import { signOut } from "@/lib/auth/actions";

export function OrganizerBlocked({ status }: { status: "denied" | "unavailable" }) {
  return <>
    <FestivalHeading title={status === "denied" ? "Organizer access required" : "Organizer area unavailable"}>
      <p>{status === "denied" ? "Your account does not have permission to view registrations." : "Organizer access needs a configured authentication service and registration database."}</p>
    </FestivalHeading>
    <div className="rf-actions">
      <Link className="rf-button" href="/events">Browse events</Link>
      {status === "denied" && <form action={signOut}><button className="rf-button">Sign out</button></form>}
    </div>
  </>;
}
