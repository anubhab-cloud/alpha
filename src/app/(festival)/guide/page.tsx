import Link from "next/link";
import { Bot, ArrowUpRight } from "lucide-react";
import { FestivalHeading } from "@/components/shared/FestivalHeading";

export const metadata = { title: "RoboGuide" };
const topics = [
  { title: "Find an event", text: "Search by challenge name or browse a category.", link: "/events" },
  { title: "Check the schedule", text: "See when each challenge is scheduled in IST.", link: "/schedule" },
  { title: "Try demo registration", text: "Pick an event and test the registration flow with sample details.", link: "/register" },
  { title: "Get to the campus", text: "Get the venue address and directions to RVITM.", link: "/info#contact" },
  { title: "Ask a festival question", text: "Find participation, team size and accommodation answers.", link: "/info#faq" },
  { title: "See the archive preview", text: "Browse the Memory Orbit and open the gallery illustrations.", link: "/gallery" },
];

export default function GuidePage() {
  return <>
    <FestivalHeading title="RoboGuide"><p><Bot size={20} aria-hidden="true" className="rf-inline-icon" /> Find the festival information you need.</p></FestivalHeading>
    <ul className="rf-event-grid">{topics.map(({ title, text, link }) => <li key={title}>
      <Link className="rf-event" href={link}><span className="rf-split"><strong>{title}</strong><ArrowUpRight size={18} aria-hidden="true" /></span><p>{text}</p></Link>
    </li>)}</ul>
  </>;
}
