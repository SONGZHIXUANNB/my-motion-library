import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'KINETIC SPATIAL TYPOGRAPHY · 3D RIBBON',
  topMarquee: 'PRECISION · ARCHITECTURE · INNOVATION · FORM · LIGHT · ',
  bottomMarquee: 'ENGINEERED FOR TOMORROW · BEYOND BOUNDARIES · PURE CRAFT · ',
  slides: [
    { index: '01', main: 'DESIGN BEYOND', zh: '突破既定边界的美学重构' },
    { index: '02', main: 'SPEED REDEFINED', zh: '毫秒级响应的次世代效能' },
    { index: '03', main: 'FUTURE IS NOW', zh: '此刻即见未来的商业范式' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 234,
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

function getSlidePos(u: number): number {
  const segs: [number, number][] = [
    [0.28, 0.42],
    [0.62, 0.76],
  ];
  let p = 0;
  for (const [s, e] of segs) {
    if (u >= e) p += 1;
    else if (u > s) p += easeInOutCubic((u - s) / (e - s));
  }
  return p;
}

export default function KineticTypographyRibbon3d({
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
  const pos = getSlidePos(u);
  const nearest = clamp(Math.round(pos), 0, 2);

  const camZ = -110 * (1 - intro) + u * 64 + Math.sin(t * 1.1) * 14;
  const camRotY = Math.sin(t * 0.72) * 3.2;
  const camRotX = Math.cos(t * 0.62) * 1.8;

  const topShift = -u * 760;
  const botShift = -540 + u * 760;
  const sheenX = ((u * 2.6) % 1) * 1800 - 300;

  // Non-overlapping Chinese subtitle weights
  const w0 = 1 - smoothstep((u - 0.27) / 0.06);
  const w1 = smoothstep((u - 0.35) / 0.06) * (1 - smoothstep((u - 0.61) / 0.06));
  const w2 = smoothstep((u - 0.69) / 0.06);
  const zhWeights = [w0, w1, w2];

  const strokeColor = skin.isLight ? 'rgba(15, 23, 42, 0.15)' : 'rgba(248, 250, 252, 0.14)';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
        perspective: 1900,
      }}
    >
      {/* Top HUD */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 72,
          right: 72,
          zIndex: 30,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: intro,
        }}
      >
        <div
          style={{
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
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: skin.accentBright, boxShadow: `0 0 12px ${skin.accentGlow}` }} />
          {config.eyebrow}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {config.slides.map((s, idx) => (
            <span
              key={s.index}
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                fontFamily: skin.fontMono,
                fontSize: 15,
                fontWeight: 900,
                backgroundColor: idx === nearest ? skin.accent : skin.surfaceGlass,
                color: idx === nearest ? skin.accentContrastText : skin.textMuted,
                border: `1px solid ${idx === nearest ? skin.accentBright : skin.border}`,
              }}
            >
              {s.index}
            </span>
          ))}
        </div>
      </div>

      {/* 3D Kinetic Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformStyle: 'preserve-3d',
          opacity: 0.25 + 0.75 * intro,
          transform: `translate3d(0, 0, ${camZ.toFixed(1)}px) rotateY(${camRotY.toFixed(2)}deg) rotateX(${camRotX.toFixed(2)}deg)`,
        }}
      >
        {/* Background Upper Angled Outline Ribbon */}
        <div
          style={{
            position: 'absolute',
            top: 155,
            left: -400,
            whiteSpace: 'nowrap',
            fontFamily: skin.fontMono,
            fontSize: 150,
            fontWeight: 900,
            letterSpacing: '0.06em',
            color: 'transparent',
            WebkitTextStroke: `2.5px ${strokeColor}`,
            transform: `translate3d(${topShift.toFixed(1)}px, 0, -240px) rotateZ(-5.5deg)`,
          }}
        >
          {config.topMarquee.repeat(3)}
        </div>

        {/* Background Lower Angled Outline Ribbon */}
        <div
          style={{
            position: 'absolute',
            bottom: 135,
            left: -400,
            whiteSpace: 'nowrap',
            fontFamily: skin.fontMono,
            fontSize: 150,
            fontWeight: 900,
            letterSpacing: '0.06em',
            color: 'transparent',
            WebkitTextStroke: `2.5px ${strokeColor}`,
            transform: `translate3d(${botShift.toFixed(1)}px, 0, -240px) rotateZ(5.5deg)`,
          }}
        >
          {config.bottomMarquee.repeat(3)}
        </div>

        {/* Center Hero 3D Tumbling Typography Ribbon */}
        <div
          style={{
            position: 'relative',
            width: 1540,
            height: 280,
            borderRadius: 32,
            backgroundColor: skin.surfaceGlass,
            border: `2.5px solid ${skin.borderStrong}`,
            boxShadow: `0 36px 96px rgba(0,0,0,${skin.isLight ? '0.14' : '0.62'}), 0 0 56px ${skin.accentSoft}`,
            overflow: 'hidden',
            perspective: 1100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Ambient Diagonal Metallic Sheen */}
          <div
            style={{
              position: 'absolute',
              top: '-30%',
              bottom: '-30%',
              width: 340,
              background: `linear-gradient(108deg, transparent, rgba(255,255,255,${skin.isLight ? '0.45' : '0.13'}), transparent)`,
              transform: `translate3d(${sheenX.toFixed(1)}px, 0, 0)`,
              pointerEvents: 'none',
            }}
          />

          {config.slides.map((sl, idx) => {
            const delta = idx - pos; // 0 when centered, -1 exited up, +1 incoming below
            const absD = Math.abs(delta);
            if (absD > 1.05) return null;
            const op = smoothstep(1 - absD);
            const rotX = -delta * 78;
            const ty = delta * 135;
            const sc = 0.86 + 0.14 * op;

            return (
              <div
                key={sl.index}
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: op,
                  transform: `translate3d(0, ${ty.toFixed(1)}px, 0) rotateX(${rotX.toFixed(2)}deg) scale(${sc.toFixed(4)})`,
                }}
              >
                <span
                  style={{
                    fontFamily: skin.fontMono,
                    fontSize: 124,
                    fontWeight: 900,
                    letterSpacing: '0.07em',
                    color: idx === 1 ? skin.accentBright : skin.textPrimary,
                  }}
                >
                  {sl.main}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Non-overlapping Bottom Chinese Statement */}
      {config.slides.map((sl, idx) => {
        const w = zhWeights[idx];
        if (w <= 0.01) return null;
        return (
          <div
            key={sl.index}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 124,
              textAlign: 'center',
              zIndex: 30,
              opacity: w * intro,
              transform: `translate3d(0, ${((1 - w) * 20).toFixed(1)}px, 0)`,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                padding: '14px 36px',
                borderRadius: 999,
                backgroundColor: skin.surfaceGlass,
                border: `1.5px solid ${skin.borderStrong}`,
                fontSize: 34,
                fontWeight: 900,
                letterSpacing: '0.08em',
                color: skin.textPrimary,
              }}
            >
              {sl.zh}
            </span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
