import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'SPATIAL LIQUID GLASS · OPTICAL REFRACTION',
  leftCard: { tag: 'NEURAL ENGINE', score: '96%', caption: '空间感知算力利用率' },
  centerCard: { tag: 'FLAGSHIP EDITION', title: '空间计算新纪元', sub: '航空钛金与蓝宝石一体成型', image: '' },
  rightCard: {
    tag: 'CORE METRICS',
    items: [
      { label: '光学透光率', value: '99.4%', pct: 95 },
      { label: '帧间低延迟', value: '11 ms', pct: 88 },
      { label: '色域覆盖率', value: 'P3 100%', pct: 100 },
    ],
  },
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 252,
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smoothstep = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const easeInOutCubic = (x: number) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

const band = (u: number, s: number, p1: number, p2: number, e: number) =>
  smoothstep((u - s) / (p1 - s)) * (1 - smoothstep((u - p2) / (e - p2)));

export default function LiquidGlassRefractionCards({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const u = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);
  const skin = getSkin(skinId);

  const intro = easeOutCubic(clamp(u / 0.10, 0, 1));
  const wL = band(u, 0.08, 0.18, 0.30, 0.40);
  const wC = band(u, 0.32, 0.42, 0.56, 0.66);
  const wR = band(u, 0.58, 0.68, 0.78, 0.88);
  const anyFocus = Math.max(wL, wC, wR);

  // Smooth camera parallax pan across Left -> Center -> Right -> Hero Panorama
  const camX = (wL * 240 - wR * 240);
  const camZ = -110 * (1 - intro) + anyFocus * 92 + u * 48 + Math.sin(t * 1.05) * 14;
  const camRotY = (wL * 7 - wR * 7) + Math.sin(t * 0.7) * 2.2;
  const camRotX = 4 * (1 - intro) + Math.cos(t * 0.65) * 1.4;

  const orb1X = 480 + Math.sin(t * 0.55) * 220 - camX * 0.35;
  const orb2X = 1420 + Math.cos(t * 0.48) * 220 - camX * 0.35;

  const glassStyle = (w: number, baseRotY: number, baseZ: number): React.CSSProperties => ({
    position: 'relative',
    borderRadius: 34,
    overflow: 'hidden',
    background: skin.isLight
      ? 'linear-gradient(145deg, rgba(255,255,255,0.92), rgba(238,244,252,0.82))'
      : 'linear-gradient(145deg, rgba(26,33,48,0.88), rgba(14,19,29,0.78))',
    border: `2px solid ${w > 0.45 ? skin.accentBright : skin.border}`,
    boxShadow: `0 34px 84px rgba(0,0,0,${skin.isLight ? '0.12' : '0.52'}), inset 0 1px 0 rgba(255,255,255,${skin.isLight ? '0.9' : '0.24'})`,
    transform: `translateZ(${(baseZ + w * 96).toFixed(1)}px) rotateY(${(baseRotY * (1 - 0.65 * w)).toFixed(2)}deg) scale(${(0.95 + 0.08 * w).toFixed(4)})`,
  });

  const ringPct = easeInOutCubic(clamp((u - 0.06) / 0.28, 0, 1)) * 0.96;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
        perspective: 2100,
      }}
    >
      {/* Drifting Optical Caustics Background Orbs */}
      <div
        style={{
          position: 'absolute',
          left: orb1X - 420,
          top: 120 + Math.cos(t * 0.6) * 80,
          width: 840,
          height: 840,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.accentGlow} 0%, transparent 66%)`,
          opacity: skin.isLight ? 0.35 : 0.46,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: orb2X - 380,
          top: 260 + Math.sin(t * 0.5) * 90,
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.secondary}55 0%, transparent 66%)`,
          opacity: skin.isLight ? 0.28 : 0.38,
        }}
      />

      {/* Top HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 68,
          zIndex: 30,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 22px',
          borderRadius: 999,
          backgroundColor: skin.surfaceGlass,
          border: `1.5px solid ${skin.borderStrong}`,
          fontFamily: skin.fontMono,
          fontSize: 17,
          fontWeight: 900,
          color: skin.accentBright,
          opacity: intro,
        }}
      >
        <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: skin.accentBright, boxShadow: `0 0 12px ${skin.accentGlow}` }} />
        {config.eyebrow}
      </div>

      {/* 3D Floating Glass Triad */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 42,
          transformStyle: 'preserve-3d',
          opacity: 0.2 + 0.8 * intro,
          transform: `translate3d(${camX.toFixed(1)}px, 16px, ${camZ.toFixed(1)}px) rotateY(${camRotY.toFixed(2)}deg) rotateX(${camRotX.toFixed(2)}deg)`,
        }}
      >
        {/* Left Glass Card: Neural Engine Gauge */}
        <div style={{ ...glassStyle(wL, 14, -40), width: 410, height: 590, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 900, color: skin.accentBright, letterSpacing: '0.1em' }}>
            {config.leftCard.tag}
          </div>
          <svg viewBox="0 0 240 240" style={{ width: 240, height: 240 }}>
            <circle cx="120" cy="120" r="96" fill="none" stroke={skin.border} strokeWidth="14" />
            <circle
              cx="120"
              cy="120"
              r="96"
              fill="none"
              stroke={skin.accentBright}
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray="603"
              strokeDashoffset={(603 * (1 - ringPct)).toFixed(1)}
              transform="rotate(-90 120 120)"
            />
            <circle cx="120" cy="120" r="74" fill="none" stroke={skin.secondary} strokeWidth="3" strokeDasharray="8 10" opacity="0.65" />
            <text x="120" y="132" textAnchor="middle" fill={skin.textPrimary} fontFamily={skin.fontMono} fontSize="52" fontWeight="900">
              {config.leftCard.score}
            </text>
          </svg>
          <div style={{ fontSize: 24, fontWeight: 800, color: skin.textSecondary }}>{config.leftCard.caption}</div>
          {/* GPU Specular Sheen */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(125deg, rgba(255,255,255,0.22) 0%, transparent 45%)', opacity: 0.35 + 0.55 * wL, pointerEvents: 'none' }} />
        </div>

        {/* Center Hero Glass Card: Flagship Product Photo + Typography */}
        <div style={{ ...glassStyle(wC, 0, 20), width: 640, height: 670, padding: 26, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ position: 'relative', flex: 1, borderRadius: 22, overflow: 'hidden', backgroundColor: skin.surface }}>
            {config.centerCard.image ? (
              <Img
                src={config.centerCard.image}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${(1.03 + 0.05 * wC + u * 0.05).toFixed(4)})` }}
              />
            ) : (
              <div style={{ width: '100%', height: '100%', background: `radial-gradient(circle at 40% 35%, ${skin.accentSoft}, ${skin.bg})` }} />
            )}
            <div style={{ position: 'absolute', top: 18, left: 18, padding: '6px 16px', borderRadius: 999, backgroundColor: 'rgba(9,12,18,0.8)', border: `1px solid ${skin.borderStrong}`, fontFamily: skin.fontMono, fontSize: 15, fontWeight: 900, color: skin.accentBright }}>
              {config.centerCard.tag}
            </div>
          </div>
          <div style={{ padding: '4px 10px 8px' }}>
            <div style={{ fontSize: 48, fontWeight: 900, color: skin.textPrimary, lineHeight: 1.1 }}>{config.centerCard.title}</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: skin.textSecondary, marginTop: 10 }}>{config.centerCard.sub}</div>
          </div>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(125deg, rgba(255,255,255,0.22) 0%, transparent 45%)', opacity: 0.35 + 0.55 * wC, pointerEvents: 'none' }} />
        </div>

        {/* Right Glass Card: Core Metrics Bars */}
        <div style={{ ...glassStyle(wR, -14, -40), width: 430, height: 590, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 900, color: skin.secondary, letterSpacing: '0.1em' }}>
            {config.rightCard.tag}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 34 }}>
            {config.rightCard.items.map((item, idx) => {
              const barP = easeInOutCubic(clamp((u - (0.14 + idx * 0.08)) / 0.24, 0, 1));
              return (
                <div key={item.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
                    <span style={{ fontSize: 22, fontWeight: 800, color: skin.textSecondary }}>{item.label}</span>
                    <span style={{ fontFamily: skin.fontMono, fontSize: 30, fontWeight: 900, color: skin.textPrimary }}>{item.value}</span>
                  </div>
                  <div style={{ height: 12, borderRadius: 999, backgroundColor: skin.border, overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${(item.pct * (0.28 + 0.72 * barP)).toFixed(1)}%`,
                        borderRadius: 999,
                        background: `linear-gradient(90deg, ${skin.accent}, ${skin.secondary})`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 800, color: skin.textMuted }}>
            OPTICAL CALIBRATION · VERIFIED
          </div>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(125deg, rgba(255,255,255,0.22) 0%, transparent 45%)', opacity: 0.35 + 0.55 * wR, pointerEvents: 'none' }} />
        </div>
      </div>
    </AbsoluteFill>
  );
}
