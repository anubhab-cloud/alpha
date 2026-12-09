import Link from "next/link";

export function ArcadeBrand() {
  return <Link className="rf-landing-brand" href="/" aria-label="RoboFiesta home">
    <span className="rf-landing-bot" aria-hidden="true" />
    RoboFiesta <span>’26</span>
  </Link>;
}
