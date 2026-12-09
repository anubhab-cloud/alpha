import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FESTIVAL_FACTS } from "@/data/festival";

interface ProvisionalPageShellProps {
  stage: string;
  title: string;
  summary: string;
  details: { label: string; value: string }[];
  primaryAction?: { label: string; href: string };
}

export function ProvisionalPageShell({
  stage,
  title,
  summary,
  details,
  primaryAction,
}: ProvisionalPageShellProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 md:py-12">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to overview</span>
        </Link>
      </div>

      <section className="rounded-lg border border-border bg-surface p-5 sm:p-8">
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
          {stage} · Provisional Route
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">{summary}</p>

        <dl className="mt-6 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
          {details.map((item) => (
            <div
              key={item.label}
              className="rounded-md border border-border bg-background px-4 py-3"
            >
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {primaryAction ? (
            <Link
              href={primaryAction.href}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              <span>{primaryAction.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border bg-surface-elevated px-5 text-sm font-medium text-foreground transition-colors hover:border-border-strong"
          >
            Return to Stage 1 Review
          </Link>
        </div>

        <p className="mt-6 border-t border-border pt-4 font-mono text-xs text-muted">
          {FESTIVAL_FACTS.officialStatusNote}
        </p>
      </section>
    </div>
  );
}
