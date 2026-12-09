import Link from "next/link";
import { FestivalHeading } from "@/components/shared/FestivalHeading";
import { authConfig } from "@/lib/supabase/config";
import { internalPath, siteOrigin } from "@/lib/auth/redirect";
import type { AuthMode } from "@/lib/auth/fields";
import { AuthForm } from "./AuthForm";

export type AuthQuery = { next?: string; link?: string; updated?: string };
const content = {
  login: { title: "Participant sign-in", summary: "Open your account to see your demo registrations." },
  signup: { title: "Create an account", summary: "Use a participant account to keep track of demo registrations. You can also register as a guest." },
  forgot: { title: "Reset your password", summary: "Enter the email address you use to sign in." },
  reset: { title: "Choose a new password", summary: "Save a new password for your participant account." },
  organizer: { title: "Organizer sign-in", summary: "Sign in with an account that has organizer access." },
} as const;

export function AuthPage({ mode, params = {}, recoveryReady = false }: { mode: AuthMode; params?: AuthQuery; recoveryReady?: boolean }) {
  const next = internalPath(params.next);
  const { title, summary } = content[mode];
  const available = authConfig() && (!["signup", "forgot"].includes(mode) || siteOrigin());
  return <>
    <FestivalHeading title={title}><p>{summary}</p></FestivalHeading>
    <div className="rf-form-area">
      {params.link === "expired" && <p className="rf-notice" role="alert">This email link is invalid or has expired. Request a new link to continue.</p>}
      {params.updated === "1" && <p className="rf-notice" role="status">Password updated. Sign in with your new password.</p>}
      {!available ? <p className="rf-notice">Accounts are unavailable in this preview. You can still browse events and try guest registration.</p>
        : mode === "reset" && !recoveryReady ? <p className="rf-notice">Open the link from your password reset email or <Link href="/forgot-password">request a new one</Link>.</p>
        : <AuthForm mode={mode} next={next} />}
      <div className="rf-actions rf-section">
        {mode === "login" && <>
          <Link className="rf-button" href={`/signup?next=${encodeURIComponent(next)}`}>Create account</Link>
          <Link className="rf-button" href="/forgot-password">Forgot password</Link>
        </>}
        {mode !== "login" && <Link className="rf-button" href={`/login?next=${encodeURIComponent(next)}`}>Participant sign-in</Link>}
        <Link className="rf-button" href="/events">Browse events</Link>
      </div>
    </div>
  </>;
}
