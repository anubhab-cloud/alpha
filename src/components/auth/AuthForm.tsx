"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { type AuthMode, type AuthState } from "@/lib/auth/fields";
import { submitAuth } from "@/lib/auth/actions";

export function AuthForm({ mode, next }: { mode: AuthMode; next: string }) {
  const [visible, setVisible] = useState(false);
  const [state, action, pending] = useActionState(submitAuth.bind(null, mode), {} as AuthState);
  const hasPassword = mode !== "forgot";
  const isNew = mode === "reset" || mode === "signup";
  if (state.message) return <p className="rf-notice" role="status">{state.message}</p>;
  return <form className="rf-form" action={action}>
    <input type="hidden" name="next" value={next} />
    {mode !== "reset" && <label>Email address<input name="email" type="email" autoComplete="username" required maxLength={254} defaultValue={state.email} /></label>}
    {hasPassword && <div className="rf-password">
      <label>{mode === "reset" ? "New password" : "Password"}<input name="password" type={visible ? "text" : "password"} autoComplete={isNew ? "new-password" : "current-password"} required minLength={isNew ? 8 : undefined} maxLength={128} aria-describedby={isNew ? "password-hint" : undefined} /></label>
      <button type="button" className="rf-button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}>{visible ? <EyeOff aria-hidden="true" size={19} /> : <Eye aria-hidden="true" size={19} />}</button>
    </div>}
    {isNew && <p id="password-hint" className="rf-muted">Use at least eight characters.</p>}
    {state.error && <p className="rf-notice" role="alert">{state.error}</p>}
    <button className="rf-button rf-primary" type="submit" disabled={pending}>
      {pending ? "Working…" : { login: "Sign in", organizer: "Sign in as organizer", signup: "Create account", forgot: "Send reset link", reset: "Save new password" }[mode]}
    </button>
  </form>;
}
