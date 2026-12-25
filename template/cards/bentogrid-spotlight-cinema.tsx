import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'KEYNOTE BENTO MATRIX · 3D CAMERA TOUR',
  tiles: {
    hero: { tag: '5-AXIS TITANIUM', title: '一体精雕钛金', image: '' },
    perf: { tag: 'COMPUTE BOOST', value: '3.8×', sub: '神经引擎吞吐实测' },
    optics: { tag: 'f/1.2 OPTICS', title: '镀膜光圈', image: '' },
    latency: { tag: 'ULTRA LOW LATENCY', value: '0.4 ms', sub: '全链路零感同步响应' },
    aero: { tag: 'AERO DYNAMICS', title: '雕塑级流光曲面', image: '' },
    endurance: { tag: 'ENDURANCE', value: '48 HR', sub: '全天候持久续航' },
  },
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 264,
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smoothstep = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};
const easeInOutQuart = (x: number) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
};

interface CamState {
  x: number;
  y: number;
  scale: number;
  rx: number;
  ry: number;
}

const KEYFRAMES: { u: number; cam: CamState }[] = [
  { u: 0.0, cam: { x: 0, y: 24, scale: 0.86, rx: 18, ry: -12 } },
  { u: 0.14, cam: { x: 0, y: 12, scale: 0.96, rx: 11, ry: -7 } },
  { u: 0.24, cam: { x: 350, y: 185, scale: 1.54, rx: 4, ry: -3 } },
  { u: 0.37, cam: { x: 340, y: 180, scale: 1.58, rx: 3, ry: -1 } },
  { u: 0.48, cam: { x: -85, y: 185, scale: 1.62, rx: 5, ry: 4 } },
  { u: 0.58, cam: { x: -95, y: 180, scale: 1.66, rx: 3, ry: 2 } },
  { u: 0.69, cam: { x: -30, y: -195, scale: 1.54, rx: -4, ry: -3 } },
  { u: 0.79, cam: { x: -42, y: -190, scale: 1.58, rx: -2, ry: -1 } },
  { u: 0.91, cam: { x: 0, y: 10, scale: 0.99, rx: 8, ry: -5 } },
  { u: 1.0, cam: { x: 0, y: 6, scale: 1.03, rx: 6, ry: -3 } },
];

function sampleCamera(u: number): CamState {
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    if (u <= b.u) {
      const f = easeInOutQuart((u - a.u) / Math.max(0.0001, b.u - a.u));
      return {
        x: a.cam.x + (b.cam.x - a.cam.x) * f,
        y: a.cam.y + (b.cam.y - a.cam.y) * f,
        scale: a.cam.scale + (b.cam.scale - a.cam.scale) * f,
        rx: a.cam.rx + (b.cam.rx - a.cam.rx) * f,
        ry: a.cam.ry + (b.cam.ry - a.cam.ry) * f,
      };
    }
  }
  return KEYFRAMES[KEYFRAMES.length - 1].cam;
}

const bandWeight = (u: number, s: number, peak1: number, peak2: number, e: number) =>
  smoothstep((u - s) / (peak1 - s)) * (1 - smoothstep((u - peak2) / (e - peak2)));

export default function BentogridSpotlightCinema({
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

  const intro = easeInOutQuart(clamp(u / 0.10, 0, 1));
  const cam = sampleCamera(u);
  const breatheRx = Math.sin(t * 0.9) * 1.3;
  const breatheRy = Math.cos(t * 0.75) * 1.5;

  // Smooth focus weights for the 3 tour spotlights
  const wHero = bandWeight(u, 0.16, 0.24, 0.38, 0.46);
  const wPerf = bandWeight(u, 0.40, 0.48, 0.59, 0.67);
  const wAero = bandWeight(u, 0.61, 0.69, 0.80, 0.89);
  const anyFocus = Math.max(wHero, wPerf, wAero);

  const tileStyle = (focusW: number): React.CSSProperties => {
    const dim = 1 - anyFocus * 0.46 * (1 - focusW);
    const z = focusW * 54;
    return {
      position: 'relative',
      borderRadius: 28,
      overflow: 'hidden',
      backgroundColor: skin.surfaceElevated,
      border: `2px solid ${focusW > 0.45 ? skin.accentBright : skin.border}`,
      boxShadow: `0 24px 64px rgba(0,0,0,${skin.isLight ? '0.10' : '0.45'}), 0 0 ${(44 * focusW).toFixed(1)}px ${skin.accentGlow}`,
      filter: `brightness(${dim.toFixed(3)})`,
      transform: `translateZ(${z.toFixed(1)}px)`,
    };
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
        perspective: 2000,
      }}
    >
      {/* Top Pill */}
      <div
        style={{
          position: 'absolute',
          top: 36,
          left: 64,
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '9px 22px',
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
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: skin.accentBright,
            boxShadow: `0 0 12px ${skin.accentGlow}`,
          }}
        />
        {config.eyebrow}
      </div>

      {/* 3D Bento Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformStyle: 'preserve-3d',
          opacity: intro,
        }}
      >
        <div
          style={{
            width: 1580,
            height: 820,
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gridTemplateRows: '1fr 1fr',
            gap: 24,
            transformStyle: 'preserve-3d',
            transform: `scale(${cam.scale.toFixed(4)}) translate3d(${cam.x.toFixed(1)}px, ${cam.y.toFixed(1)}px, 0) rotateX(${(cam.rx + breatheRx).toFixed(2)}deg) rotateY(${(cam.ry + breatheRy).toFixed(2)}deg)`,
          }}
        >
          {/* Tile 1: Hero Hardware Photo (col 1..5) */}
          <div style={{ ...tileStyle(wHero), gridColumn: 'span 5' }}>
            {config.tiles.hero.image ? (
              <Img
                src={config.tiles.hero.image}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${(1.03 + 0.05 * wHero + u * 0.04).toFixed(4)})` }}
              />
            ) : (
              <div style={{ width: '100%', height: '100%', background: `radial-gradient(circle at 30% 30%, ${skin.accentSoft}, ${skin.surface})` }} />
            )}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,10,16,0.82) 0%, transparent 56%)' }} />
            <div style={{ position: 'absolute', left: 26, bottom: 24 }}>
              <div style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 900, color: skin.accentBright }}>{config.tiles.hero.tag}</div>
              <div style={{ fontSize: 38, fontWeight: 900, color: '#F8FAFC', marginTop: 4 }}>{config.tiles.hero.title}</div>
            </div>
          </div>

          {/* Tile 2: Performance Metric + Live Bars (col 6..9) */}
          <div style={{ ...tileStyle(wPerf), gridColumn: 'span 4', padding: 30, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 900, color: skin.accentBright }}>{config.tiles.perf.tag}</div>
            <div>
              <div style={{ fontFamily: skin.fontMono, fontSize: 108, fontWeight: 900, lineHeight: 0.95, color: skin.textPrimary }}>
                {config.tiles.perf.value}
              </div>
              <div style={{ fontSize: 21, fontWeight: 700, color: skin.textSecondary, marginTop: 10 }}>{config.tiles.perf.sub}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 64 }}>
              {Array.from({ length: 14 }).map((_, i) => {
                const h = 24 + 40 * Math.abs(Math.sin(t * 2.6 + i * 0.55));
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${h.toFixed(1)}%`,
                      borderRadius: 6,
                      background: i > 8 ? skin.accentBright : skin.accentSoft,
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Tile 3: Optics Photo (col 10..12) */}
          <div style={{ ...tileStyle(0), gridColumn: 'span 3' }}>
            {config.tiles.optics.image ? (
              <Img src={config.tiles.optics.image} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${(1.04 + u * 0.04).toFixed(4)})` }} />
            ) : (
              <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${skin.surfaceElevated}, ${skin.bg})` }} />
            )}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,10,16,0.8) 0%, transparent 55%)' }} />
            <div style={{ position: 'absolute', left: 22, bottom: 22 }}>
              <div style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 900, color: skin.accentBright }}>{config.tiles.optics.tag}</div>
              <div style={{ fontSize: 30, fontWeight: 900, color: '#F8FAFC', marginTop: 4 }}>{config.tiles.optics.title}</div>
            </div>
          </div>

          {/* Tile 4: Ultra Low Latency + Live Sine Wave (col 1..4) */}
          <div style={{ ...tileStyle(0), gridColumn: 'span 4', padding: 30, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 900, color: skin.secondary }}>{config.tiles.latency.tag}</div>
            <div>
              <div style={{ fontFamily: skin.fontMono, fontSize: 84, fontWeight: 900, lineHeight: 1, color: skin.textPrimary }}>
                {config.tiles.latency.value}
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: skin.textSecondary, marginTop: 10 }}>{config.tiles.latency.sub}</div>
            </div>
            <svg viewBox="0 0 420 76" style={{ width: '100%', height: 68 }}>
              <path
                d={Array.from({ length: 36 })
                  .map((_, i) => {
                    const x = (i / 35) * 420;
                    const y = 38 + Math.sin(i * 0.42 - t * 4.2) * 22 * Math.sin((i / 35) * Math.PI);
                    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
                  })
                  .join(' ')}
                fill="none"
                stroke={skin.secondary}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Tile 5: Supercar Aero Photo (col 5..9) */}
          <div style={{ ...tileStyle(wAero), gridColumn: 'span 5' }}>
            {config.tiles.aero.image ? (
              <Img
                src={config.tiles.aero.image}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${(1.03 + 0.05 * wAero + u * 0.04).toFixed(4)})` }}
              />
            ) : (
              <div style={{ width: '100%', height: '100%', background: `radial-gradient(circle at 60% 40%, ${skin.accentSoft}, ${skin.surface})` }} />
            )}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,10,16,0.82) 0%, transparent 56%)' }} />
            <div style={{ position: 'absolute', left: 26, bottom: 24 }}>
              <div style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 900, color: skin.accentBright }}>{config.tiles.aero.tag}</div>
              <div style={{ fontSize: 38, fontWeight: 900, color: '#F8FAFC', marginTop: 4 }}>{config.tiles.aero.title}</div>
            </div>
          </div>

          {/* Tile 6: Endurance Radial Gauge (col 10..12) */}
          <div style={{ ...tileStyle(0), gridColumn: 'span 3', padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 900, color: skin.accentBright }}>{config.tiles.endurance.tag}</div>
            <svg viewBox="0 0 180 180" style={{ width: 170, height: 170 }}>
              <circle cx="90" cy="90" r="72" fill="none" stroke={skin.border} strokeWidth="12" />
              <circle
                cx="90"
                cy="90"
                r="72"
                fill="none"
                stroke={skin.accentBright}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray="452"
                strokeDashoffset={(452 * (1 - clamp(0.25 + u * 0.65, 0, 0.92))).toFixed(1)}
                transform="rotate(-90 90 90)"
              />
              <text x="90" y="99" textAnchor="middle" fill={skin.textPrimary} fontFamily={skin.fontMono} fontSize="34" fontWeight="900">
                {config.tiles.endurance.value}
              </text>
            </svg>
            <div style={{ fontSize: 19, fontWeight: 700, color: skin.textSecondary }}>{config.tiles.endurance.sub}</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
