import { getEvent } from "@/data/events";
import { emailPattern } from "@/lib/auth/fields";

export const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export type RegistrationFields = {
  event: string;
  captain: string;
  email: string;
  teamSize: number;
  teamName: string;
};
export type RegistrationInput = RegistrationFields & { requestKey: string; signedIn: boolean };

export function validateRegistration(fields: RegistrationFields, signedIn = false) {
  const event = getEvent(fields.event);
  if (!event || !event.team || event.availability !== "sold-out") return "Choose an event that supports demo registration.";
  if (!Number.isInteger(fields.teamSize) || fields.teamSize < event.team[0] || fields.teamSize > event.team[1]) {
    return `Choose a team size between ${event.team[0]} and ${event.team[1]}.`;
  }
  if (!fields.captain.trim() || fields.captain.length > 80) return "Enter a captain name of up to 80 characters.";
  if (!signedIn && (!emailPattern.test(fields.email.trim()) || fields.email.length > 254)) return "Enter a valid guest email address.";
  if (fields.teamSize > 1 && (!fields.teamName.trim() || fields.teamName.length > 80)) return "Enter a team name of up to 80 characters.";
  return null;
}

export function parseRegistration(value: unknown): RegistrationInput | null {
  if (!value || typeof value !== "object") return null;
  const { event, captain, email, teamSize, teamName, requestKey, signedIn } = value as Partial<RegistrationInput>;
  if (typeof event !== "string" || typeof captain !== "string" || typeof email !== "string" ||
      typeof teamSize !== "number" || typeof teamName !== "string" || typeof signedIn !== "boolean" ||
      typeof requestKey !== "string" || !uuidPattern.test(requestKey)) return null;
  return { event, captain: captain.trim(), email: email.trim().toLowerCase(), teamSize, teamName: teamSize > 1 ? teamName.trim() : "", requestKey, signedIn };
}
