"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircuitBoard, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

const links = [
  { href: "/events", label: "Events" },
  { href: "/schedule", label: "Schedule" },
  { href: "/info", label: "Festival info" },
  { href: "/gallery", label: "Gallery" },
  { href: "/arena", label: "My Arena" },
  { href: "/register", label: "Demo registration" },
  { href: "/account", label: "Account" },
];

export function FestivalHeader() {
  const current = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const navigation = links.map(({ href, label }) => (
    <Link key={href} href={href} aria-current={current === href || current.startsWith(href + "/") ? "page" : undefined}
      onClick={() => menu.current?.close()}>{label}</Link>
  ));

  return <header className="rf-header">
    <div className="rf-wrap rf-bar">
      <Link className="rf-brand" href="/events" aria-label="RoboFiesta event directory">
        <CircuitBoard size={22} aria-hidden="true" /> <span>RoboFiesta<span className="rf-year">’26</span></span>
      </Link>
      <nav className="rf-nav" aria-label="Festival">{navigation}</nav>
      <div className="rf-actions">
        <ThemeToggle />
        <button type="button" className="rf-button rf-menu-trigger" aria-label="Open navigation menu"
          aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><Menu size={20} aria-hidden="true" /></button>
      </div>
    </div>
    <dialog ref={menu} className="rf-sheet" aria-labelledby="festival-menu">
      <div className="rf-split"><h2 id="festival-menu">Festival</h2>
        <form method="dialog"><button className="rf-button" aria-label="Close navigation menu"><X size={20} aria-hidden="true" /></button></form>
      </div>
      <nav aria-label="Mobile festival">{navigation}</nav>
    </dialog>
  </header>;
}
