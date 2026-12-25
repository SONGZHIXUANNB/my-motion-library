import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: '3D WORLD CANVAS · GUIDING BEAM',
  stations: [
    { index: '01', title: '包豪斯几何光影', tag: 'BAUHAUS · FORM', image: '' },
    { index: '02', title: '电影级光学镀膜', tag: 'OPTICS · MACRO', image: '' },
    { index: '03', title: '未来导演工作台', tag: 'STUDIO · SPACE', image: '' },
    { index: '04', title: '水晶棱镜焦散场', tag: 'PRISM · CAUSTICS', image: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 270,
};

const STATION_X = [320, 1600, 2880, 4160];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeInOutQuart = (x: number) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
};

// Normalized stop-and-go rail (u in 0..1 -> station 0..3): auto-scales to any durationInFrames
function getRailPos(u: number): number {
  const segs: [number, number][] = [
    [0.14, 0.28],
    [0.41, 0.55],
    [0.68, 0.82],
  ];
  let pos = 0;
  for (const [s, e] of segs) {
    if (u >= e) pos += 1;
    else if (u > s) pos += easeInOutQuart((u - s) / (e - s));
  }
  return pos;
}

export default function WorldCanvasRail({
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

  const rail = getRailPos(u);
  const leadRail = getRailPos(clamp(u + 0.035, 0, 1));
  const introIn = easeInOutQuart(clamp(u / 0.08, 0, 1));

  // Smooth camera tracking with continuous slow drift (never dead-stops)
  const camX = 140 - rail * 1270 - u * 70;
  const breatheZ = Math.sin(t * 1.1) * 18 + u * 55;
  const camRotY = Math.sin(rail * Math.PI) * 2.2 + Math.sin(t * 0.85) * 1.2;
  const beamProgress = clamp((leadRail + 0.08) / 3.08, 0, 1);
  const nearestIdx = Math.round(rail);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
        perspective: 1800,
      }}
    >
      {/* Top HUD */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 64,
          right: 64,
          zIndex: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: introIn,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.borderStrong}`,
            fontFamily: skin.fontMono,
            fontSize: 18,
            fontWeight: 900,
            color: skin.accentBright,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: skin.accentBright,
              boxShadow: `0 0 14px ${skin.accentGlow}`,
            }}
          />
          {config.eyebrow}
        </div>
        <div
          style={{
            display: 'flex',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.border}`,
          }}
        >
          {config.stations.map((s, idx) => (
            <span
              key={s.index}
              style={{
                fontFamily: skin.fontMono,
                fontSize: 16,
                fontWeight: 900,
                padding: '4px 12px',
                borderRadius: 999,
                backgroundColor: idx === nearestIdx ? skin.accent : 'transparent',
                color: idx === nearestIdx ? skin.accentContrastText : skin.textMuted,
              }}
            >
              {s.index}
            </span>
          ))}
        </div>
      </div>

      {/* 3D World Canvas Layer */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 6000,
          height: 1080,
          transformStyle: 'preserve-3d',
          transform: `translate3d(${camX.toFixed(1)}px, 0, ${breatheZ.toFixed(1)}px) rotateY(${camRotY.toFixed(2)}deg)`,
          opacity: introIn,
        }}
      >
        <svg viewBox="0 0 6000 1080" style={{ position: 'absolute', inset: 0, width: 6000, height: 1080, zIndex: 10 }}>
          <path
            d="M 840 520 C 1180 240, 1440 800, 1920 520 C 2360 240, 2680 800, 3200 520 C 3640 240, 3960 800, 4480 520"
            fill="none"
            stroke={skin.border}
            strokeWidth="4"
            strokeDasharray="12 14"
          />
          <path
            d="M 840 520 C 1180 240, 1440 800, 1920 520 C 2360 240, 2680 800, 3200 520 C 3640 240, 3960 800, 4480 520"
            fill="none"
            stroke={skin.accentBright}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="4600"
            strokeDashoffset={(4600 * (1 - beamProgress)).toFixed(1)}
          />
        </svg>

        {config.stations.map((st, idx) => {
          // Continuous smooth focus weight (0 -> 1 -> 0), zero hard cuts
          const dist = Math.abs(rail - idx);
          const rawW = clamp(1 - dist / 0.82, 0, 1);
          const w = rawW * rawW * (3 - 2 * rawW); // smoothstep

          const baseRot = idx % 2 === 0 ? 12 : -10;
          const rotY = baseRot * (1 - 0.78 * w);
          const sc = 0.9 + 0.15 * w;
          const z = -40 + 96 * w;
          const bright = 0.62 + 0.38 * w;

          return (
            <div
              key={st.index}
              style={{
                position: 'absolute',
                left: STATION_X[idx] ?? idx * 1280 + 320,
                top: 176,
                width: 1040,
                height: 688,
                borderRadius: 34,
                overflow: 'hidden',
                backgroundColor: skin.surfaceElevated,
                border: `3px solid ${w > 0.45 ? skin.accentBright : skin.border}`,
                boxShadow: `0 36px 90px rgba(0,0,0,${(0.45 + 0.2 * w).toFixed(2)}), 0 0 ${(48 * w).toFixed(1)}px ${skin.accentGlow}`,
                filter: `brightness(${bright.toFixed(3)})`,
                transform: `rotateY(${rotY.toFixed(2)}deg) scale(${sc.toFixed(4)}) translateZ(${z.toFixed(1)}px)`,
              }}
            >
              {st.image ? (
                <Img src={st.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background: `radial-gradient(circle at 30% 25%, ${skin.accentSoft}, transparent 60%), linear-gradient(135deg, ${skin.surfaceElevated}, ${skin.bg})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: skin.fontMono,
                    fontSize: 120,
                    fontWeight: 900,
                    color: skin.borderStrong,
                  }}
                >
                  {st.index}
                </div>
              )}

              <div
                style={{
                  position: 'absolute',
                  left: 30,
                  right: 30,
                  bottom: 28,
                  padding: '20px 28px',
                  borderRadius: 22,
                  backgroundColor: skin.surfaceGlass,
                  border: `1.5px solid ${skin.border}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  opacity: 0.45 + 0.55 * w,
                  transform: `translateY(${((1 - w) * 14).toFixed(1)}px)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <span
                    style={{
                      padding: '6px 18px',
                      borderRadius: 999,
                      backgroundColor: skin.accent,
                      color: skin.accentContrastText,
                      fontFamily: skin.fontMono,
                      fontSize: 22,
                      fontWeight: 900,
                    }}
                  >
                    {st.index}
                  </span>
                  <span style={{ fontSize: 34, fontWeight: 900, color: skin.textPrimary }}>
                    {st.title}
                  </span>
                </div>
                <span style={{ fontFamily: skin.fontMono, fontSize: 20, fontWeight: 800, color: skin.textSecondary }}>
                  {st.tag}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
