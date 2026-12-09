export const FESTIVAL_FACTS = {
  name: "RoboFiesta '26",
  shortName: "RoboFiesta",
  tagline: "Annual Robotics & Technology Festival",
  datesDisplay: "9–10 Dec 2026",
  timezone: "Asia/Kolkata",
  venueShort: "RVITM, Bengaluru",
  venueFull:
    "RV Institute of Technology and Management (RVITM), JP Nagar 8th Phase, Bengaluru",
  observedEventCount: 19,
  officialSourceUrl: "https://www.robofiesta.in/",
  officialStatusNote:
    "Official 2026 registration on robofiesta.in was reported sold out/closed. This Alpha build is an independent hackathon demo.",
  stageLabel: "Stage 1 — Provisional Navigation & Shell Preview",
} as const;

export function formatOrTba(value: string | null | undefined): string {
  if (!value || value.trim().length === 0) {
    return "TBA";
  }
  return value;
}
