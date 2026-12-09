"use client";

import { Mail } from "lucide-react";
import { WalkingCrowd } from "@/components/ui/walking-crowd";

export interface CrowdFooterSocial {
  label: string;
  ariaLabel: string;
  href: string;
  kind: "instagram" | "linkedin" | "mail";
}

export interface CrowdFooterProps {
  socialLinks?: CrowdFooterSocial[];
  crowdCount?: number;
}

const DEFAULT_SOCIAL_LINKS: CrowdFooterSocial[] = [
  {
    label: "Instagram",
    ariaLabel: "RoboFiesta on Instagram",
    href: "https://www.instagram.com/robofiesta.rvitm",
    kind: "instagram",
  },
  {
    label: "LinkedIn",
    ariaLabel: "Tech Fest Council on LinkedIn",
    href: "https://www.linkedin.com/in/tfc-rvitm",
    kind: "linkedin",
  },
  {
    label: "Mail",
    ariaLabel: "Email RoboFiesta at robofiesta.rvitm@rvei.edu.in",
    href: "mailto:robofiesta.rvitm@rvei.edu.in",
    kind: "mail",
  },
];

function SocialIcon({ kind }: { kind: CrowdFooterSocial["kind"] }) {
  switch (kind) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-8 w-8 sm:h-9 sm:w-9"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-8 w-8 sm:h-9 sm:w-9"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "mail":
      return (
        <Mail
          className="h-8 w-8 sm:h-9 sm:w-9"
          strokeWidth={2}
          aria-hidden="true"
        />
      );
  }
}

const FLOAT_OFFSETS = [
  "animate-float-slow mt-4 sm:mt-5",
  "animate-float-delayed mt-0",
  "animate-float-mid mt-3 sm:mt-4",
];

export function CrowdFooter({
  socialLinks = DEFAULT_SOCIAL_LINKS,
  crowdCount = 64,
}: CrowdFooterProps) {
  return (
    <footer className="relative isolate w-full overflow-hidden bg-black font-sans text-white antialiased">
      {/* Subtle ambient conic glow behind the crowd horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-200px] -ml-[420px] h-[520px] w-[840px] animate-orb-spin rounded-full bg-[conic-gradient(from_0deg,#78b8f9,#5667ff,#4d2ff9,#78b8f9)] opacity-[0.18] blur-[140px]"
      />

      {/* Seamless top blend into page above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-20 bg-gradient-to-b from-black to-transparent"
      />

      {/* Crowd + floating socials in front over their heads */}
      <div className="relative w-full pt-12 sm:pt-14">
        {/* Highlighted floating social links in front (z-30) above walking crowd heads */}
        <div className="pointer-events-none relative z-30 mx-auto flex max-w-3xl items-start justify-around px-6 sm:px-12">
          {socialLinks.map((social, idx) => {
            const isExternal = social.href.startsWith("http");
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.ariaLabel}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className={`pointer-events-auto group relative flex flex-col items-center gap-2 px-5 py-3 text-white transition-all duration-300 hover:scale-110 hover:text-[#78b8f9] ${
                  FLOAT_OFFSETS[idx % FLOAT_OFFSETS.length]
                }`}
              >
                {/* Soft borderless dark + glow halo so icons pop over moving heads */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(0,0,0,0.9),rgba(86,103,255,0.22)_55%,transparent)] blur-md transition-opacity duration-300 group-hover:opacity-100"
                />

                <span
                  className="transition-transform duration-300 group-hover:-translate-y-1"
                  style={{
                    filter:
                      "drop-shadow(0 0 14px rgba(120, 184, 249, 0.55)) drop-shadow(0 4px 12px rgba(0, 0, 0, 0.95))",
                  }}
                >
                  <SocialIcon kind={social.kind} />
                </span>

                <span
                  className="text-xs font-semibold tracking-[0.2em] uppercase text-white transition-colors group-hover:text-[#78b8f9] sm:text-sm"
                  style={{
                    textShadow:
                      "0 2px 12px rgba(0, 0, 0, 0.98), 0 0 18px rgba(86, 103, 255, 0.55)",
                  }}
                >
                  {social.label}
                </span>
              </a>
            );
          })}
        </div>

        {/* Walking crowd isolated at z-10 right below & behind the floating socials */}
        <div className="relative z-10 isolate -mt-12 sm:-mt-14">
          <WalkingCrowd
            count={crowdCount}
            className="h-[270px] sm:h-[330px]"
          />
        </div>
      </div>
    </footer>
  );
}
