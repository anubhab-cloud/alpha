import type { Metadata } from "next";
import { AppShell } from "@/components/layout/AppShell";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { FESTIVAL_FACTS } from "@/data/festival";
import "./globals.css";

export const metadata: Metadata = {
  title: `${FESTIVAL_FACTS.name} — ${FESTIVAL_FACTS.tagline}`,
  description: `${FESTIVAL_FACTS.name} at ${FESTIVAL_FACTS.venueShort} (${FESTIVAL_FACTS.datesDisplay}). Stage 1 responsive navigation and shell preview.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
