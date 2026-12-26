window.MOTION_SKINS = {
  "deep-orange": {
    id: "deep-orange",
    name: "深橙",
    isLight: false,
    bg: "#0B0E14",
    radial: "radial-gradient(circle at 22% 18%, rgba(245, 158, 11, 0.15), transparent 52%), radial-gradient(circle at 82% 85%, rgba(56, 189, 248, 0.08), transparent 45%)",
    surface: "#121722",
    surface2: "#181F2D",
    surfaceGlass: "rgba(18, 23, 34, 0.84)",
    border: "rgba(255, 255, 255, 0.11)",
    borderStrong: "rgba(245, 158, 11, 0.56)",
    grid: "rgba(255, 255, 255, 0.045)",
    accent: "#F59E0B",
    accentBright: "#FFB84D",
    accentSoft: "rgba(245, 158, 11, 0.16)",
    accentGlow: "rgba(245, 158, 11, 0.42)",
    accentInk: "#0B0E14",
    secondary: "#38BDF8",
    success: "#22C55E",
    danger: "#EF4444",
    text: "#F8FAFC",
    text2: "#CBD5E1",
    muted: "#64748B"
  },
  "neon": {
    id: "neon",
    name: "霓虹",
    isLight: false,
    bg: "#070913",
    radial: "radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.16), transparent 50%), radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.15), transparent 50%)",
    surface: "#0F1324",
    surface2: "#151B32",
    surfaceGlass: "rgba(15, 19, 36, 0.84)",
    border: "rgba(148, 163, 184, 0.16)",
    borderStrong: "rgba(34, 211, 238, 0.62)",
    grid: "rgba(56, 189, 248, 0.055)",
    accent: "#22D3EE",
    accentBright: "#67E8F9",
    accentSoft: "rgba(34, 211, 238, 0.16)",
    accentGlow: "rgba(34, 211, 238, 0.45)",
    accentInk: "#070913",
    secondary: "#A855F7",
    success: "#34D399",
    danger: "#FB7185",
    text: "#F1F5F9",
    text2: "#CBD5E1",
    muted: "#64748B"
  },
  "tactical-lime": {
    id: "tactical-lime",
    name: "黑绿",
    isLight: false,
    bg: "#0B0F14",
    radial: "radial-gradient(circle at 18% 22%, rgba(184, 233, 45, 0.14), transparent 48%), radial-gradient(circle at 82% 82%, rgba(232, 146, 40, 0.10), transparent 46%)",
    surface: "#121820",
    surface2: "#18202B",
    surfaceGlass: "rgba(18, 24, 32, 0.85)",
    border: "rgba(255, 255, 255, 0.10)",
    borderStrong: "rgba(184, 233, 45, 0.58)",
    grid: "rgba(184, 233, 45, 0.045)",
    accent: "#B8E92D",
    accentBright: "#D4FA52",
    accentSoft: "rgba(184, 233, 45, 0.16)",
    accentGlow: "rgba(184, 233, 45, 0.42)",
    accentInk: "#0B0F14",
    secondary: "#E89228",
    success: "#B8E92D",
    danger: "#EF4444",
    text: "#F8FAFC",
    text2: "#CBD5E1",
    muted: "#64748B"
  },
  "royal-blue": {
    id: "royal-blue",
    name: "宝蓝",
    isLight: true,
    bg: "#F4F7FB",
    radial: "radial-gradient(circle at 18% 18%, rgba(37, 99, 235, 0.08), transparent 52%), radial-gradient(circle at 82% 84%, rgba(14, 165, 233, 0.08), transparent 48%)",
    surface: "#FFFFFF",
    surface2: "#EFF4FB",
    surfaceGlass: "rgba(255, 255, 255, 0.88)",
    border: "rgba(15, 23, 42, 0.10)",
    borderStrong: "rgba(37, 99, 235, 0.45)",
    grid: "rgba(15, 23, 42, 0.045)",
    accent: "#2563EB",
    accentBright: "#3B82F6",
    accentSoft: "rgba(37, 99, 235, 0.10)",
    accentGlow: "rgba(37, 99, 235, 0.25)",
    accentInk: "#FFFFFF",
    secondary: "#0EA5E9",
    success: "#16A34A",
    danger: "#DC2626",
    text: "#0F172A",
    text2: "#334155",
    muted: "#64748B"
  }
};

window.applyMotionSkin = function (skinId) {
  const s = window.MOTION_SKINS[skinId] || window.MOTION_SKINS["deep-orange"];
  const r = document.documentElement.style;
  r.setProperty("--bg", s.bg);
  r.setProperty("--radial", s.radial);
  r.setProperty("--surface", s.surface);
  r.setProperty("--surface-2", s.surface2);
  r.setProperty("--surface-glass", s.surfaceGlass);
  r.setProperty("--border", s.border);
  r.setProperty("--border-strong", s.borderStrong);
  r.setProperty("--grid", s.grid);
  r.setProperty("--accent", s.accent);
  r.setProperty("--accent-bright", s.accentBright);
  r.setProperty("--accent-soft", s.accentSoft);
  r.setProperty("--accent-glow", s.accentGlow);
  r.setProperty("--accent-ink", s.accentInk);
  r.setProperty("--secondary", s.secondary);
  r.setProperty("--success", s.success);
  r.setProperty("--danger", s.danger);
  r.setProperty("--text", s.text);
  r.setProperty("--text-2", s.text2);
  r.setProperty("--muted", s.muted);
  document.documentElement.classList.toggle("light", !!s.isLight);
  if (document.body) {
    document.body.classList.toggle("light", !!s.isLight);
  }
  return s;
};
