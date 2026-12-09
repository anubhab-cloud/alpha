"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Entry = { title: string; href: string; category: string; total?: number; selected?: boolean; artwork?: { position: string; description: string } };

function slide(rail: HTMLUListElement | null, direction: number) {
  const panel = rail?.firstElementChild;
  if (!rail || !panel) return;
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  if (direction > 0 && rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2) {
    rail.scrollTo({ left: 0, behavior });
  } else {
    rail.scrollBy({ left: direction * panel.getBoundingClientRect().width, behavior });
  }
}

export function EventOrbit({ entries, heading = "Events", canPlay = false }: {
  entries: Entry[];
  heading?: string;
  canPlay?: boolean;
}) {
  const viewport = useRef<HTMLUListElement>(null);
  const titleId = useId();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      const rail = viewport.current;
      if (!rail || document.hidden || rail.matches(":hover, :focus-within")) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const bounds = rail.getBoundingClientRect();
      if (bounds.bottom > 0 && bounds.top < window.innerHeight) slide(rail, 1);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [playing]);

  return <section className="rf-orbit rf-dashboard-orbit rf-section" aria-labelledby={titleId}>
    <h2 id={titleId}>{heading}</h2>
    <ul ref={viewport} className="rf-orbit-window rf-dashboard-rail" aria-label="Event carousel" tabIndex={0}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        slide(viewport.current, event.key === "ArrowRight" ? 1 : -1);
      }}>
      {entries.map((entry) => <li key={entry.href + entry.title}>
        <Link href={entry.href} className={entry.artwork ? "rf-orbit-art-link" : undefined} aria-current={entry.selected ? "page" : undefined}>
          {entry.artwork && <span className="rf-orbit-art" role="img" aria-label={entry.artwork.description}
            style={{ backgroundPosition: entry.artwork.position }} />}
          <span className="rf-kicker">{entry.category}</span>
          <strong>{entry.title}</strong>
          {entry.total !== undefined && <span>{entry.total} demo registrations</span>}
        </Link>
      </li>)}
    </ul>
    <div className="rf-actions rf-orbit-controls">
      <button type="button" className="rf-button" onClick={() => slide(viewport.current, -1)} aria-label="Scroll to previous events"><ArrowLeft size={18} aria-hidden="true" /></button>
      {canPlay && <button type="button" className="rf-button rf-orbit-play" onClick={() => setPlaying(!playing)}>{playing ? "Pause rotation" : "Play rotation"}</button>}
      <button type="button" className="rf-button" onClick={() => slide(viewport.current, 1)} aria-label="Scroll to next events"><ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  </section>;
}
