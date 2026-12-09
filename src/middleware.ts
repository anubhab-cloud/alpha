import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";
import { authConfig } from "@/lib/supabase/config";

export async function middleware(request: NextRequest) {
  const settings = authConfig();
  let response = NextResponse.next({ request });
  if (!settings) return response;

  const supabase = createServerClient(settings.url, settings.key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(values, headers) {
        values.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        values.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers ?? {}).forEach(([key, value]) => response.headers.set(key, value));
      },
    },
    cookieOptions: { httpOnly: true, sameSite: "lax", path: "/" },
  });
  await supabase.auth.getClaims();
  return response;
}

export const config = {
  matcher: ["/account/:path*", "/admin/:path*", "/login", "/signup", "/register", "/reset-password"],
};
