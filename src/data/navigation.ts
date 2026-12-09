export interface NavItem {
  label: string;
  href: string;
  shortLabel: string;
  description: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  {
    label: "Events",
    shortLabel: "Events",
    href: "/events",
    description: "19 competitions across Technical, Auxiliary, and E-games",
  },
  {
    label: "Schedule",
    shortLabel: "Schedule",
    href: "/schedule",
    description: "Day 1 & Day 2 agenda in IST",
  },
  {
    label: "Gallery",
    shortLabel: "Gallery",
    href: "/gallery",
    description: "Memory Orbit previous-edition archive",
  },
  {
    label: "My Arena",
    shortLabel: "Arena",
    href: "/arena",
    description: "Saved events and day planner",
  },
  {
    label: "Info",
    shortLabel: "Info",
    href: "/info",
    description: "Sponsors, FAQ & organizer contact",
  },
];

export const PRIMARY_CTA = {
  label: "Register",
  href: "/register",
  description: "Demo event registration",
} as const;
