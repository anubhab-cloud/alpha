import type { Category } from "@/data/events";

export type GalleryFrame = {
  title: string;
  year: 2024 | 2025;
  category: Category;
  description: string;
};

export const galleryFrames: GalleryFrame[] = [
  { title: "Race track", year: 2025, category: "Technical", description: "A wheeled competition robot on a charcoal test track." },
  { title: "Circuit bench", year: 2025, category: "Technical", description: "Hands checking a circuit under a task lamp." },
  { title: "Sumo ring", year: 2024, category: "Technical", description: "Two remote-controlled robots facing each other in a ring." },
  { title: "Coding lab", year: 2024, category: "Technical", description: "A room of workstations during a coding challenge." },
  { title: "Scrap build", year: 2025, category: "Auxiliary", description: "A recycled cardboard vehicle powered by a balloon." },
  { title: "Clue table", year: 2024, category: "Auxiliary", description: "Clue envelopes and puzzle pieces on a workbench." },
  { title: "Chess board", year: 2025, category: "E-games", description: "A chess position on a wood board." },
  { title: "Console station", year: 2025, category: "E-games", description: "A game controller in front of a screen." },
  { title: "Gaming desk", year: 2024, category: "E-games", description: "Hands at a gaming keyboard under warm light." },
];
