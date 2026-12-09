import Link from "next/link";
import { ArcadeBrand } from "@/components/shared/ArcadeBrand";
import type { Metadata } from "next";
import { ToyboxDriveWorld } from "@/components/ui/toybox-drive-world";
import { FESTIVAL_FACTS } from "@/data/festival";

export const metadata: Metadata = {
  title: { absolute: "RoboFiesta ’26 | RVITM Bengaluru" },
  description: "RoboFiesta ’26, the annual robotics and technology festival at RVITM Bengaluru. Explore the events and see the festival schedule.",
};

export default function LandingPage() {
  return (
    <div className="rf-landing">
      <a className="rf-landing-skip" href="#landing-events">Skip to festival links</a>
      <header className="rf-landing-header">
        <ArcadeBrand />
        <nav aria-label="Festival navigation">
          <Link href="/events">Events</Link>
          <Link href="/schedule">Schedule</Link>
          <Link className="rf-landing-info" href="/info">Festival info</Link>
        </nav>
      </header>
      <main className="rf-landing-main">
        <p className="rf-landing-date">{FESTIVAL_FACTS.datesDisplay} <span aria-hidden="true">·</span> {FESTIVAL_FACTS.venueShort}</p>
        <ToyboxDriveWorld
          className="rf-landing-world"
          height="var(--rf-world-height)"
          name="ROBO FIESTA ’26"
          line=""
          showCta={false}
        />
        <div id="landing-events" className="rf-landing-actions" tabIndex={-1}>
          <Link className="rf-landing-primary" href="/events">Explore Events <span aria-hidden="true">↗</span></Link>
          <Link href="/schedule">View Schedule</Link>
          <p>Official registration closed <span aria-hidden="true">·</span> Accommodation full</p>
        </div>
      </main>
    </div>
  );
}
