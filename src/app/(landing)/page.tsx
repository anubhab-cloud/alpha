import { galleryFrames } from "@/data/gallery";
import { EventOrbit } from "@/components/arena/EventOrbit";
import { dayLabel, events, getEvent, timeLabel } from "@/data/events";
import Link from "next/link";
import { ArcadeBrand } from "@/components/shared/ArcadeBrand";
import type { Metadata } from "next";
import { ToyboxDriveWorld } from "@/components/ui/toybox-drive-world";
import { FESTIVAL_FACTS } from "@/data/festival";

export const metadata: Metadata = {
  title: { absolute: "RoboFiesta ’26 | RVITM Bengaluru" },
  description: "RoboFiesta ’26, the annual robotics and technology festival at RVITM Bengaluru. Explore the events and see the festival schedule.",
};

const featured = ["robo-race", "build-your-web", "valorant"]
  .map(getEvent).filter((event) => event !== undefined);
const technical = ["robo-race", "code-battle", "robo-sumo"]
  .map(getEvent).filter((event) => event !== undefined);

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
          <Link href="#landing-gallery">Gallery</Link>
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
        <div className="rf-landing-program">
          <section aria-labelledby="featured-events">
            <div className="rf-landing-section-title">
              <h2 id="featured-events">Featured events</h2>
              <Link href="/events">All {events.length} events ↗</Link>
            </div>
            <ul className="rf-landing-featured">
              {featured.map((event) => <li key={event.slug}>
                <Link href={`/events/${event.slug}`}>
                  <span>{event.category}</span>
                  <h3>{event.title}</h3>
                  <p>{event.summary}</p>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>)}
            </ul>
          </section>
          <section aria-labelledby="technical-timeline">
            <div className="rf-landing-section-title">
              <h2 id="technical-timeline">Technical lineup</h2>
              <Link href="/schedule">Full schedule ↗</Link>
            </div>
            <ul className="rf-landing-technical">
              {technical.map((event) => <li key={event.slug}>
                <Link href={`/events/${event.slug}`}>
                  <strong>{event.title}</strong>
                  <span>{event.day ? dayLabel(event.day) : "Date TBA"} · {timeLabel(event.hours)}</span>
                </Link>
              </li>)}
            </ul>
            <p className="rf-landing-note">Published times are tentative.</p>
          </section>
          <div id="landing-gallery">
            <EventOrbit heading="Arena gallery" canPlay entries={galleryFrames.map(({ title, category, description }, index) => ({
              title, category, href: "/gallery",
              artwork: { description, position: `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%` },
            }))} />
            <p className="rf-landing-note">Illustrations from the local gallery preview.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
