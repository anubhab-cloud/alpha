export const categories = ["Technical", "Auxiliary", "E-games"] as const;
export type Category = typeof categories[number];
export type Day = 1 | 2;

export interface FestivalEvent {
  slug: string;
  title: string;
  category: Category;
  summary: string;
  day?: Day;
  hours?: [string, string];
  team?: [number, number];
  fee?: number;
  prize?: number;
  coordinator?: { name: string; phone: string };
  rulebook?: string;
  detailsSource?: string;
  venue?: string;
  teamNote?: string;
  availability: "sold-out";
  source: string;
}

export const eventDirectorySource = "https://www.robofiesta.in/events";
export const scheduleSource = "https://www.robofiesta.in/#schedule";
const event = (entry: Omit<FestivalEvent, "availability" | "source">): FestivalEvent => ({
  ...entry, availability: "sold-out", source: `${eventDirectorySource}/${entry.slug}`,
});

/** Organizer catalog and agenda, checked on 9 December 2026.
 * Event-specific published rules take precedence for the demo team bounds.
 */
export const events = [
  event({ slug: "robo-race", title: "Robo Race", category: "Technical",
    summary: "Race a self-built robot through a timed obstacle course.",
    day: 1, hours: ["09:00", "13:00"], team: [1, 4], fee: 400, prize: 8000,
    coordinator: { name: "Vansh", phone: "7082169415" }, rulebook: "https://www.robofiesta.in/rulebooks/robo-race.pdf",
    detailsSource: "https://unstop.com/o/VCf7NOP" }),
  event({ slug: "robo-sumo", title: "Robo Sumo", category: "Technical",
    summary: "Use a remote-controlled robot to push your opponent out of the ring.",
    day: 1, hours: ["14:00", "16:00"], team: [1, 4], fee: 400, prize: 6000,
    coordinator: { name: "Vansh", phone: "7082169415" }, rulebook: "https://www.robofiesta.in/rulebooks/robo-sumo.pdf" }),
  event({ slug: "build-your-web", title: "Build Your Web", category: "Technical",
    summary: "Build a working website around a theme announced at the event.",
    day: 1, hours: ["11:00", "17:00"], team: [1, 4], fee: 300, prize: 5000,
    coordinator: { name: "Aarya", phone: "9620222861" },
    detailsSource: "https://gdg.community.dev/events/details/google-gdg-on-campus-rv-institute-of-technology-and-management-bengaluru-india-presents-build-your-web/" }),
  event({ slug: "code-battle", title: "Code Battle", category: "Technical",
    summary: "Solve programming problems of increasing difficulty against the clock.",
    day: 1, hours: ["11:00", "13:00"], team: [1, 2], fee: 100, prize: 3500,
    coordinator: { name: "Celina", phone: "8088297462" },
    detailsSource: "https://api.unstop.com/competitions/code-battle-robofiesta-rv-institute-of-technology-and-management-karnataka-1775199" }),
  event({ slug: "bug-squash", title: "Bug Squash", category: "Technical",
    summary: "Find and fix syntax errors, logic mistakes and more complex bugs over three rounds.",
    day: 1, hours: ["14:00", "16:00"], team: [2, 2], fee: 100, prize: 3500,
    coordinator: { name: "Celina", phone: "8088297462" },
    detailsSource: "https://gdg.community.dev/events/details/google-gdg-on-campus-rv-institute-of-technology-and-management-bengaluru-india-presents-bug-squash/",
    teamNote: "The GDG rules specify exactly two team members. The festival catalog lists one or two." }),
  event({ slug: "ctf", title: "CTF", category: "Technical",
    summary: "Follow a story and solve cybersecurity puzzles to uncover hidden flags.",
    day: 2, hours: ["11:00", "13:00"], team: [1, 2], fee: 100, prize: 3000,
    coordinator: { name: "Vansh", phone: "7082169415" } }),
  event({ slug: "tech-auction", title: "Tech Auction", category: "Technical",
    summary: "Qualify through a quiz, bid on technologies and prototype with the tools you win.",
    day: 2, hours: ["09:00", "15:00"], team: [2, 4], fee: 200, prize: 4000,
    coordinator: { name: "Vansh", phone: "7082169415" },
    detailsSource: "https://api.unstop.com/competitions/tech-auction-robofiesta-rv-institute-of-technology-and-management-karnataka-1776106",
    teamNote: "The event rules specify two to four members. The festival catalog lists one to four." }),
  event({ slug: "moneyball", title: "Football Auction (Moneyball)", category: "Auxiliary",
    summary: "Build a squad and watch your decisions play out in simulated football matches.",
    day: 1, hours: ["11:00", "16:00"], team: [1, 4], fee: 200, prize: 6000,
    coordinator: { name: "Saumil", phone: "8957593163" } }),
  event({ slug: "treasure-hunt", title: "Treasure Hunt", category: "Auxiliary",
    summary: "Solve riddles in sequence to follow a trail to the festival treasure.",
    day: 1, hours: ["12:00", "17:00"], team: [1, 3], fee: 100, prize: 2500,
    coordinator: { name: "Jai Swaroop", phone: "9025271959" } }),
  event({ slug: "ipl-auction", title: "IPL Auction", category: "Auxiliary",
    summary: "Pass a cricket quiz, then bid to build a balanced team within your budget.",
    day: 2, hours: ["09:00", "15:00"], team: [5, 5], fee: 300, prize: 5000,
    coordinator: { name: "Rohan KB", phone: "7619115586" },
    detailsSource: "https://api.unstop.com/competitions/ipl-auction-robofiesta-rv-institute-of-technology-and-management-karnataka-1776855",
    teamNote: "The event rules specify five players. The festival catalog lists one to five." }),
  event({ slug: "save-the-egg", title: "Save the Egg", category: "Auxiliary",
    summary: "Build a protective structure and put it through a drop test.",
    day: 2, hours: ["09:00", "12:00"], team: [1, 2], fee: 100, prize: 2000,
    coordinator: { name: "Jai Swaroop", phone: "9025271959" } }),
  event({ slug: "waste-drift", title: "Waste Drift", category: "Auxiliary",
    summary: "Turn provided waste materials into a balloon-powered car for knockout races.",
    day: 2, hours: ["13:00", "15:00"], team: [1, 2], fee: 100, prize: 2000,
    coordinator: { name: "Jai Swaroop", phone: "9025271959" } }),
  event({ slug: "bgmi", title: "BGMI", category: "E-games",
    summary: "Earn points for eliminations and match placement from the group stage through the final.",
    day: 1, hours: ["09:00", "16:00"], team: [1, 4], fee: 200, prize: 4000,
    coordinator: { name: "Jayesh", phone: "8197725051" } }),
  event({ slug: "valorant", title: "Valorant", category: "E-games",
    summary: "Compete in Riot’s team-based tactical shooter. Match format is TBA.",
    day: 1, hours: ["09:00", "17:00"], team: [1, 5], fee: 250, prize: 5000,
    coordinator: { name: "Chirag", phone: "8810333909" } }),
  event({ slug: "clash-royale", title: "Clash Royale", category: "E-games",
    summary: "Build a deck and advance through friendly knockout battles at equal card levels.",
    day: 1, hours: ["11:00", "13:00"], team: [1, 1], fee: 50, prize: 2000,
    coordinator: { name: "Saumil Dixit", phone: "8957593163" } }),
  event({ slug: "free-fire", title: "Free Fire", category: "E-games",
    summary: "Compete in squad matches scored by eliminations and placement.",
    day: 2, hours: ["09:00", "16:00"], team: [1, 4], fee: 200, prize: 4000,
    coordinator: { name: "Saumil", phone: "8957593163" } }),
  event({ slug: "minecraft", title: "Minecraft", category: "E-games",
    summary: "Play best-of-three duels in a Minecraft Java Edition knockout bracket.",
    day: 2, hours: ["09:00", "12:00"], team: [1, 1], fee: 50, prize: 2000,
    coordinator: { name: "Saumil", phone: "8957593163" } }),
  event({ slug: "fifa", title: "FIFA", category: "E-games",
    summary: "Play one-on-one football on console and qualify for the knockout rounds.",
    day: 2, hours: ["11:00", "14:00"], team: [1, 1], fee: 50, prize: 2000,
    coordinator: { name: "Saumil", phone: "8957593163" } }),
  event({ slug: "chess", title: "Chess", category: "E-games",
    summary: "Play rapid chess on Lichess in the campus computer lab, with ten minutes per player.",
    day: 2, hours: ["12:00", "14:00"], team: [1, 1], fee: 50, prize: 2000,
    coordinator: { name: "Saumil", phone: "8957593163" } }),
];

export function getEvent(slug: string) {
  return events.find((entry) => entry.slug === slug);
}

export const dayLabel = (day: Day) => day === 1 ? "9 December" : "10 December";

export function timeLabel(hours: FestivalEvent["hours"]) {
  if (!hours) return "Time TBA";
  return hours.map((hour) => new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true,
  }).format(new Date(`2026-12-09T${hour}:00+05:30`)).toUpperCase()).join(" – ") + " IST";
}

export function teamLabel(team: FestivalEvent["team"]) {
  if (!team) return "TBA";
  return team[0] === team[1] ? `${team[0]} ${team[0] === 1 ? "member" : "members"}` : `${team[0]}–${team[1]} members`;
}

export function rupees(value?: number) {
  return value === undefined ? "TBA" : `₹${value.toLocaleString("en-IN")}`;
}
