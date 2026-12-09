import Link from "next/link";
export default function EventNotFound() {
  return <section className="rf-section"><h1>Event unavailable</h1><p>Check the link or browse the full directory.</p><Link className="rf-button" href="/events">Browse events</Link></section>;
}
