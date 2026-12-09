import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FestivalHeading } from "@/components/shared/FestivalHeading";

export const metadata: Metadata = { title: "Festival info" };
const officialContact = "https://www.robofiesta.in/contact";
const directions = "https://maps.app.goo.gl/Z3yGvG7ADymAb24ZA";

const faq = [
  { question: "Can students from other colleges participate?", answer: <>Yes. The organizers describe RoboFiesta as open to students from other colleges. Check individual event rules for eligibility.</> },
  { question: "Can I still register for the festival?", answer: <>Official registration has closed and all 19 events are sold out. Use the <Link href="/register">demo form</Link> to try the registration experience with test details.</> },
  { question: "How many people can join a team?", answer: <>Team limits vary by challenge. Open the <Link href="/events">event directory</Link> and select your event to see its size limits.</> },
  { question: "Where can I find entry fees and rules?", answer: <>Each <Link href="/events">event brief</Link> lists the published fee and links to its rulebook or organizer listing where available. Demo registration has no fee.</> },
  { question: "What time should I arrive?", answer: <>The <Link href="/schedule">schedule</Link> gives published start times in IST. Check your event rules for reporting requirements and confirm with the organizers before travelling.</> },
  { question: "Is campus accommodation available?", answer: <>The official site lists accommodation as full. Contact the organizers if you already have a booking or need to confirm arrangements.</> },
];

export default function FestivalInfo() {
  return <>
    <FestivalHeading label="9–10 DEC 2026 / RVITM BENGALURU" title="Festival info"><p>Find the campus, get answers and reach the organizers.</p></FestivalHeading>
    <nav className="rf-actions" aria-label="On this page">
      <a className="rf-button" href="#contact">Contact</a><a className="rf-button" href="#faq">FAQ</a>
      <a className="rf-button" href="#sponsors">Sponsors</a><Link className="rf-button" href="/guide">RoboGuide</Link>
    </nav>
    <section className="rf-section" id="contact">
      <h2>Contact the organizers</h2>
      <div className="rf-contact-grid">
        <a className="rf-panel rf-contact" href={directions}><MapPin size={20} aria-hidden="true" />
          <span><strong>Campus directions</strong><small>RV Institute of Technology and Management, Chaithanya Layout, 8th Phase, JP Nagar, Bengaluru 560076.</small></span><ArrowUpRight size={17} aria-hidden="true" /></a>
        <div className="rf-panel">
          <a className="rf-contact" href="mailto:robofiesta.rvitm@rvei.edu.in"><Mail size={20} aria-hidden="true" /><span><strong>Email</strong><small>robofiesta.rvitm@rvei.edu.in</small></span></a>
          <a className="rf-contact" href="tel:+918957593163"><Phone size={20} aria-hidden="true" /><span><strong>Call</strong><small>+91 89575 93163</small></span></a>
        </div>
      </div>
    </section>
    <section id="faq" className="rf-section">
      <h2>Frequently asked questions</h2>
      <div className="rf-faq">{faq.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
    <section id="sponsors" className="rf-section">
      <h2>Sponsors</h2>
      <p className="rf-panel">The sponsor list is awaiting organizer confirmation. For sponsorship enquiries, <a href="mailto:robofiesta.rvitm@rvei.edu.in">email the festival team</a>.</p>
    </section>
    <a href={officialContact}>Official RoboFiesta contact page ↗</a>
  </>;
}
