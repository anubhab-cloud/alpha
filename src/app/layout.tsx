import type { Metadata } from "next";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { CrowdFooter } from "@/components/ui/crowd-footer";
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
        <CrowdFooter />
        <LokiChatWidget />
      </ThemeProvider>
    </body>
  </html>;
}
