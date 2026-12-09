export type NavDirection = "precision-rail" | "command-dock";

export interface NavItem {
  label: string;
  href: string;
  shortLabel: string;
  description: string;
  provisional?: boolean;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  {
    label: "Events",
    shortLabel: "Events",
    href: "/events",
    description: "Competition directory (Stage 2)",
    provisional: true,
  },
  {
    label: "Schedule",
    shortLabel: "Schedule",
    href: "/schedule",
    description: "Day-wise agenda in IST (Stage 2)",
    provisional: true,
  },
  {
    label: "Gallery",
    shortLabel: "Gallery",
    href: "/gallery",
    description: "Memory Orbit archive (Stage 6)",
    provisional: true,
  },
  {
    label: "Info",
    shortLabel: "Info",
    href: "/info",
    description: "Sponsors, FAQ & organizer contact",
    provisional: true,
  },
];

export const PRIMARY_CTA = {
  label: "Register",
  href: "/register",
  description: "Event registration flow (Stage 3)",
} as const;
