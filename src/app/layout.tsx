import type { Metadata } from "next";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { CrowdFooter } from "@/components/ui/crowd-footer";
import { GeoGlobe } from "@/components/ui/geo-globe";
import { FESTIVAL_FACTS } from "@/data/festival";
import { LokiChatWidget } from "@/features/loki";
import "./globals.css";
import "./arcade-brand.css";

export const metadata: Metadata = {
  title: { default: `${FESTIVAL_FACTS.name} — ${FESTIVAL_FACTS.tagline}`, template: "%s | RoboFiesta ’26" },
  description: `${FESTIVAL_FACTS.name} at ${FESTIVAL_FACTS.venueShort} (${FESTIVAL_FACTS.datesDisplay}).`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning>
    <body className="antialiased">
      <ThemeProvider>
        {children}
        <section
          aria-label="Global RoboFiesta network"
          className="w-full border-t border-border bg-background py-10"
        >
          <div className="mx-auto flex w-full max-w-4xl justify-center px-4">
            <GeoGlobe autoRotate />
          </div>
        </section>
        <CrowdFooter />
        <LokiChatWidget />
      </ThemeProvider>
    </body>
  </html>;
}
