import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'IMAX FILMSTRIP WALL · PARALLAX SPOTLIGHT',
  featured: [
    { index: 'FRAME 01', title: '极速流光超跑', tag: 'CONCEPT GT · FILM', image: '' },
    { index: 'FRAME 02', title: '航空钛金雕塑', tag: 'TITANIUM · MACRO', image: '' },
  ],
  galleryImages: ['', '', '', '', '', ''],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 258,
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

export default function CinemaFilmstripParallaxWall({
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
  const w1 = band(u, 0.12, 0.22, 0.40, 0.48);
  const w2 = band(u, 0.50, 0.60, 0.76, 0.85);
  const anyFocus = Math.max(w1, w2);

  // Middle rail smoothly shifts from Featured #0 to Featured #1
  const shiftPhase = easeInOutCubic(clamp((u - 0.43) / 0.16, 0, 1));
  const midX = 160 - shiftPhase * 760;
  const topX = -120 - u * 420;
  const botX = -460 + u * 420;

  const camZ = -180 * (1 - intro) + anyFocus * 310 + u * 44 + Math.sin(t * 0.95) * 14;
  const camRotY = (-12 * (1 - 0.72 * anyFocus)) + Math.sin(t * 0.65) * 2.0;
  const camRotX = (6 * (1 - 0.7 * anyFocus)) + Math.cos(t * 0.55) * 1.2;

  const renderTile = (src: string, idx: number, highlightW = 0, label?: string) => (
    <div
      key={idx}
      style={{
        position: 'relative',
        width: 700,
        height: 360,
        flexShrink: 0,
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: skin.surfaceElevated,
        border: `2.5px solid ${highlightW > 0.4 ? skin.accentBright : skin.border}`,
        boxShadow: `0 24px 64px rgba(0,0,0,${skin.isLight ? '0.16' : '0.56'})`,
        transform: `translateZ(${(highlightW * 120).toFixed(1)}px) scale(${(1 + highlightW * 0.14).toFixed(4)})`,
      }}
    >
      {src ? (
        <Img
          src={src}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${(1.03 + 0.05 * highlightW + u * 0.03).toFixed(4)})` }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: `radial-gradient(circle at ${28 + (idx % 3) * 24}% 35%, ${skin.accentSoft}, ${skin.bg})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: skin.fontMono,
            fontSize: 72,
            fontWeight: 900,
            color: skin.borderStrong,
          }}
        >
          {label || `0${idx + 1}`}
        </div>
      )}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: '#05070C', opacity: (1 - highlightW) * (0.28 + anyFocus * 0.42) }} />
    </div>
  );

  const midImgs = [
    config.galleryImages[0] || '',
    config.featured[0]?.image || config.galleryImages[4] || '',
    config.featured[1]?.image || config.galleryImages[5] || '',
    config.galleryImages[2] || '',
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
        perspective: 1850,
      }}
    >
      {/* Top Pill */}
      <div
        style={{
          position: 'absolute',
          top: 38,
          left: 68,
          zIndex: 40,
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

      {/* 3-Track 3D Filmstrip Wall */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 34,
          transformStyle: 'preserve-3d',
          opacity: 0.25 + 0.75 * intro,
          transform: `translate3d(0, 0, ${camZ.toFixed(1)}px) rotateY(${camRotY.toFixed(2)}deg) rotateX(${camRotX.toFixed(2)}deg)`,
        }}
      >
        {/* Top Ambient Strip */}
        <div style={{ display: 'flex', gap: 36, transform: `translate3d(${topX.toFixed(1)}px, 0, -90px)`, opacity: 0.72 - anyFocus * 0.34 }}>
          {[0, 1, 2, 3, 4].map((i) => renderTile(config.galleryImages[i % config.galleryImages.length] || '', i, 0))}
        </div>

        {/* Center Hero Featured Strip */}
        <div style={{ display: 'flex', gap: 60, transformStyle: 'preserve-3d', transform: `translate3d(${midX.toFixed(1)}px, 0, 0)` }}>
          {midImgs.map((src, i) => renderTile(src, i, i === 1 ? w1 : i === 2 ? w2 : 0, i === 1 ? 'F01' : i === 2 ? 'F02' : undefined))}
        </div>

        {/* Bottom Ambient Strip */}
        <div style={{ display: 'flex', gap: 36, transform: `translate3d(${botX.toFixed(1)}px, 0, -90px)`, opacity: 0.72 - anyFocus * 0.34 }}>
          {[3, 4, 5, 0, 1].map((i, k) => renderTile(config.galleryImages[i % config.galleryImages.length] || '', k, 0))}
        </div>
      </div>

      {/* Non-overlapping Featured Caption Badges */}
      {[w1, w2].map((w, idx) => {
        const item = config.featured[idx];
        if (!item || w <= 0.01) return null;
        return (
          <div
            key={item.index}
            style={{
              position: 'absolute',
              left: '50%',
              bottom: 64,
              zIndex: 45,
              padding: '20px 34px',
              borderRadius: 22,
              backgroundColor: 'rgba(9, 12, 18, 0.84)',
              border: `1.5px solid ${skin.borderStrong}`,
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              opacity: w,
              transform: `translate3d(-50%, ${((1 - w) * 20).toFixed(1)}px, 0)`,
            }}
          >
            <span style={{ padding: '6px 16px', borderRadius: 999, backgroundColor: skin.accent, color: skin.accentContrastText, fontFamily: skin.fontMono, fontSize: 18, fontWeight: 900 }}>
              {item.index}
            </span>
            <span style={{ fontSize: 38, fontWeight: 900, color: '#F8FAFC' }}>{item.title}</span>
            <span style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, color: '#CBD5E1' }}>{item.tag}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
