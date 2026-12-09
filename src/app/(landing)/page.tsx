import { dayLabel, events, getEvent, timeLabel } from "@/data/events";
import Link from "next/link";
import { ArcadeBrand } from "@/components/shared/ArcadeBrand";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import type { Metadata } from "next";
import { GeoGlobe, type GlobeLocation } from "@/components/ui/geo-globe";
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

const venue: GlobeLocation = {
  id: "rvitm-bengaluru",
  label: "RVITM · Bengaluru",
  lat: 12.873065394498951,
  lon: 77.57619181674718,
};

const LINEUP_START_MINUTES = 9 * 60;
const LINEUP_SPAN_MINUTES = 7 * 60;

function toMinutes(hhmm: string) {
  const [hours, minutes] = hhmm.split(":").map(Number);
  return hours * 60 + minutes;
}

function lineupBarStyle(hours?: [string, string]) {
  if (!hours) return { left: "0%", width: "100%" };
  const start = Math.max(0, toMinutes(hours[0]) - LINEUP_START_MINUTES);
  const end = Math.min(LINEUP_SPAN_MINUTES, toMinutes(hours[1]) - LINEUP_START_MINUTES);
  const left = ((start / LINEUP_SPAN_MINUTES) * 100).toFixed(2);
  const width = ((Math.max(0, end - start) / LINEUP_SPAN_MINUTES) * 100).toFixed(2);
  return { left: `${left}%`, width: `${width}%` };
}

function tagClassName(category: string) {
  if (category === "Technical") return "rf-landing-tag rf-landing-tag-tech";
  if (category === "E-games") return "rf-landing-tag rf-landing-tag-game";
  return "rf-landing-tag rf-landing-tag-aux";
}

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
          <Link href="/gallery">Gallery</Link>
          <ThemeToggle />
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
        <div className="rf-landing-program-band">
          <div className="rf-landing-program">
            <section aria-labelledby="featured-events">
              <div className="rf-landing-section-head">
                <h2 id="featured-events">Featured events</h2>
                <Link className="rf-landing-pill" href="/events">All {events.length} events ↗</Link>
              </div>
              <ul className="rf-landing-featured">
                {featured.map((event) => <li key={event.slug}>
                  <Link className="rf-landing-card" href={`/events/${event.slug}`}>
                    <span className={tagClassName(event.category)}>{event.category}</span>
                    <h3>{event.title}</h3>
                    <p>{event.summary}</p>
                    <span className="rf-landing-go" aria-hidden="true">↗</span>
                  </Link>
                </li>)}
              </ul>
            </section>
            <section aria-labelledby="technical-timeline">
              <div className="rf-landing-section-head">
                <div>
                  <h2 id="technical-timeline">Technical lineup</h2>
                  <p className="rf-landing-sub">Day 1 · {dayLabel(1)} · times in IST</p>
                </div>
                <Link className="rf-landing-pill" href="/schedule">Full schedule ↗</Link>
              </div>
              <ul className="rf-landing-technical">
                {technical.map((event) => <li key={event.slug}>
                  <Link className="rf-landing-row" href={`/events/${event.slug}`}>
                    <span className="rf-landing-lineup-name">{event.title}</span>
                    <span className="rf-landing-track-wrap" aria-hidden="true">
                      <span className="rf-landing-track">
                        <span className="rf-landing-bar" style={lineupBarStyle(event.hours)} />
                      </span>
                    </span>
                    <span className="rf-landing-when">
                      <b>{timeLabel(event.hours).replace(/ IST$/, "")}</b>
                    </span>
                  </Link>
                </li>)}
              </ul>
              <p className="rf-landing-note">Published times are tentative.</p>
            </section>
          </div>
          <GeoGlobe
            className="rf-landing-globe"
            label="Festival venue globe"
            locations={[venue]}
            connections={[]}
            defaultCenter={venue}
            autoRotate
          />
        </div>
      </main>
    </div>
  );
}
