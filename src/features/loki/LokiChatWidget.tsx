"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Send, Sparkles, X } from "lucide-react";
import { Bot3DCanvas } from "./Bot3DCanvas";
import { type BotMood, X_MAX, X_MIN, Y_MAX, Y_MIN } from "./botConfig";
import { answerRoboFiestaQuery } from "./robofiestaKnowledge";

interface ChatMsg {
  role: "bot" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "Robo Race details",
  "Day 1 schedule",
  "Dates & venue",
  "How to register?",
] as const;

const keepLauncherCentered = () => {};

export function LokiChatWidget() {
  const [open, setOpen] = useState(false);
  const [mood, setMood] = useState<BotMood>("idle");
  const [target, setTarget] = useState({ x: 0, y: 0 });
  const [hopTrigger, setHopTrigger] = useState(0);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "bot",
      text: "Hi! I'm Loki. Ask me about RoboFiesta '26 events, Day 1/2 schedule, venue, or demo registration.",
    },
  ]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleTarget = useCallback((x: number, y: number) => {
    setTarget({
      x: Math.max(X_MIN, Math.min(X_MAX, x)),
      y: Math.max(Y_MIN, Math.min(Y_MAX, y)),
    });
  }, []);

  const sendText = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setMood("think");

    const res = answerRoboFiestaQuery(trimmed);
    setMessages((prev) => [...prev, { role: "bot", text: res.reply }]);
    setMood(res.mood);
    setHopTrigger((n) => n + 1);
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed right-4 bottom-4 z-50 h-28 w-24 cursor-pointer transition-transform motion-safe:hover:-translate-y-1"
          aria-label="Open Loki 3D Assistant"
          title="Chat with Loki"
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 block">
            <Bot3DCanvas
              preview
              themeIndex={1}
              mood="idle"
              targetX={0}
              targetY={0}
              onTargetChange={keepLauncherCentered}
              enableKeyboard={false}
              className="absolute inset-0 block h-full w-full"
            />
          </span>
        </button>
      )}

      {open && (
        <div
          className="fixed right-4 bottom-4 z-50 flex w-[340px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden border border-border-strong bg-surface text-foreground shadow-2xl"
          role="dialog"
          aria-modal="false"
          aria-label="Loki Assistant"
        >
          <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <Sparkles className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="truncate text-xs font-bold uppercase tracking-wider text-foreground">
                Loki · RoboFiesta
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-border bg-surface text-foreground transition-colors hover:border-accent"
              aria-label="Close Loki Assistant"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative h-44 border-b border-border bg-background">
            <Bot3DCanvas
              themeIndex={1}
              mood={mood}
              targetX={target.x}
              targetY={target.y}
              onTargetChange={handleTarget}
              hopTrigger={hopTrigger}
              className="block h-full w-full"
            />
          </div>

          <div className="flex max-h-56 flex-col gap-2 overflow-y-auto p-3 text-xs leading-relaxed">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] px-3 py-2 ${
                  m.role === "user"
                    ? "self-end bg-accent font-medium text-accent-foreground"
                    : "self-start border border-border bg-surface-elevated text-foreground"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-border px-3 py-2">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendText(q)}
                className="border border-border bg-background px-2 py-1 font-mono text-[10px] text-muted transition-colors hover:border-accent hover:text-foreground"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendText(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-surface p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Loki about events or timings…"
              aria-label="Ask Loki a question"
              className="min-h-[40px] flex-1 border border-border bg-background px-2.5 text-xs text-foreground placeholder:text-muted"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-accent text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
