"use client";

import React, { useEffect, useState } from "react";
import { NavDirection } from "@/data/navigation";
import { CommandDockHeader } from "./CommandDockHeader";
import { PrecisionRailHeader } from "./PrecisionRailHeader";

const DIRECTION_STORAGE_KEY = "rf-nav-direction";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [direction, setDirection] = useState<NavDirection>("precision-rail");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get("nav");
      if (fromUrl === "precision-rail" || fromUrl === "command-dock") {
        setDirection(fromUrl);
        window.sessionStorage.setItem(DIRECTION_STORAGE_KEY, fromUrl);
        return;
      }
      const saved = window.sessionStorage.getItem(DIRECTION_STORAGE_KEY);
      if (saved === "precision-rail" || saved === "command-dock") {
        setDirection(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSelectDirection = (next: NavDirection) => {
    setDirection(next);
    try {
      window.sessionStorage.setItem(DIRECTION_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {direction === "precision-rail" ? (
        <PrecisionRailHeader />
      ) : (
        <CommandDockHeader />
      )}

      {/* Stage 1 Owner Review Switcher */}
      <div className="border-b border-border bg-surface-elevated/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-6">
          <p className="font-mono text-[11px] text-muted">
            STAGE 1 REVIEW · PROVISIONAL TOKENS
          </p>
          <div
            role="group"
            aria-label="Navigation direction preview"
            className="inline-flex rounded-md border border-border bg-surface p-0.5"
          >
            <button
              type="button"
              onClick={() => handleSelectDirection("precision-rail")}
              aria-pressed={direction === "precision-rail"}
              className={`min-h-[36px] rounded px-2.5 text-xs font-medium transition-colors ${
                direction === "precision-rail"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              A: Precision Rail
            </button>
            <button
              type="button"
              onClick={() => handleSelectDirection("command-dock")}
              aria-pressed={direction === "command-dock"}
              className={`min-h-[36px] rounded px-2.5 text-xs font-medium transition-colors ${
                direction === "command-dock"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              B: Command Dock
            </button>
          </div>
        </div>
      </div>

      <main
        id="main-content"
        className={`flex-1 ${
          direction === "command-dock" ? "pb-20 md:pb-0" : ""
        }`}
      >
        {children}
      </main>
      {/* Footer is intentionally deferred per AGENTS.md and PRD.md */}
    </div>
  );
}
