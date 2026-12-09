"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { ThemeWipeOverlay, type ThemeWipeState } from "./ThemeWipeOverlay";

export type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  mounted: boolean;
}

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
  mounted: false,
});

const STORAGE_KEY = "rf-theme";
const WIPE_DURATION = 1250;
const WIPE_EASING = "cubic-bezier(0.25, 0.1, 0.25, 1)";
const CAR_ANGLE_DEG = -28;
const CAR_WIDTH = 172;
const CAR_HEIGHT = 86;

function buildWipeGeometry() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const rad = (Math.abs(CAR_ANGLE_DEG) * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  // Distance along the -28deg diagonal from viewport center to clear all corners + car length
  const halfSpan = (w * cos + h * sin) / 2 + 160;
  const cx = w / 2;
  const cy = h / 2;

  const startX = cx - halfSpan * cos;
  const startY = cy + halfSpan * sin;
  const endX = cx + halfSpan * cos;
  const endY = cy - halfSpan * sin;

  const startTransform = `translate3d(${(startX - CAR_WIDTH / 2).toFixed(1)}px, ${(startY - CAR_HEIGHT / 2).toFixed(1)}px, 0) rotate(${CAR_ANGLE_DEG}deg)`;
  const endTransform = `translate3d(${(endX - CAR_WIDTH / 2).toFixed(1)}px, ${(endY - CAR_HEIGHT / 2).toFixed(1)}px, 0) rotate(${CAR_ANGLE_DEG}deg)`;

  const extent = w + h + 500;
  const makeClip = (s: number) => {
    const px = cx + s * cos;
    const py = cy - s * sin;
    // Normal vector perpendicular to forward direction (cos, -sin) is (sin, cos)
    const p1x = px + extent * sin;
    const p1y = py + extent * cos;
    const p2x = px - extent * sin;
    const p2y = py - extent * cos;
    const p3x = p2x - 2 * extent * cos;
    const p3y = p2y + 2 * extent * sin;
    const p4x = p1x - 2 * extent * cos;
    const p4y = p1y + 2 * extent * sin;
    return `polygon(${p1x.toFixed(1)}px ${p1y.toFixed(1)}px, ${p2x.toFixed(1)}px ${p2y.toFixed(1)}px, ${p3x.toFixed(1)}px ${p3y.toFixed(1)}px, ${p4x.toFixed(1)}px ${p4y.toFixed(1)}px)`;
  };

  return {
    startTransform,
    endTransform,
    startClip: makeClip(-halfSpan),
    endClip: makeClip(halfSpan),
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [mounted, setMounted] = useState(false);
  const [wipeState, setWipeState] = useState<ThemeWipeState | null>(null);
  const themeRef = useRef<ThemeMode>("dark");
  const isWipingRef = useRef(false);
  const wipeIdRef = useRef(0);

  useEffect(() => {
    let initial: ThemeMode = "dark";
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        initial = saved;
      } else if (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: light)").matches
      ) {
        initial = "light";
      }
    } catch {
      // Ignore storage access errors
    }
    themeRef.current = initial;
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
    setMounted(true);
  }, []);

  const applyTheme = useCallback((next: ThemeMode) => {
    themeRef.current = next;
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleFallbackComplete = useCallback(() => {
    isWipingRef.current = false;
    setWipeState(null);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = themeRef.current === "dark" ? "light" : "dark";

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      applyTheme(next);
      return;
    }

    if (isWipingRef.current) {
      return;
    }

    const { startTransform, endTransform, startClip, endClip } =
      buildWipeGeometry();
    const id = ++wipeIdRef.current;

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => ViewTransitionLike;
    };

    if (typeof docWithVT.startViewTransition === "function") {
      isWipingRef.current = true;
      const transition = docWithVT.startViewTransition(() => {
        flushSync(() => {
          setWipeState({
            id,
            useViewTransition: true,
            startTransform,
            endTransform,
            duration: WIPE_DURATION,
            easing: WIPE_EASING,
          });
          applyTheme(next);
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: [startClip, endClip] },
            {
              duration: WIPE_DURATION,
              easing: WIPE_EASING,
              pseudoElement: "::view-transition-new(root)",
              fill: "both",
            }
          );

          document.documentElement.animate(
            { transform: [startTransform, endTransform] },
            {
              duration: WIPE_DURATION,
              easing: WIPE_EASING,
              pseudoElement: "::view-transition-group(rf-theme-car)",
              fill: "both",
            }
          );
        })
        .catch(() => {
          // Ignore aborted view transitions; cleanup runs in finished
        });

      transition.finished.finally(() => {
        isWipingRef.current = false;
        setWipeState((curr) => (curr?.id === id ? null : curr));
      });
      return;
    }

    // Fallback when document.startViewTransition is unsupported
    isWipingRef.current = true;
    applyTheme(next);
    setWipeState({
      id,
      useViewTransition: false,
      startTransform,
      endTransform,
      duration: WIPE_DURATION,
      easing: WIPE_EASING,
    });
  }, [applyTheme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, mounted }}>
      {children}
      <ThemeWipeOverlay
        wipeState={wipeState}
        onFallbackComplete={handleFallbackComplete}
      />
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
