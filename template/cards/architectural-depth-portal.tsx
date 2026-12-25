import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'ARCHITECTURAL DEPTH PORTAL · SPEED RAMP',
  kicker: 'INTRODUCING THE NEXT GENERATION',
  headline: '重塑空间秩序',
  subline: '电影级光影雕塑 · 为极致体验而生',
  heroImage: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 246,
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smoothstep = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};
const easeOutExpo = (x: number) => {
  const t = clamp(x, 0, 1);
  return t === 1 ? 1 : 1 - Math.pow(2, -8 * t);
};

// Deterministic 3D tunnel light dust
const PARTICLES = Array.from({ length: 24 }).map((_, i) => {
  const angle = (i * 137.5 * Math.PI) / 180;
  const rad = 420 + ((i * 89) % 360);
  return {
    x: Math.cos(angle) * rad,
    y: Math.sin(angle) * rad * 0.62,
    z: -240 - i * 165,
    size: 5 + (i % 4) * 3,
  };
});

export default function ArchitecturalDepthPortal({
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

  // Speed-ramp travel: fast thrilling rush through portals -> silky cinematic slow-down -> eternal slow drift
  const travel = easeOutExpo(clamp(u / 0.78, 0, 1)) * 3150 + u * 220;
  const roll = Math.sin(clamp(u / 0.62, 0, 1) * Math.PI) * 14 + Math.sin(t * 0.7) * 1.4;
  const reveal = smoothstep((u - 0.40) / 0.28);
  const textIn = smoothstep((u - 0.56) / 0.20);
  const heroBlur = (1 - reveal) * 16;

  const PORTALS = 8;
  const SPACING = 430;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
        perspective: 1100,
      }}
    >
      {/* Top Pill */}
      <div
        style={{
          position: 'absolute',
          top: 40,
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
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: skin.accentBright,
            boxShadow: `0 0 14px ${skin.accentGlow}`,
          }}
        />
        {config.eyebrow}
      </div>

      {/* 3D Portal Tunnel World */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformStyle: 'preserve-3d',
          transform: `rotateZ(${roll.toFixed(2)}deg)`,
        }}
      >
        {/* 8 Nested Architectural Light Portals */}
        {Array.from({ length: PORTALS }).map((_, i) => {
          const z = -(i + 1) * SPACING + travel;
          if (z > 980 || z < -4200) return null;
          const distFade = clamp(1 - Math.abs(z + 600) / 3400, 0, 1);
          const passFade = z > 320 ? clamp(1 - (z - 320) / 560, 0, 1) : 1;
          const op = distFade * passFade;
          const twist = (i - 3.5) * 4.5 * (1 - reveal * 0.65);

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: 1380,
                height: 780,
                borderRadius: 34,
                border: `${i === PORTALS - 1 ? 4 : 2.5}px solid ${i % 2 === 0 ? skin.accentBright : skin.borderStrong}`,
                boxShadow: `0 0 55px ${skin.accentSoft}, inset 0 0 42px ${skin.accentSoft}`,
                opacity: op,
                transform: `translateZ(${z.toFixed(1)}px) rotateZ(${twist.toFixed(2)}deg)`,
              }}
            >
              {/* Four Architectural Corner Brackets */}
              {['top:18px;left:18px', 'top:18px;right:18px', 'bottom:18px;left:18px', 'bottom:18px;right:18px'].map((pos, k) => {
                const isTop = pos.includes('top');
                const isLeft = pos.includes('left');
                return (
                  <div
                    key={k}
                    style={{
                      position: 'absolute',
                      top: isTop ? 20 : undefined,
                      bottom: !isTop ? 20 : undefined,
                      left: isLeft ? 20 : undefined,
                      right: !isLeft ? 20 : undefined,
                      width: 34,
                      height: 34,
                      borderTop: isTop ? `3px solid ${skin.accentBright}` : 'none',
                      borderBottom: !isTop ? `3px solid ${skin.accentBright}` : 'none',
                      borderLeft: isLeft ? `3px solid ${skin.accentBright}` : 'none',
                      borderRight: !isLeft ? `3px solid ${skin.accentBright}` : 'none',
                    }}
                  />
                );
              })}
            </div>
          );
        })}

        {/* Flying 3D Light Dust Particles */}
        {PARTICLES.map((p, i) => {
          const z = p.z + travel * 1.15;
          if (z > 900 || z < -3800) return null;
          const op = clamp(1 - Math.abs(z + 400) / 2800, 0, 1) * (z > 400 ? clamp(1 - (z - 400) / 480, 0, 1) : 1);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: p.size,
                height: p.size,
                borderRadius: '50%',
                backgroundColor: i % 3 === 0 ? '#FFFFFF' : skin.accentBright,
                boxShadow: `0 0 14px ${skin.accentGlow}`,
                opacity: op * 0.85,
                transform: `translate3d(${p.x.toFixed(1)}px, ${(p.y + Math.sin(t * 1.6 + i) * 14).toFixed(1)}px, ${z.toFixed(1)}px)`,
              }}
            />
          );
        })}

        {/* Final Reveal Hero Stage Behind the Last Portal */}
        <div
          style={{
            position: 'absolute',
            width: 1520,
            height: 820,
            borderRadius: 32,
            overflow: 'hidden',
            border: `3px solid ${skin.accentBright}`,
            boxShadow: `0 40px 120px rgba(0,0,0,${skin.isLight ? '0.24' : '0.72'}), 0 0 ${(72 * reveal).toFixed(1)}px ${skin.accentGlow}`,
            opacity: clamp(0.15 + reveal * 0.85, 0, 1),
            filter: `blur(${heroBlur.toFixed(2)}px) brightness(${(0.55 + 0.45 * reveal).toFixed(3)})`,
            transform: `translateZ(${(-3560 + travel).toFixed(1)}px) scale(${(0.92 + 0.08 * reveal + u * 0.04).toFixed(4)})`,
          }}
        >
          {config.heroImage ? (
            <Img
              src={config.heroImage}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${(1.02 + u * 0.06).toFixed(4)})`,
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                background: `radial-gradient(circle at 50% 42%, ${skin.accentSoft}, ${skin.bg} 72%)`,
              }}
            />
          )}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(7,10,16,0.86) 0%, rgba(7,10,16,0.22) 48%, transparent 100%)' }} />

          {/* Centered Monumental Title Reveal */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 66,
              textAlign: 'center',
              opacity: textIn,
              transform: `translateY(${((1 - textIn) * 32).toFixed(1)}px)`,
            }}
          >
            <div
              style={{
                fontFamily: skin.fontMono,
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: '0.26em',
                color: skin.accentBright,
              }}
            >
              {config.kicker}
            </div>
            <div
              style={{
                fontSize: 88,
                fontWeight: 900,
                letterSpacing: '0.06em',
                color: '#F8FAFC',
                marginTop: 10,
                textShadow: `0 12px 44px rgba(0,0,0,0.65), 0 0 36px ${skin.accentGlow}`,
              }}
            >
              {config.headline}
            </div>
            <div style={{ fontSize: 26, fontWeight: 600, color: '#CBD5E1', marginTop: 12 }}>
              {config.subline}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
