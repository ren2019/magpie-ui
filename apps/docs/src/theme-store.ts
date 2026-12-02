import {
  applyTheme,
  defaultThemePreferences,
  parseThemePreferences,
} from "@magpie-ui/react/theme";
import type { ThemePreferences } from "@magpie-ui/react/theme";
const storageKey = "magpie-ui.appearance.v1";
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function readPreferences() {
  try {
    const saved = localStorage.getItem(storageKey);
    const value: unknown = saved === null ? null : JSON.parse(saved);
    const parsed = parseThemePreferences(value);
    if (parsed.background && /\/misty-forest(?:-[^/]+)?\.jpg$/.test(parsed.background)) {
      return { ...parsed, background: null };
    }
    return parsed;
  } catch {
    return defaultThemePreferences;
  }
}

let preferences = readPreferences();
const subscribers = new Set<() => void>();

function renderTheme() {
  applyTheme(document.documentElement, preferences, {
    colorScheme: darkQuery.matches ? "dark" : "light",
    prefersReducedMotion: motionQuery.matches,
  });
}

export const catalogTheme = {
  getSnapshot: () => preferences,
  subscribe(listener: () => void) {
    subscribers.add(listener);
    return () => subscribers.delete(listener);
  },
  update(patch: Partial<ThemePreferences>) {
    preferences = { ...preferences, ...patch };
    renderTheme();
    try {
      localStorage.setItem(storageKey, JSON.stringify(preferences));
    } catch {}
    subscribers.forEach((listener) => listener());
  },
};

renderTheme();
darkQuery.addEventListener("change", renderTheme);
motionQuery.addEventListener("change", renderTheme);
