"use client";
export default function FestivalError({ reset }: { reset: () => void }) {
  return <section className="rf-panel">
    <h1>Couldn’t load this page</h1>
    <p>Try again to reload the festival information.</p>
    <button className="rf-button rf-primary" onClick={reset}>Try again</button>
  </section>;
}
