import { NextRequest, NextResponse } from "next/server";
import { authClient } from "@/lib/supabase/server";
import { siteOrigin } from "@/lib/auth/redirect";
import { emailPattern } from "@/lib/auth/fields";
import { registrationDatabase } from "@/lib/registration/database";
import { parseRegistration, validateRegistration } from "@/lib/registration/input";

function reply(body: object, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const host = request.headers.get("host");
  const origin = siteOrigin() ?? (host ? request.nextUrl.protocol + "//" + host : request.nextUrl.origin);
  if (request.headers.get("origin") !== origin) {
    return reply({ error: "Open the registration page directly to continue." }, 403);
  }

  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return reply({ error: "This registration request was invalid." }, 415);
  }

  const body = await request.text();
  if (body.length > 4096) return reply({ error: "This registration request is too large." }, 413);
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return reply({ error: "This registration request was invalid." }, 400);
  }

  const input = parseRegistration(payload);
  if (!input) return reply({ error: "Check the form and review it again." }, 400);
  const invalid = validateRegistration(input, input.signedIn);
  if (invalid) return reply({ error: invalid }, 422);

  let userId: string | null = null;
  let email = input.email;
  if (input.signedIn) {
    const client = await authClient();
    const user = client ? (await client.auth.getUser()).data.user : null;
    if (!user?.email || !user.email_confirmed_at || !emailPattern.test(user.email)) {
      return reply({ error: "Your verified session is unavailable. Sign in again or continue as a guest." }, 401);
    }
    userId = user.id;
    email = user.email.trim().toLowerCase();
  }

  const db = registrationDatabase();
  if (!db) return reply({ mode: "simulation" });

  const { data, error } = await db.rpc("create_demo_registration", {
    submission_key: input.requestKey,
    chosen_event: input.event,
    participant_id: userId,
    captain_name: input.captain,
    contact_email: email,
    size: input.teamSize,
    squad_name: input.teamName,
  });

  if (error) return reply({ error: "Storage is temporarily unavailable. Retry from the review screen." }, 503);
  if (typeof data !== "string") return reply({ error: "A demo submission already exists for this event or this attempt has changed." }, 409);
  return reply({ mode: "stored", reference: data });
}
