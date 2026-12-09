"use client";

import { useEffect, useState } from "react";
import type { FestivalEvent } from "@/data/events";

export function EventTimingStatus({ day, hours }: { day: FestivalEvent["day"]; hours: FestivalEvent["hours"] }) {
  const [now, setNow] = useState<number>();
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const interval = window.setInterval(tick, 30_000);
    return () => { window.clearTimeout(first); window.clearInterval(interval); };
  }, []);
  if (!day || !hours || now === undefined) return null;
  const start = Date.parse(`2026-12-${day === 1 ? "09" : "10"}T${hours[0]}:00+05:30`);
  const end = Date.parse(`2026-12-${day === 1 ? "09" : "10"}T${hours[1]}:00+05:30`);
  return <p className="rf-kicker">{now < start ? "Upcoming on the published schedule" : now < end ? "Scheduled window in progress" : "Scheduled window ended"}</p>;
}
