import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: '1.85× OPTICAL LOUPE · MACRO INSPECTION',
  image: '',
  stops: [
    { title: '精密镁合金机身倒角', desc: '1.85× 光学镜片实时检视哑光金属拉丝质感' },
    { title: '多层纳米抗反射光学镀膜', desc: '捕捉镜片边缘琥珀金与冷青双色高光色散' },
    { title: '暗场明暗对比与焦外过渡', desc: '黑曜石底座微弱镜面反射 · 商业棚拍级锐度' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 252,
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeInOutQuart = (x: number) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
};
const lerp = (a: number, b: number, w: number) => a + (b - a) * w;

export default function PhotoLoupeInspection({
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

  // Normalized 3-stop damped tour + continuous gentle breathing orbit
  const m1 = easeInOutQuart(clamp((u - 0.28) / 0.16, 0, 1));
  const m2 = easeInOutQuart(clamp((u - 0.6) / 0.16, 0, 1));

  // Base photo rect: left=112, top=96, width=1696, height=900
  const baseL = 112;
  const baseT = 96;
  const baseW = 1696;
  const baseH = 900;
  let lx = lerp(680, 990, m1);
  let ly = lerp(540, 450, m1);
  lx = lerp(lx, 1290, m2) + Math.sin(t * 1.25) * 24;
  ly = lerp(ly, 590, m2) + Math.cos(t * 1.05) * 18;
  const r = 200;
  const zoom = 1.85 + Math.sin(t * 1.1) * 0.06;
  const innerX = r - (lx - baseL) * zoom;
  const innerY = r - (ly - baseT) * zoom;

  const stopIdx = u < 0.35 ? 0 : u < 0.68 ? 1 : 2;
  const curStop = config.stops[stopIdx] ?? config.stops[0];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: 36, left: 112, fontFamily: skin.fontMono, fontSize: 18, fontWeight: 900, letterSpacing: '0.16em', color: skin.accentBright }}>
        {config.eyebrow}
      </div>

      {/* Base Photo Frame */}
      <div
        style={{
          position: 'absolute',
          left: baseL,
          top: baseT,
          width: baseW,
          height: baseH,
          borderRadius: 34,
          overflow: 'hidden',
          border: `3px solid ${skin.borderStrong}`,
          backgroundColor: skin.surfaceElevated,
          boxShadow: '0 36px 96px rgba(0,0,0,0.55)',
        }}
      >
        {config.image && (
          <Img src={config.image} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.76) contrast(1.06)' }} />
        )}
      </div>

      {/* 1.85x Magnifier Loupe */}
      <div
        style={{
          position: 'absolute',
          left: lx - r,
          top: ly - r,
          width: r * 2,
          height: r * 2,
          borderRadius: 999,
          overflow: 'hidden',
          border: `5px solid ${skin.accentBright}`,
          boxShadow: `0 28px 72px rgba(0,0,0,0.68), 0 0 42px ${skin.accentGlow}`,
          backgroundColor: skin.surface,
        }}
      >
        {config.image && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: baseW,
              height: baseH,
              transformOrigin: 'top left',
              transform: `translate(${innerX.toFixed(1)}px, ${innerY.toFixed(1)}px) scale(${zoom})`,
            }}
          >
            <Img src={config.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
        <div style={{ position: 'absolute', left: '50%', top: '18%', bottom: '18%', width: 2, backgroundColor: 'rgba(255,255,255,0.45)' }} />
        <div style={{ position: 'absolute', top: '50%', left: '18%', right: '18%', height: 2, backgroundColor: 'rgba(255,255,255,0.45)' }} />
      </div>

      {/* Bottom-Right Live Callout Card */}
      <div
        style={{
          position: 'absolute',
          right: 148,
          bottom: 120,
          padding: '24px 34px',
          borderRadius: 24,
          backgroundColor: skin.surfaceGlass,
          border: `2.5px solid ${skin.accentBright}`,
          minWidth: 480,
          boxShadow: '0 22px 54px rgba(0,0,0,0.5)',
        }}
      >
        <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 900, color: skin.accentBright, marginBottom: 8 }}>
          STOP 0{stopIdx + 1} / 03 · 1.85× ZOOM
        </div>
        <div style={{ fontSize: 32, fontWeight: 900, color: skin.textPrimary, marginBottom: 6 }}>
          {curStop.title}
        </div>
        <div style={{ fontSize: 20, fontWeight: 600, color: skin.textSecondary }}>
          {curStop.desc}
        </div>
      </div>
    </AbsoluteFill>
  );
}
