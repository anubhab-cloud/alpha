"use client";

import React, { useEffect, useRef } from "react";
import { Wind404Illustration } from "./Wind404Illustration";
import {
  DEFAULT_WIND_STREAKS,
  WIND_HISTORY_LEN,
  gustAt,
} from "./windPhysics";
import "./wind-theme.css";

export interface WindNotFoundProps {
  onHome: () => void;
  onBack: () => void;
  label?: string;
  headline?: string;
  message?: string;
}

export function WindNotFound({
  onHome,
  onBack,
  label,
  headline = "Page not found",
  message = "Nothing at this address but the wind.",
}: WindNotFoundProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const leftFourRef = useRef<SVGPathElement | null>(null);
  const characterRef = useRef<SVGGElement | null>(null);
  const scarfRef = useRef<SVGPathElement | null>(null);
  const rightArmRef = useRef<SVGPathElement | null>(null);
  const rightFourRef = useRef<SVGPathElement | null>(null);
  const windLineRefs = useRef<(SVGPathElement | null)[]>([]);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const headlineWords = headline.split(" ");

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onBack]);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) return;

    const hist = new Array<number>(WIND_HISTORY_LEN).fill(0);
    let head = 0;
    let raf = 0;

    const animate = (now: number) => {
      const t = now * 0.001;
      const gust = gustAt(t);
      hist[head] = gust;

      if (rootRef.current) {
        rootRef.current.style.setProperty("--wind", gust.toFixed(3));
      }

      const gLeft = hist[(head - 2 + WIND_HISTORY_LEN) % WIND_HISTORY_LEN];
      const gRight = hist[(head - 10 + WIND_HISTORY_LEN) % WIND_HISTORY_LEN];

      if (leftFourRef.current) {
        leftFourRef.current.style.transform = `skewX(${(-gLeft * 2.8).toFixed(2)}deg) translate3d(${(gLeft * 2.5).toFixed(2)}px, 0, 0)`;
      }

      if (characterRef.current) {
        const bob = Math.sin(t * 5.2) * (1.2 + gust * 1.4);
        characterRef.current.style.transform = `translate3d(${(gust * 4).toFixed(2)}px, ${bob.toFixed(2)}px, 0) skewX(${(-gust * 7.5).toFixed(2)}deg) rotate(${(gust * 3.2).toFixed(2)}deg)`;
      }

      if (scarfRef.current) {
        const flutter = Math.sin(t * 14) * (3 + gust * 4);
        scarfRef.current.style.transform = `rotate(${flutter.toFixed(2)}deg) scaleX(${(1 + gust * 0.08).toFixed(3)})`;
      }

      if (rightArmRef.current) {
        const flail = Math.sin(t * 11) * (5 + gust * 5);
        rightArmRef.current.style.transform = `rotate(${flail.toFixed(2)}deg)`;
      }

      if (rightFourRef.current) {
        rightFourRef.current.style.transform = `skewX(${(-gRight * 3.2).toFixed(2)}deg) translate3d(${(gRight * 3.2).toFixed(2)}px, 0, 0)`;
      }

      for (let i = 0; i < windLineRefs.current.length; i++) {
        const line = windLineRefs.current[i];
        if (!line) continue;
        const speed = 150 + i * 35;
        line.style.strokeDashoffset = `${(-(t * speed) % 240).toFixed(1)}`;
      }

      const letters = letterRefs.current;
      for (let i = 0; i < letters.length; i++) {
        const el = letters[i];
        if (!el) continue;
        const delay = i * 2;
        const idx = (head - delay + WIND_HISTORY_LEN) % WIND_HISTORY_LEN;
        const w = hist[idx];
        const wave = Math.sin(t * 4.2 - i * 0.45) * 1.5;
        el.style.transform = `translate3d(${(w * 3.6 + wave).toFixed(2)}px, ${(w * -1.4).toFixed(2)}px, 0) rotate(${(w * 5.6 + wave * 1.2).toFixed(2)}deg) skewX(${(-w * 3.2).toFixed(2)}deg)`;
      }

      head = (head + 1) % WIND_HISTORY_LEN;
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  let letterIndex = 0;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto bg-[#cfd3d8] text-[#1a1c20]"
      role="dialog"
      aria-modal="true"
      aria-label="404 Page not found"
    >
      {/* Flowing wind streaks across the viewport */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {DEFAULT_WIND_STREAKS.map((s, i) => (
          <span
            key={i}
            className="wind-streak"
            style={
              {
                top: s.top,
                width: `${s.width}px`,
                "--streak-dur": `${s.duration}s`,
                "--streak-delay": `${s.delay}s`,
                "--streak-op": s.opacity,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <main className="relative z-10 w-full max-w-[680px] px-6 py-8 text-center">
        <Wind404Illustration
          leftFourRef={leftFourRef}
          characterRef={characterRef}
          scarfRef={scarfRef}
          rightArmRef={rightArmRef}
          rightFourRef={rightFourRef}
          windLineRefs={windLineRefs}
        />

        <div>
          <div className="mb-3.5 flex items-center justify-center gap-3 text-[0.72rem] font-semibold tracking-[0.16em] text-[#5c626c]">
            <span className="h-px w-6 bg-[#aeb4bd]" />
            <span>{label ? `ERROR 404 · ${label.toUpperCase()}` : "ERROR 404"}</span>
            <span className="h-px w-6 bg-[#aeb4bd]" />
          </div>

          <h1
            className="mb-2.5 font-serif font-medium leading-[1.1] tracking-[-0.02em]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 3.6rem)" }}
          >
            {headlineWords.map((word, wi) => (
              <React.Fragment key={wi}>
                <span className="inline-block whitespace-nowrap">
                  {Array.from(word).map((ch, ci) => {
                    const idx = letterIndex++;
                    return (
                      <span
                        key={ci}
                        ref={(el) => {
                          letterRefs.current[idx] = el;
                        }}
                        className="inline-block origin-bottom will-change-transform"
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>
                {wi < headlineWords.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </h1>

          <p className="mb-8 text-[0.98rem] text-[#5c626c]">{message}</p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={onHome}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#262930] px-6 py-3 text-[0.9rem] font-medium text-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-px hover:bg-[#14161a]"
            >
              Take me home <span aria-hidden="true">&rarr;</span>
            </button>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-transparent px-2 py-3 text-[0.9rem] font-medium text-[#5c626c] transition-colors hover:text-[#1a1c20]"
            >
              Go back
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
