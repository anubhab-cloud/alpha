import { ProvisionalPageShell } from "@/components/shared/ProvisionalPageShell";
import { FESTIVAL_FACTS } from "@/data/festival";

export default function InfoPage() {
  return (
    <ProvisionalPageShell
      stage="Stage 5"
      title="Festival Information, FAQ & Contact"
      summary="Standalone sponsors, FAQ, and organizer contact sections (kept outside the deferred footer) will be completed in Stage 5."
      details={[
        { label: "Host Institution", value: FESTIVAL_FACTS.venueFull },
        { label: "Sponsors", value: "TBA" },
        { label: "Coordinator Contacts", value: "TBA" },
        { label: "Official Reference", value: FESTIVAL_FACTS.officialSourceUrl },
      ]}
      primaryAction={{ label: "Register (Demo)", href: "/register" }}
    />
  );
}
