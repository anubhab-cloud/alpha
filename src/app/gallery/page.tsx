import { ProvisionalPageShell } from "@/components/shared/ProvisionalPageShell";

export default function GalleryPage() {
  return (
    <ProvisionalPageShell
      stage="Stage 6"
      title="Memory Orbit Gallery"
      summary="The owner-approved curved panoramic photo ribbon and previous-edition archive are reserved for Stage 6, using owner-supplied photographs or clearly labelled placeholders."
      details={[
        { label: "Composition Status", value: "Approved (Memory Orbit)" },
        { label: "Archive Photos", value: "TBA (Pending owner assets)" },
      ]}
      primaryAction={{ label: "Explore Events", href: "/events" }}
    />
  );
}
