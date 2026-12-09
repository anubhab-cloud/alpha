import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { internalPath, siteOrigin } from "@/lib/auth/redirect";
import { recoveryCookie, recoveryOptions } from "@/lib/auth/recovery";
import { authClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const flow = searchParams.get("flow");
  const tokenHash = searchParams.get("token_hash");
  const origin = siteOrigin() ?? request.nextUrl.origin;
  const go = (path: string) => NextResponse.redirect(new URL(path, origin), {
    headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
  if (!tokenHash || tokenHash.length > 512 || (flow !== "signup" && flow !== "recovery")) return go("/login?link=expired");
  const client = await authClient();
  if (!client) return go("/login?link=unavailable");

  const { data, error } = await client.auth.verifyOtp({ token_hash: tokenHash, type: flow === "signup" ? "email" : "recovery" });
  if (error || !data.user) return go(flow === "recovery" ? "/forgot-password?link=expired" : "/login?link=expired");
  if (flow === "recovery") {
    (await cookies()).set(recoveryCookie, data.user.id, recoveryOptions);
    return go("/reset-password");
  }
  return go(internalPath(searchParams.get("next")));
}
