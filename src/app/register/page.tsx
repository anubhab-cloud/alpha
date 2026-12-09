import { ProvisionalPageShell } from "@/components/shared/ProvisionalPageShell";
import { FESTIVAL_FACTS } from "@/data/festival";

export default function RegisterPage() {
  return (
    <ProvisionalPageShell
      stage="Stage 3"
      title="Event Registration (Demo Preview)"
      summary="Event-specific demo registration with team-size validation, error states, and RoboPass confirmation is scheduled for Stage 3."
      details={[
        { label: "Official Status", value: "Reported Sold Out / Closed on robofiesta.in" },
        { label: "Alpha Mode", value: "Independent Hackathon Demo (No real payment)" },
        { label: "Dates", value: `${FESTIVAL_FACTS.datesDisplay} (${FESTIVAL_FACTS.timezone})` },
        { label: "Venue", value: FESTIVAL_FACTS.venueShort },
      ]}
      primaryAction={{ label: "Browse Events", href: "/events" }}
    />
  );
}
