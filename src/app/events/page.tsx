import { ProvisionalPageShell } from "@/components/shared/ProvisionalPageShell";
import { FESTIVAL_FACTS } from "@/data/festival";

export default function EventsPage() {
  return (
    <ProvisionalPageShell
      stage="Stage 2"
      title="Event Directory"
      summary={`RoboFiesta '26 features ${FESTIVAL_FACTS.observedEventCount} observed events across Technical, Auxiliary, and E-games categories. Search, category filters, and verified per-event details will be implemented in Stage 2.`}
      details={[
        { label: "Observed Event Count", value: `${FESTIVAL_FACTS.observedEventCount} events` },
        { label: "Per-Event Rules & Prizes", value: "TBA (Stage 2 verification)" },
        { label: "Dates", value: `${FESTIVAL_FACTS.datesDisplay} (${FESTIVAL_FACTS.timezone})` },
        { label: "Venue", value: FESTIVAL_FACTS.venueShort },
      ]}
      primaryAction={{ label: "Go to Registration Preview", href: "/register" }}
    />
  );
}
