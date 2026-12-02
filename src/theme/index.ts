export const accentPresets = {
  default: { label: "Default", color: "#4f46e5" },
  blue: { label: "Blue", color: "#2563eb" },
  teal: { label: "Teal", color: "#0d9488" },
  green: { label: "Green", color: "#16a34a" },
  orange: { label: "Orange", color: "#ea580c" },
  pink: { label: "Pink", color: "#db2777" },
  graphite: { label: "Graphite", color: "#52525b" },
} satisfies Record<string, { label: string; color: string }>;

export type AccentPreset = keyof typeof accentPresets;
export type ThemeMode = "light" | "dark" | "system";
export type ThemeFont = "system" | "serif" | "mono";

export interface ThemePreferences {
  mode: ThemeMode;
  accent: { kind: "preset"; name: AccentPreset } | { kind: "custom"; color: string };
  font: ThemeFont;
  background: string | null;
  reduceMotion: boolean;
}

export interface ThemeEnvironment {
  colorScheme: "light" | "dark";
  prefersReducedMotion: boolean;
}

export const defaultThemePreferences: ThemePreferences = {
  mode: "system",
  accent: { kind: "preset", name: "default" },
  font: "system",
  background: null,
  reduceMotion: false,
};

const retiredAccentColors = new Map([
  ["ocean", "#3c649c"],
  ["iris", "#7252a2"],
  ["rose", "#a94f65"],
  ["amber", "#a46729"],
  ["slate", "#596779"],
]);

function isPresetName(value: unknown): value is AccentPreset {
  return typeof value === "string" && Object.hasOwn(accentPresets, value);
}

function parseAccent(value: unknown): ThemePreferences["accent"] {
  if (typeof value === "object" && value !== null && "kind" in value) {
    if (value.kind === "preset" && "name" in value && typeof value.name === "string") {
      if (isPresetName(value.name)) return { kind: "preset", name: value.name };
      const previousColor = retiredAccentColors.get(value.name);
      if (previousColor) return { kind: "custom", color: previousColor };
    }
    if (value.kind === "custom" && "color" in value && typeof value.color === "string") {
      if (/^#[0-9a-f]{6}$/i.test(value.color)) {
        return { kind: "custom", color: value.color.toLowerCase() };
      }
    }
  }

  return defaultThemePreferences.accent;
}

function parseBackground(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim() || /[\u0000-\u001f\u007f]/.test(value)) {
    return null;
  }

  try {
    const { protocol } = new URL(value, "https://magpie-ui.invalid/");
    if (protocol === "https:" || protocol === "http:" || protocol === "blob:") {
      return value.trim();
    }
    if (protocol === "data:" && /^data:image\/(?:avif|gif|jpeg|png|webp);base64,/i.test(value)) {
      return value;
    }
  } catch {
    return null;
  }

  return null;
}

export function parseThemePreferences(value: unknown): ThemePreferences {
  if (typeof value !== "object" || value === null) {
    return { ...defaultThemePreferences, accent: { ...defaultThemePreferences.accent } };
  }

  const mode = "mode" in value ? value.mode : null;
  const font = "font" in value ? value.font : null;

  return {
    mode: mode === "light" || mode === "dark" ? mode : "system",
    accent: { ...parseAccent("accent" in value ? value.accent : null) },
    font: font === "serif" || font === "mono" ? font : "system",
    background: parseBackground("background" in value ? value.background : null),
    reduceMotion: "reduceMotion" in value && value.reduceMotion === true,
  };
}

type RGB = [red: number, green: number, blue: number];

function luminance(rgb: RGB) {
  function linearize(channel: number) {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  }

  const [red, green, blue] = rgb;
  return 0.2126 * linearize(red) + 0.7152 * linearize(green) + 0.0722 * linearize(blue);
}

const themeContrast = {
  light: { reference: 0.87, direction: 0 },
  dark: { reference: 0.035, direction: 255 },
};

function getAccentTokens(color: string, scheme: keyof typeof themeContrast) {
  const hex = /^#[0-9a-f]{6}$/i.test(color) ? color : accentPresets.default.color;
  const readChannel = (index: number) => Number.parseInt(hex.slice(index, index + 2), 16);
  const red = readChannel(1);
  const green = readChannel(3);
  const blue = readChannel(5);
  const { reference, direction } = themeContrast[scheme];
  let primary: RGB = [red, green, blue];
  let light = luminance(primary);

  for (let step = 1; step <= 20; step += 1) {
    const contrast = (Math.max(light, reference) + 0.05) / (Math.min(light, reference) + 0.05);
    if (contrast >= 4.5) break;

    const mix = (channel: number) => Math.round(channel + ((direction - channel) * step) / 20);
    primary = [mix(red), mix(green), mix(blue)];
    light = luminance(primary);
  }

  const whiteContrast = 1.05 / (light + 0.05);
  const blackContrast = (light + 0.05) / 0.05;
  const hasLightText = whiteContrast >= blackContrast;

  return {
    primary: `#${primary.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`,
    foreground: hasLightText ? "#ffffff" : "#000000",
    shade: hasLightText ? "#000000" : "#ffffff",
  };
}

export function applyTheme(
  target: HTMLElement,
  preferences: ThemePreferences,
  environment: ThemeEnvironment,
): void {
  const scheme = preferences.mode === "system" ? environment.colorScheme : preferences.mode;
  const color = preferences.accent.kind === "preset"
    ? accentPresets[preferences.accent.name].color
    : preferences.accent.color;
  const usesDefaultAccent = preferences.accent.kind === "preset" && preferences.accent.name === "default";
  const background = parseBackground(preferences.background);
  const motion = preferences.reduceMotion || environment.prefersReducedMotion ? "reduced" : "full";

  target.dataset.theme = scheme;
  target.dataset.accent = usesDefaultAccent ? "default" : "custom";
  target.dataset.font = preferences.font;
  target.dataset.motion = motion;
  if (usesDefaultAccent) {
    target.style.removeProperty("--primary");
    target.style.removeProperty("--primary-foreground");
    target.style.removeProperty("--magpie-primary-hover-shade");
  } else {
    const { primary, foreground, shade } = getAccentTokens(color, scheme);
    target.style.setProperty("--primary", primary);
    target.style.setProperty("--primary-foreground", foreground);
    target.style.setProperty("--magpie-primary-hover-shade", shade);
  }
  if (background) {
    const cssURL = background.replace(/[\\"]/g, "\\$&");
    target.style.setProperty("--magpie-wallpaper", `url("${cssURL}")`);
  } else {
    target.style.removeProperty("--magpie-wallpaper");
  }
}
