import { events } from "@/data/events";
import { FESTIVAL_FACTS } from "@/data/festival";
import type { BotMood } from "./botConfig";

export interface LokiReply {
  reply: string;
  mood: BotMood;
}

export function answerRoboFiestaQuery(query: string): LokiReply {
  const q = query.trim().toLowerCase();

  // Match specific event by title or slug
  const matchedEvent = events.find(
    (e) =>
      q.includes(e.title.toLowerCase()) ||
      q.includes(e.slug.replace(/-/g, " "))
  );
  if (matchedEvent) {
    const teamText = matchedEvent.team
      ? `${matchedEvent.team[0]}–${matchedEvent.team[1]} members`
      : "Team size TBA";
    const prizeText = matchedEvent.prize
      ? `₹${matchedEvent.prize.toLocaleString("en-IN")} prize`
      : "Prize TBA";
    const timingText =
      matchedEvent.day && matchedEvent.hours
        ? `Day ${matchedEvent.day}, ${matchedEvent.hours[0]}–${matchedEvent.hours[1]} IST`
        : "Timing TBA";
    const feeText = matchedEvent.fee ? `₹${matchedEvent.fee} fee` : "Fee TBA";
    return {
      reply: `${matchedEvent.title} (${matchedEvent.category}): ${matchedEvent.summary} ${timingText} · ${teamText} · ${feeText} · ${prizeText}. Open /events/${matchedEvent.slug} for full details.`,
      mood: "happy",
    };
  }

  if (q.includes("register") || q.includes("signup") || q.includes("pass")) {
    return {
      reply: `Official 2026 registration on robofiesta.in is sold out/closed. In this Alpha demo, head to /register to test event-specific registration and receive a demo RoboPass.`,
      mood: "happy",
    };
  }

  if (q.includes("date") || q.includes("when") || q.includes("venue") || q.includes("where")) {
    return {
      reply: `${FESTIVAL_FACTS.name} runs ${FESTIVAL_FACTS.datesDisplay} (${FESTIVAL_FACTS.timezone}) at ${FESTIVAL_FACTS.venueFull}.`,
      mood: "happy",
    };
  }

  if (q.includes("schedule") || q.includes("day 1") || q.includes("day 2") || q.includes("time")) {
    const day1Count = events.filter((e) => e.day === 1).length;
    const day2Count = events.filter((e) => e.day === 2).length;
    return {
      reply: `Day 1 (9 Dec) has ${day1Count} scheduled events and Day 2 (10 Dec) has ${day2Count} scheduled events in Asia/Kolkata (IST). Check /schedule for the full chronological agenda.`,
      mood: "wow",
    };
  }

  if (q.includes("technical") || q.includes("robotics") || q.includes("coding")) {
    const tech = events
      .filter((e) => e.category === "Technical")
      .map((e) => e.title)
      .join(", ");
    return {
      reply: `Technical events: ${tech}. Open /events to filter and compare rules, fees, and prizes.`,
      mood: "happy",
    };
  }

  if (q.includes("game") || q.includes("esport") || q.includes("valorant") || q.includes("bgmi")) {
    const egames = events
      .filter((e) => e.category === "E-games")
      .map((e) => e.title)
      .join(", ");
    return {
      reply: `E-games lineup: ${egames}. See /events for team sizes and timings.`,
      mood: "wow",
    };
  }

  return {
    reply: `I'm Loki, your RoboFiesta '26 guide. Ask me about any of the ${events.length} events (e.g. "Robo Race", "Build Your Web", "CTF"), Day 1/2 schedule, venue, or demo registration!`,
    mood: "idle",
  };
}
