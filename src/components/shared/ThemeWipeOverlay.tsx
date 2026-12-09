"use client";

import React, { useEffect, useRef, useState } from "react";

export interface ThemeWipeState {
  id: number;
  useViewTransition: boolean;
  startTransform: string;
  endTransform: string;
  duration: number;
  easing: string;
}

interface ThemeWipeOverlayProps {
  wipeState: ThemeWipeState | null;
  onFallbackComplete?: () => void;
}

const VIEW_TRANSITION_CSS = `
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}
::view-transition-group(root) {
  z-index: 1;
}
::view-transition-old(root) {
  z-index: 1;
}
::view-transition-new(root) {
  z-index: 2;
}
::view-transition-group(rf-theme-car) {
  animation: none;
  z-index: 9999;
}
::view-transition-old(rf-theme-car) {
  display: none;
}
::view-transition-new(rf-theme-car) {
  animation: none;
  mix-blend-mode: normal;
  width: 100%;
  height: 100%;
}
`;

export function ThemeWipeOverlay({
  wipeState,
  onFallbackComplete,
}: ThemeWipeOverlayProps) {
  const [mounted, setMounted] = useState(false);
  const carRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !wipeState || wipeState.useViewTransition) return;
    const el = carRef.current;
    if (!el || typeof el.animate !== "function") {
      const timer = window.setTimeout(() => {
        onFallbackComplete?.();
      }, wipeState.duration);
      return () => window.clearTimeout(timer);
    }

    const anim = el.animate(
      [
        { transform: wipeState.startTransform },
        { transform: wipeState.endTransform },
      ],
      {
        duration: wipeState.duration,
        easing: wipeState.easing,
        fill: "both",
      }
    );

    let cancelled = false;
    anim.finished
      .then(() => {
        if (!cancelled) onFallbackComplete?.();
      })
      .catch(() => {
        if (!cancelled) onFallbackComplete?.();
      });

    return () => {
      cancelled = true;
      anim.cancel();
    };
  }, [mounted, wipeState, onFallbackComplete]);

  if (!mounted) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
    >
      <style>{VIEW_TRANSITION_CSS}</style>
      {wipeState && (
        <div
          ref={carRef}
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            width: "172px",
            height: "86px",
            willChange: "transform",
            viewTransitionName: wipeState.useViewTransition
              ? "rf-theme-car"
              : undefined,
            transform: wipeState.useViewTransition
              ? undefined
              : wipeState.startTransform,
            filter: "drop-shadow(0 8px 16px rgba(10, 6, 20, 0.45))",
          }}
        >
          <F1CarSvg />
        </div>
      )}
    </div>
  );
}

function F1CarSvg() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 110"
      width="172"
      height="86"
      fill="none"
    >
      <defs>
        <linearGradient id="rf-f1-body" x1="25" y1="55" x2="205" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e11d48" />
          <stop offset="55%" stopColor="#ff3b5c" />
          <stop offset="100%" stopColor="#ff6b4a" />
        </linearGradient>
        <linearGradient id="rf-f1-accent" x1="30" y1="30" x2="180" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffd84d" />
          <stop offset="100%" stopColor="#7ef0c3" />
        </linearGradient>
      </defs>

      {/* Slipstream / aero wake behind rear wing */}
      <path
        d="M2 34h26M6 46h18M4 64h20M0 76h28"
        stroke="#7ef0c3"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M8 26h14M10 84h14"
        stroke="#ffd84d"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Floor / Venturi tunnel edges */}
      <path
        d="M52 24h76l18 7v48l-18 7H52l-10-8V32l10-8z"
        fill="#140b24"
        stroke="#ffd84d"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />

      {/* Rear suspension arms */}
      <path
        d="M54 44l-6-16M62 46l-4-18M54 66l-6 16M62 64l-4 18"
        stroke="#94a3b8"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Front suspension wishbones */}
      <path
        d="M150 47l6-20M162 49l2-22M150 63l6 20M162 61l2 22"
        stroke="#94a3b8"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Rear tires (wide slicks) */}
      <g>
        <rect x="34" y="12" width="32" height="17" rx="4.5" fill="#16111f" stroke="#0b0712" strokeWidth="1.5" />
        <rect x="39" y="15" width="22" height="2.4" rx="1.2" fill="#ff4d6d" />
        <rect x="34" y="81" width="32" height="17" rx="4.5" fill="#16111f" stroke="#0b0712" strokeWidth="1.5" />
        <rect x="39" y="92.6" width="22" height="2.4" rx="1.2" fill="#ff4d6d" />
      </g>

      {/* Front tires */}
      <g>
        <rect x="142" y="13" width="28" height="15" rx="4" fill="#16111f" stroke="#0b0712" strokeWidth="1.5" />
        <rect x="147" y="15.8" width="18" height="2.2" rx="1.1" fill="#ffd84d" />
        <rect x="142" y="82" width="28" height="15" rx="4" fill="#16111f" stroke="#0b0712" strokeWidth="1.5" />
        <rect x="147" y="92" width="18" height="2.2" rx="1.1" fill="#ffd84d" />
      </g>

      {/* Rear wing assembly */}
      <g>
        <rect x="18" y="21" width="17" height="68" rx="3" fill="#1d0f33" stroke="#ffd84d" strokeWidth="1.4" />
        <rect x="21" y="25" width="5" height="60" rx="1.5" fill="#ff3b5c" />
        <rect x="28" y="25" width="4" height="60" rx="1.5" fill="#7ef0c3" />
        {/* Endplates */}
        <rect x="15" y="19" width="23" height="4" rx="1.5" fill="#ffd84d" stroke="#1d0f33" strokeWidth="1" />
        <rect x="15" y="87" width="23" height="4" rx="1.5" fill="#ffd84d" stroke="#1d0f33" strokeWidth="1" />
        {/* DRS central pod */}
        <rect x="24" y="51" width="14" height="8" rx="2" fill="#1d0f33" stroke="#ffd84d" strokeWidth="1" />
      </g>

      {/* Main sculpted F1 chassis, sidepods & nose cone */}
      <path
        d="M35 48h20c8-16 24-21 44-20 18 1 28 8 36 16l34 3 34 4c4 .6 6 2 6 4s-2 3.4-6 4l-34 4-34 3c-8 8-18 15-36 16-20 1-36-4-44-20H35V48z"
        fill="url(#rf-f1-body)"
        stroke="#1d0f33"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Sidepod undercut & aero livery stripes */}
      <path
        d="M66 34c16-2 32 1 42 8-12 2-26 2-38-1l-4-7z"
        fill="#1d0f33"
        opacity="0.85"
      />
      <path
        d="M66 76c16 2 32-1 42-8-12-2-26-2-38 1l-4 7z"
        fill="#1d0f33"
        opacity="0.85"
      />
      <path
        d="M44 55h148"
        stroke="url(#rf-f1-accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Engine cover shark fin & airbox */}
      <path
        d="M42 52h46l8 3-8 3H42z"
        fill="#1d0f33"
      />
      <ellipse cx="94" cy="55" rx="6" ry="4.5" fill="#0b0712" stroke="#ffd84d" strokeWidth="1.2" />

      {/* Cockpit opening & driver helmet */}
      <ellipse cx="114" cy="55" rx="14" ry="8.5" fill="#140b24" stroke="#1d0f33" strokeWidth="1.5" />
      <circle cx="111" cy="55" r="5.5" fill="#ffd84d" stroke="#1d0f33" strokeWidth="1.2" />
      {/* Helmet visor */}
      <path d="M113 51.2a4.5 4.5 0 0 1 0 7.6" stroke="#1d0f33" strokeWidth="2.2" strokeLinecap="round" />

      {/* Halo safety structure */}
      <path
        d="M101 48c10-2 22 0 27 7-5 7-17 9-27 7"
        stroke="#e2e8f0"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M120 55h9" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" />

      {/* Front wing multi-element assembly */}
      <g>
        <path
          d="M188 18h14c4 10 6 23 6 37s-2 27-6 37h-14c2-12 3-24 3-37s-1-25-3-37z"
          fill="#1d0f33"
          stroke="#ffd84d"
          strokeWidth="1.4"
        />
        <path
          d="M192 22c3 10 4 21 4 33s-1 23-4 33"
          stroke="#ff3b5c"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M198 25c2.5 9 3.5 19 3.5 30s-1 21-3.5 30"
          stroke="#7ef0c3"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Front wing endplates */}
        <rect x="184" y="16" width="20" height="4" rx="1.5" fill="#ffd84d" stroke="#1d0f33" strokeWidth="1" />
        <rect x="184" y="90" width="20" height="4" rx="1.5" fill="#ffd84d" stroke="#1d0f33" strokeWidth="1" />
      </g>

      {/* Nose tip */}
      <ellipse cx="206" cy="55" rx="4.5" ry="3.2" fill="#ffd84d" stroke="#1d0f33" strokeWidth="1.2" />
    </svg>
  );
}
