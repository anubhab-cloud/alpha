"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ArcadeBrand } from "@/components/shared/ArcadeBrand";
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
  const renderLink = ({ href, label }: typeof links[number]) => (
    <Link key={href} href={href} aria-current={current === href || current.startsWith(href + "/") ? "page" : undefined}
      onClick={() => menu.current?.close()}>{label}</Link>
  );

  return <header className="rf-header">
    <div className="rf-wrap rf-bar">
      <ArcadeBrand />
      <nav className="rf-nav" aria-label="Festival">{links.slice(0, 4).map(renderLink)}</nav>
      <div className="rf-actions">
        <ThemeToggle className="rf-theme-toggle" />
        <button type="button" className="rf-button rf-menu-trigger" aria-label="Open navigation menu"
          aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <Menu size={19} aria-hidden="true" /><span>Menu</span>
        </button>
      </div>
    </div>
    <dialog ref={menu} className="rf-sheet" aria-labelledby="festival-menu">
      <div className="rf-split"><h2 id="festival-menu">Festival menu</h2>
        <form method="dialog"><button className="rf-button" aria-label="Close navigation menu"><X size={20} aria-hidden="true" /></button></form>
      </div>
      <nav aria-label="All festival pages"><Link href="/" onClick={() => menu.current?.close()}>Home</Link>{links.map(renderLink)}</nav>
    </dialog>
  </header>;
}
