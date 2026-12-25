import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'GRAVITY SINGULARITY · 3D PARTICLE MORPH',
  kicker: 'COMPUTE BREAKTHROUGH',
  heroNumber: '100×',
  headline: '重塑算力奇点',
  subline: '520 节点并行协同 · 毫秒级实时聚变渲染',
  badges: ['ZERO BOTTLENECK', 'REAL-TIME 3D', 'NEXT-GEN CORE'],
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
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const easeInOutCubic = (x: number) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

interface ParticleSeed {
  // Phase 1: Nebula spiral galaxy
  nX: number;
  nY: number;
  nZ: number;
  // Phase 2: 3D Sculptural Torus
  tX: number;
  tY: number;
  tZ: number;
  // Phase 3: Wide Outer Framing Halo Ring
  hX: number;
  hY: number;
  hZ: number;
  size: number;
  isSec: boolean;
  phase: number;
}

const COUNT = 360;
const SEEDS: ParticleSeed[] = Array.from({ length: COUNT }).map((_, i) => {
  const frac = i / COUNT;
  // Deterministic spiral galaxy distribution
  const arm = (i % 3) * ((Math.PI * 2) / 3);
  const gR = 140 + Math.pow(frac, 0.72) * 760;
  const gAng = arm + frac * Math.PI * 7.5;
  const gY = Math.sin(i * 1.9) * (95 + frac * 150);

  // Sculptural 3D Torus (major R = 250, minor r = 92)
  const uAng = frac * Math.PI * 2 * 13;
  const vAng = frac * Math.PI * 2;
  const R = 245;
  const r = 92;
  const tX = (R + r * Math.cos(uAng)) * Math.cos(vAng);
  const tY = r * Math.sin(uAng);
  const tZ = (R + r * Math.cos(uAng)) * Math.sin(vAng);

  // Wide Halo Ring framing the monumental hero number
  const hAng = frac * Math.PI * 2 + Math.sin(i * 0.7) * 0.12;
  const hRad = 540 + (i % 7) * 32;
  const hX = Math.cos(hAng) * hRad;
  const hY = Math.sin(hAng) * hRad * 0.62;
  const hZ = Math.cos(i * 1.3) * 160;

  return {
    nX: Math.cos(gAng) * gR,
    nY: gY,
    nZ: Math.sin(gAng) * gR,
    tX,
    tY,
    tZ,
    hX,
    hY,
    hZ,
    size: 2.2 + (i % 5) * 0.9,
    isSec: i % 4 === 0,
    phase: i * 0.37,
  };
});

export default function GravityVortexParticleMorph({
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
  const toTorus = easeInOutCubic(clamp((u - 0.16) / 0.24, 0, 1));
  const toHalo = easeInOutCubic(clamp((u - 0.50) / 0.24, 0, 1));
  const shockwave = clamp((u - 0.38) / 0.24, 0, 1);
  const heroIn = smoothstep((u - 0.54) / 0.18);

  const yaw = t * 0.42 + toTorus * 1.2 + toHalo * 0.6;
  const pitch = 0.48 * (1 - toHalo * 0.78) + Math.sin(t * 0.55) * 0.08;
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  // Project and depth-sort particles
  const projected = SEEDS.map((p) => {
    const x1 = p.nX + (p.tX - p.nX) * toTorus;
    const y1 = p.nY + (p.tY - p.nY) * toTorus;
    const z1 = p.nZ + (p.tZ - p.nZ) * toTorus;

    // Subtle vortex swirl offset during morph transitions
    const swirl = Math.sin(toTorus * Math.PI) * 0.75 + Math.sin(toHalo * Math.PI) * 0.55;
    let x = x1 + (p.hX - x1) * toHalo;
    let y = y1 + (p.hY - y1) * toHalo;
    let z = z1 + (p.hZ - z1) * toHalo;

    const cs = Math.cos(swirl);
    const ss = Math.sin(swirl);
    const sx0 = x * cs - z * ss;
    const sz0 = x * ss + z * cs;
    x = sx0;
    z = sz0;

    // Gentle living orbital drift
    y += Math.sin(t * 1.5 + p.phase) * 10;

    const rx = x * cy + z * sy;
    const rz = -x * sy + z * cy;
    const ry = y * cp - rz * sp;
    const pz = y * sp + rz * cp;
    const persp = 1280 / (1280 - pz * 0.65);

    return {
      sx: 960 + rx * persp,
      sy: 540 + ry * persp,
      r: p.size * persp,
      depth: clamp((pz + 650) / 1300, 0.15, 1),
      isSec: p.isSec,
    };
  });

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
      {/* Top Pill */}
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

      {/* 3D Particle Sculpture SVG */}
      <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, opacity: 0.25 + 0.75 * intro }}>
        <defs>
          <radialGradient id="corePulse" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={skin.accentBright} stopOpacity="0.48" />
            <stop offset="55%" stopColor={skin.accentGlow} stopOpacity="0.16" />
            <stop offset="100%" stopColor={skin.accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Central Singularity Core Aura */}
        <circle cx="960" cy="540" r={190 + toTorus * 160 + toHalo * 120} fill="url(#corePulse)" opacity={skin.isLight ? 0.45 : 0.85} />

        {/* Dual Gravitational Shockwave Rings */}
        {shockwave > 0 && shockwave < 1 && (
          <g>
            <circle
              cx="960"
              cy="540"
              r={120 + easeOutCubic(shockwave) * 620}
              fill="none"
              stroke={skin.accentBright}
              strokeWidth="4"
              opacity={(1 - shockwave) * 0.85}
            />
            <circle
              cx="960"
              cy="540"
              r={80 + easeOutCubic(clamp((shockwave - 0.12) / 0.88, 0, 1)) * 540}
              fill="none"
              stroke={skin.secondary}
              strokeWidth="2.5"
              strokeDasharray="10 12"
              opacity={(1 - shockwave) * 0.7}
            />
          </g>
        )}

        {/* Framing Orbital Ring behind Hero Reveal */}
        {heroIn > 0.01 && (
          <ellipse
            cx="960"
            cy="540"
            rx={560 + u * 28}
            ry={330 + u * 16}
            fill="none"
            stroke={skin.borderStrong}
            strokeWidth="2"
            strokeDasharray="8 12"
            opacity={heroIn * 0.55}
            transform={`rotate(${(t * 4).toFixed(2)} 960 540)`}
          />
        )}

        {/* 360 Projected 3D Particles */}
        {projected.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.sx}
            cy={pt.sy}
            r={pt.r}
            fill={pt.isSec ? skin.secondary : pt.depth > 0.72 ? (skin.isLight ? skin.accent : '#FFFFFF') : skin.accentBright}
            opacity={pt.depth * (skin.isLight ? 0.82 : 0.92)}
          />
        ))}
      </svg>

      {/* Center Monumental Singularity Reveal */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          zIndex: 20,
          opacity: heroIn,
          transform: `scale(${(0.84 + 0.16 * heroIn + u * 0.03).toFixed(4)})`,
        }}
      >
        <div
          style={{
            fontFamily: skin.fontMono,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: '0.28em',
            color: skin.accentBright,
          }}
        >
          {config.kicker}
        </div>
        <div
          style={{
            fontFamily: skin.fontMono,
            fontSize: 206,
            fontWeight: 900,
            lineHeight: 0.96,
            color: skin.textPrimary,
            textShadow: skin.isLight ? '0 14px 36px rgba(37,99,235,0.18)' : `0 18px 64px ${skin.accentGlow}`,
            marginTop: 8,
          }}
        >
          {config.heroNumber}
        </div>
        <div style={{ fontSize: 64, fontWeight: 900, color: skin.textPrimary, marginTop: 10 }}>{config.headline}</div>
        <div style={{ fontSize: 26, fontWeight: 600, color: skin.textSecondary, marginTop: 14 }}>{config.subline}</div>

        <div style={{ display: 'flex', gap: 18, marginTop: 34 }}>
          {config.badges.map((b, idx) => {
            const bIn = smoothstep((u - (0.66 + idx * 0.06)) / 0.10);
            return (
              <span
                key={b}
                style={{
                  padding: '9px 22px',
                  borderRadius: 999,
                  backgroundColor: skin.surfaceGlass,
                  border: `1.5px solid ${skin.borderStrong}`,
                  fontFamily: skin.fontMono,
                  fontSize: 17,
                  fontWeight: 900,
                  color: skin.accentBright,
                  opacity: bIn,
                  transform: `translate3d(0, ${((1 - bIn) * 16).toFixed(1)}px, 0)`,
                }}
              >
                {b}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}
