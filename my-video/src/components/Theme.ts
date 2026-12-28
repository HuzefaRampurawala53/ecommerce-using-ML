export const COLORS = {
  bg: "#F8FAFC",
  bgAlt: "#F1F5F9",
  surface: "#FFFFFF",
  border: "#E2E8F0",
  borderStrong: "#CBD5E1",
  text: "#0F172A",
  textSecondary: "#475569",
  textMuted: "#64748B",
  primary: "#2563EB",
  primaryDark: "#1D4ED8",
  primaryLight: "#EFF6FF",
  primaryBorder: "#BFDBFE",
  teal: "#0D9488",
  tealLight: "#F0FDFA",
  amber: "#D97706",
  amberLight: "#FFFBEB",
  rose: "#E11D48",
  roseLight: "#FFF1F2",
};

export const FONT_FAMILY =
  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export const MONO_FONT =
  "'JetBrains Mono', 'Fira Code', Consolas, Monaco, monospace";

export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 1350, // 45 seconds
};

export const SCENES = {
  intro: { from: 0, duration: 150 }, // 0-5s
  analytics: { from: 150, duration: 210 }, // 5-12s
  ml: { from: 360, duration: 240 }, // 12-20s
  forecast: { from: 600, duration: 240 }, // 20-28s
  dashboard: { from: 840, duration: 330 }, // 28-39s
  closing: { from: 1170, duration: 180 }, // 39-45s
};
