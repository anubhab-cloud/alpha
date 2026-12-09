import { FestivalHeader } from "@/components/layout/FestivalHeader";
import "./festival.css";
import "./arcade.css";
import "./orbit.css";

export default function FestivalLayout({ children }: { children: React.ReactNode }) {
  return <div className="festival">
    <a className="skip-link" href="#festival-main">Skip to main content</a>
    <FestivalHeader />
    <main id="festival-main" className="rf-wrap rf-main" tabIndex={-1}>{children}</main>
  </div>;
}
