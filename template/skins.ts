export type SkinId = 'deep-orange' | 'neon' | 'tactical-lime' | 'royal-blue';

export interface ThemeSkin {
  id: SkinId;
  name: string;
  tagline: string;
  isLight: boolean;
  bg: string;
  bgRadial: string;
  surface: string;
  surfaceElevated: string;
  surfaceGlass: string;
  border: string;
  borderStrong: string;
  gridLine: string;
  accent: string;
  accentBright: string;
  accentSoft: string;
  accentGlow: string;
  accentContrastText: string;
  secondary: string;
  success: string;
  danger: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  fontSans: string;
  fontMono: string;
}

const FONT_SANS = "'Microsoft YaHei', 'PingFang SC', 'DengXian', 'Segoe UI', sans-serif";
const FONT_MONO = "'JetBrains Mono', 'Cascadia Code', 'Consolas', monospace";

export const SKINS: Record<SkinId, ThemeSkin> = {
  'deep-orange': {
    id: 'deep-orange',
    name: '深橙 · 稳重讲解',
    tagline: '适合数据拆解、AI 工作流与深度评测',
    isLight: false,
    bg: '#0B0E14',
    bgRadial:
      'radial-gradient(circle at 22% 18%, rgba(245, 158, 11, 0.14), transparent 52%), radial-gradient(circle at 82% 85%, rgba(56, 189, 248, 0.08), transparent 45%)',
    surface: '#121722',
    surfaceElevated: '#181F2D',
    surfaceGlass: 'rgba(18, 23, 34, 0.84)',
    border: 'rgba(255, 255, 255, 0.11)',
    borderStrong: 'rgba(245, 158, 11, 0.56)',
    gridLine: 'rgba(255, 255, 255, 0.045)',
    accent: '#F59E0B',
    accentBright: '#FFB84D',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
    accentGlow: 'rgba(245, 158, 11, 0.42)',
    accentContrastText: '#0B0E14',
    secondary: '#38BDF8',
    success: '#22C55E',
    danger: '#EF4444',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#64748B',
    fontSans: FONT_SANS,
    fontMono: FONT_MONO,
  },
  neon: {
    id: 'neon',
    name: '霓虹 · 科技炫酷',
    tagline: '适合 AI 前沿发布、产品秀与硬核技术',
    isLight: false,
    bg: '#070913',
    bgRadial:
      'radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.16), transparent 50%), radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.15), transparent 50%)',
    surface: '#0F1324',
    surfaceElevated: '#151B32',
    surfaceGlass: 'rgba(15, 19, 36, 0.84)',
    border: 'rgba(148, 163, 184, 0.16)',
    borderStrong: 'rgba(34, 211, 238, 0.62)',
    gridLine: 'rgba(56, 189, 248, 0.055)',
    accent: '#22D3EE',
    accentBright: '#67E8F9',
    accentSoft: 'rgba(34, 211, 238, 0.16)',
    accentGlow: 'rgba(34, 211, 238, 0.45)',
    accentContrastText: '#070913',
    secondary: '#A855F7',
    success: '#34D399',
    danger: '#FB7185',
    textPrimary: '#F1F5F9',
    textSecondary: '#CBD5E1',
    textMuted: '#64748B',
    fontSans: FONT_SANS,
    fontMono: FONT_MONO,
  },
  'tactical-lime': {
    id: 'tactical-lime',
    name: '黑绿 · 战术 HUD',
    tagline: '高对比工业风，复刻原片视觉辨识度',
    isLight: false,
    bg: '#0B0F14',
    bgRadial:
      'radial-gradient(circle at 18% 22%, rgba(184, 233, 45, 0.14), transparent 48%), radial-gradient(circle at 82% 82%, rgba(232, 146, 40, 0.10), transparent 46%)',
    surface: '#121820',
    surfaceElevated: '#18202B',
    surfaceGlass: 'rgba(18, 24, 32, 0.85)',
    border: 'rgba(255, 255, 255, 0.10)',
    borderStrong: 'rgba(184, 233, 45, 0.58)',
    gridLine: 'rgba(184, 233, 45, 0.045)',
    accent: '#B8E92D',
    accentBright: '#D4FA52',
    accentSoft: 'rgba(184, 233, 45, 0.16)',
    accentGlow: 'rgba(184, 233, 45, 0.42)',
    accentContrastText: '#0B0F14',
    secondary: '#E89228',
    success: '#B8E92D',
    danger: '#EF4444',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#64748B',
    fontSans: FONT_SANS,
    fontMono: FONT_MONO,
  },
  'royal-blue': {
    id: 'royal-blue',
    name: '宝蓝 · 极简白底',
    tagline: '干净清爽，适合教程、方法论与科普',
    isLight: true,
    bg: '#F4F7FB',
    bgRadial:
      'radial-gradient(circle at 18% 18%, rgba(37, 99, 235, 0.08), transparent 52%), radial-gradient(circle at 82% 84%, rgba(14, 165, 233, 0.08), transparent 48%)',
    surface: '#FFFFFF',
    surfaceElevated: '#EFF4FB',
    surfaceGlass: 'rgba(255, 255, 255, 0.86)',
    border: 'rgba(15, 23, 42, 0.10)',
    borderStrong: 'rgba(37, 99, 235, 0.45)',
    gridLine: 'rgba(15, 23, 42, 0.045)',
    accent: '#2563EB',
    accentBright: '#3B82F6',
    accentSoft: 'rgba(37, 99, 235, 0.10)',
    accentGlow: 'rgba(37, 99, 235, 0.25)',
    accentContrastText: '#FFFFFF',
    secondary: '#0EA5E9',
    success: '#16A34A',
    danger: '#DC2626',
    textPrimary: '#0F172A',
    textSecondary: '#334155',
    textMuted: '#64748B',
    fontSans: FONT_SANS,
    fontMono: FONT_MONO,
  },
};

export const getSkin = (id?: SkinId): ThemeSkin =>
  (id && SKINS[id]) ? SKINS[id] : SKINS['deep-orange'];
