"use client";

import { useSyncExternalStore } from "react";

export const THEMES = ["dark", "light"] as const;
export type Theme = (typeof THEMES)[number];

export const ACCENTS = [
  { id: "lime", label: "Lime", color: "#d7ff3f" },
  { id: "orange", label: "Orange", color: "#ff6b3d" },
  { id: "lavender", label: "Lavender", color: "#b9a7ff" },
  { id: "sky", label: "Sky", color: "#7cc4ff" },
  { id: "pink", label: "Pink", color: "#ff8fd0" },
] as const;
export type AccentId = (typeof ACCENTS)[number]["id"];

type Key = "theme" | "accent";

// The <html> element is the single source of truth. An inline script in the
// root layout sets data-theme / data-accent before first paint, so there is no
// flash; these helpers just read and write those attributes.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-accent"],
  });
  return () => observer.disconnect();
}

export function usePreference<T extends string>(key: Key, fallback: T): T {
  return useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset[key] as T | undefined) ?? fallback,
    () => fallback,
  );
}

export function setPreference(key: Key, value: string) {
  document.documentElement.dataset[key] = value;
  try {
    localStorage.setItem(`pref-${key}`, value);
  } catch {
    // Storage can be unavailable (private mode). The preference just won't persist.
  }
}
