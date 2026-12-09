"use client";

import { useSyncExternalStore } from "react";

const key = "rf-my-arena";
const updateEvent = "rf-arena-updated";

function snapshot() {
  try { return localStorage.getItem(key) ?? ""; } catch { return ""; }
}

function subscribe(onUpdate: () => void) {
  window.addEventListener("storage", onUpdate);
  window.addEventListener(updateEvent, onUpdate);
  return () => {
    window.removeEventListener("storage", onUpdate);
    window.removeEventListener(updateEvent, onUpdate);
  };
}

export function useArena() {
  const stored = useSyncExternalStore(subscribe, snapshot, () => "");
  return stored ? stored.split(",") : [];
}

export function toggleArena(slug: string) {
  try {
    const selected = new Set(snapshot().split(",").filter(Boolean));
    if (selected.has(slug)) selected.delete(slug);
    else selected.add(slug);
    localStorage.setItem(key, [...selected].join(","));
    window.dispatchEvent(new Event(updateEvent));
    return true;
  } catch {
    return false;
  }
}
