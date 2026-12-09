import { FestivalHeading } from "@/components/shared/FestivalHeading";
import { RegistrationForm } from "@/components/registration/RegistrationForm";
import { events, getEvent } from "@/data/events";
import { authClient } from "@/lib/supabase/server";
import { registrationDatabase } from "@/lib/registration/database";

export const metadata = { title: "Demo registration" };

export default async function Register({ searchParams }: { searchParams: Promise<{ event?: string }> }) {
  const preselected = (await searchParams).event;
  const entry = preselected ? getEvent(preselected) : undefined;
  const auth = await authClient();
  const user = auth ? (await auth.auth.getUser()).data.user : null;
  return <>
    <FestivalHeading label="DEMO ONLY" title="Event registration">
      <p>Try the participant flow with test details. Official festival registration is closed.</p>
    </FestivalHeading>
    {preselected && !entry && <p className="rf-notice">That event is unavailable. Choose an event below.</p>}
    <RegistrationForm key={entry?.slug ?? ""} options={events.filter((item) => item.team)} initialEvent={entry?.slug ?? ""}
      participantEmail={user?.email_confirmed_at ? user.email : undefined} persistent={!!registrationDatabase()} />
  </>;
}
