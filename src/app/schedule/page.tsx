import { ProvisionalPageShell } from "@/components/shared/ProvisionalPageShell";
import { FESTIVAL_FACTS } from "@/data/festival";

export default function SchedulePage() {
  return (
    <ProvisionalPageShell
      stage="Stage 2"
      title="Day-Wise Schedule"
      summary="Chronological Day 1 and Day 2 event agenda in Asia/Kolkata (IST) with verified venues and TBA markers for unconfirmed timings will be implemented in Stage 2."
      details={[
        { label: "Day 1", value: "9 Dec 2026 · Timings TBA" },
        { label: "Day 2", value: "10 Dec 2026 · Timings TBA" },
        { label: "Timezone", value: FESTIVAL_FACTS.timezone },
        { label: "Venue", value: FESTIVAL_FACTS.venueShort },
      ]}
      primaryAction={{ label: "Browse Events", href: "/events" }}
    />
  );
}
