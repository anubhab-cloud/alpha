"use client";

import React from "react";
import { PrecisionRailHeader } from "./PrecisionRailHeader";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <PrecisionRailHeader />

      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      {/* CrowdFooter is rendered at the root layout level (alpha/src/app/layout.tsx) */}
    </div>
  );
}
