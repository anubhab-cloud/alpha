"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, FlaskConical } from "lucide-react";
import { type FestivalEvent, teamLabel } from "@/data/events";
import { type RegistrationFields, validateRegistration } from "@/lib/registration/input";

type Result = { mode: "simulation" } | { mode: "stored"; reference: string };

export function RegistrationForm({ options, initialEvent, participantEmail, persistent }: {
  options: FestivalEvent[];
  initialEvent: string;
  participantEmail?: string;
  persistent: boolean;
}) {
  const initial = options.find((event) => event.slug === initialEvent);
  const [fields, setFields] = useState<RegistrationFields>({
    event: initial?.slug ?? "", captain: "", email: "", teamSize: initial?.team?.[0] ?? 1, teamName: "",
  });
  const [stage, setStage] = useState<"input" | "review" | "result">("input");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result>();
  const [pending, setPending] = useState(false);
  const requestKey = useRef<string | null>(null);
  const sending = useRef(false);
  const focusHeading = useRef<HTMLHeadingElement>(null);
  const entry = options.find((event) => event.slug === fields.event);
  const isParticipant = !!participantEmail;

  useEffect(() => {
    if (stage !== "input") focusHeading.current?.focus();
  }, [stage]);

  function change<K extends keyof RegistrationFields>(key: K, value: RegistrationFields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setError("");
  }

  function review(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const invalid = validateRegistration(fields, isParticipant);
    if (invalid) {
      setError(invalid);
      return;
    }
    setError("");
    requestKey.current ??= crypto.randomUUID();
    setStage("review");
  }

  async function submit() {
    if (sending.current || !requestKey.current) return;
    sending.current = true;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, requestKey: requestKey.current, signedIn: isParticipant }),
        signal: AbortSignal.timeout(15_000),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? "Couldn’t submit the registration. Try again.");
        return;
      }
      if (data.mode === "simulation") setResult({ mode: "simulation" });
      else if (data.mode === "stored" && typeof data.reference === "string") setResult({ mode: "stored", reference: data.reference });
      else throw new Error("Unexpected submission response");
      setStage("result");
    } catch {
      setError("The request didn’t finish. Your form is still here. Retry the same submission.");
    } finally {
      setPending(false);
      sending.current = false;
    }
  }

  if (stage === "result" && result) return <section className="rf-panel rf-form-area">
    <p className="rf-kicker"><Check size={18} aria-hidden="true" /> Demo only</p>
    <h2 ref={focusHeading} tabIndex={-1}>{result.mode === "stored" ? "Demo registration saved" : "Simulation complete"}</h2>
    <p>{entry?.title} · {fields.teamSize} {fields.teamSize === 1 ? "member" : "members"}</p>
    {result.mode === "stored" ? <>
      <p className="rf-pass">RoboPass <strong>{result.reference}</strong></p>
      <p>Keep this demo reference. Official registration remains closed.</p>
    </> : <p>The form passed validation. Storage is disabled in this preview, so no registration or reference was created.</p>}
    <div className="rf-actions rf-section"><Link className="rf-button" href="/events">Browse events</Link>
      {isParticipant && <Link className="rf-button" href="/account">My account</Link>}</div>
  </section>;

  if (stage === "review") return <section className="rf-form-area">
    <h2 ref={focusHeading} tabIndex={-1}>Review your details</h2>
    <dl className="rf-spec">
      <div><dt>Event</dt><dd>{entry?.title}</dd></div>
      <div><dt>Captain</dt><dd>{fields.captain}</dd></div>
      <div><dt>Contact</dt><dd>{participantEmail ?? fields.email}</dd></div>
      <div><dt>Team size</dt><dd>{fields.teamSize}</dd></div>
      {fields.teamSize > 1 && <div><dt>Team name</dt><dd>{fields.teamName}</dd></div>}
    </dl>
    <p className="rf-muted">{persistent ? "Demo submission. No payment or festival admission." : "Simulation only. The form is validated without storing your registration."}</p>
    {error && <p className="rf-notice" role="alert">{error}</p>}
    <div className="rf-actions rf-section">
      <button className="rf-button" type="button" disabled={pending} onClick={() => { setError(""); setStage("input"); }}>Edit details</button>
      <button className="rf-button rf-primary" type="button" disabled={pending} onClick={submit}>{pending ? "Submitting…" : error ? "Retry submission" : "Submit demo registration"}</button>
    </div>
  </section>;

  const loginHref = `/login?next=${encodeURIComponent(fields.event ? `/register?event=${fields.event}` : "/register")}`;
  return <div className="rf-form-area">
    <p className="rf-notice"><FlaskConical size={17} aria-hidden="true" /> {persistent ? "Demo storage enabled." : "Simulation only. Storage is disabled."} Use synthetic participant details.</p>
    <p className="rf-section">{isParticipant ? `Signed in as ${participantEmail}` : <>Registering as a guest. <Link href={loginHref}>Sign in instead</Link></>}</p>
    <form className="rf-form" onSubmit={review}>
      <label><span id="registration-event">Event</span>
        <select aria-labelledby="registration-event" required value={fields.event} onChange={(event) => {
          const slug = event.currentTarget.value;
          const selected = options.find((item) => item.slug === slug);
          setFields({ ...fields, event: slug, teamSize: selected?.team?.[0] ?? 1 });
          setError("");
        }}>
          <option value="">Choose an event</option>
          {options.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
        </select>
      </label>
      <label>Captain name<input name="captain" autoComplete="off" required maxLength={80} value={fields.captain} onChange={(event) => change("captain", event.currentTarget.value)} /></label>
      {!isParticipant && <label>Guest email<input name="email" type="email" autoComplete="off" required maxLength={254} value={fields.email} onChange={(event) => change("email", event.currentTarget.value)} /></label>}
      {entry?.team && <>
        <label><span id="registration-team-size">Team size</span>
          <select aria-labelledby="registration-team-size" name="teamSize" value={fields.teamSize} onChange={(event) => change("teamSize", Number(event.currentTarget.value))}>
            {Array.from({ length: entry.team[1] - entry.team[0] + 1 }, (_, index) => entry.team![0] + index).map((size) => <option key={size}>{size}</option>)}
          </select>
        </label>
        <p className="rf-muted">Allowed team size · {teamLabel(entry.team)}</p>
      </>}
      {fields.teamSize > 1 && <label>Team name<input name="teamName" autoComplete="off" required maxLength={80} value={fields.teamName} onChange={(event) => change("teamName", event.currentTarget.value)} /></label>}
      {error && <p className="rf-notice" role="alert">{error}</p>}
      <button className="rf-button rf-primary" type="submit">Review registration <ArrowRight size={17} aria-hidden="true" /></button>
    </form>
  </div>;
}
