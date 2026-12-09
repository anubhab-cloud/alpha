import { ArenaPlanner } from "@/components/arena/ArenaPlanner";
import { FestivalHeading } from "@/components/shared/FestivalHeading";
export const metadata = { title: "My Arena" };

export default function ArenaPage() {
  return <>
    <FestivalHeading title="My Arena"><p>Save events in this browser and spot overlaps in the published schedule.</p></FestivalHeading>
    <ArenaPlanner />
  </>;
}
