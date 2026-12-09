"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authClient } from "@/lib/supabase/server";
import { internalPath, siteOrigin } from "./redirect";
import { recoveryCookie } from "./recovery";
import { type AuthMode, type AuthState, emailPattern, field } from "./fields";

export async function submitAuth(mode: AuthMode, _previous: AuthState, form: FormData): Promise<AuthState> {
  const client = await authClient();
  if (!client) return { error: "Accounts are unavailable in this preview." };
  const email = field(form, "email").trim().toLowerCase();
  const password = field(form, "password");
  const next = internalPath(form.get("next"));
  const origin = siteOrigin();

  if (mode !== "reset" && (!emailPattern.test(email) || email.length > 254)) {
    return { email, error: "Enter a valid email address." };
  }
  if (mode !== "forgot" && (!password || password.length > 128)) {
    return { email, error: "Enter a password of up to 128 characters." };
  }
  if ((mode === "signup" || mode === "reset") && password.length < 8) {
    return { email, error: "Use at least eight characters for your password." };
  }

  if (mode === "login" || mode === "organizer") {
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) return { email, error: error.status === 429 ? "Too many attempts. Wait a moment and try again." : "Sign-in failed. Check your details and confirm your email." };
    redirect(mode === "organizer" ? "/admin" : next);
  }

  if (mode === "signup") {
    if (!origin) return { email, error: "Account email is unavailable in this preview." };
    const confirmation = new URL("/auth/confirm", origin);
    confirmation.search = new URLSearchParams({ flow: "signup", next }).toString();
    const { data, error } = await client.auth.signUp({ email, password, options: { emailRedirectTo: confirmation.toString() } });
    if (data.session) redirect(next);
    if (error && error.code !== "user_already_exists") {
      return { email, error: error.status === 429 ? "Too many attempts. Wait a moment and try again." : "Couldn’t start signup. Check your email and password, then try again." };
    }
    return { message: "Check your email for a confirmation link. If you already have an account, you can sign in or reset your password." };
  }

  if (mode === "forgot") {
    if (!origin) return { email, error: "Password reset email is unavailable in this preview." };
    const confirmation = new URL("/auth/confirm?flow=recovery", origin);
    await client.auth.resetPasswordForEmail(email, { redirectTo: confirmation.toString() });
    return { message: "If an account exists for that address, a reset link will arrive by email. You can request a new link if it expires." };
  }

  if (mode === "reset") {
    const store = await cookies();
    const { data: { user } } = await client.auth.getUser();
    if (!user || store.get(recoveryCookie)?.value !== user.id) {
      return { error: "This recovery link has expired. Request a new password reset." };
    }
    const { error } = await client.auth.updateUser({ password });
    if (error) return { error: "Couldn’t change the password. Try a different password or request a new reset link." };
    store.delete(recoveryCookie);
    await client.auth.signOut({ scope: "global" });
    redirect("/login?updated=1");
  }
  return { error: "This account action is unavailable." };
}

export async function signOut() {
  const client = await authClient();
  const store = await cookies();
  store.delete(recoveryCookie);
  await client?.auth.signOut({ scope: "local" });
  redirect("/login");
}
