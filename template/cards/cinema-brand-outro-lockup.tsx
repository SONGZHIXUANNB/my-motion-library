import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  brandMark: 'A',
  brandName: 'APEX STUDIO',
  tagline: '以电影秩序，重塑每一秒商业表达',
  ctaPills: ['✦ 关注解锁更多干货', '↗ 探索完整方案', '2026 CINEMA EDITION'],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 144,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function CinemaBrandOutroLockup({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const skin = getSkin(skinId);

  const t = frame / fps;
  const u = clamp01(frame / Math.max(1, durationInFrames - 1));

  const convergeP = easeInOutQuart(u / 0.24);
  const logoP = easeOutCubic((u - 0.14) / 0.22);
  const rippleP = clamp01((u - 0.20) / 0.34);
  const nameP = easeOutCubic((u - 0.26) / 0.26);
  const tagP = easeOutCubic((u - 0.40) / 0.22);
  const camScale = 0.98 + u * 0.055;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 72px 72px, 72px 72px',
        fontFamily: skin.fontSans,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Warm Central Breathing Aura */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '46%',
          width: 980,
          height: 540,
          marginLeft: -490,
          marginTop: -270,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.accentGlow} 0%, transparent 66%)`,
          opacity: (skin.isLight ? 0.16 : 0.30) * logoP * (0.92 + Math.sin(t * 2.0) * 0.08),
          pointerEvents: 'none',
        }}
      />

      {/* Converging Horizontal Anamorphic Shimmer Filament */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '36%',
          width: `${(1440 - convergeP * 760).toFixed(0)}px`,
          height: 2,
          transform: 'translateX(-50%)',
          background: `linear-gradient(90deg, transparent, ${skin.accentBright} 35%, #FFFFFF 50%, ${skin.accentBright} 65%, transparent)`,
          opacity: convergeP * (0.85 - u * 0.35),
          pointerEvents: 'none',
        }}
      />

      {/* Center Lockup */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          transform: `scale(${camScale.toFixed(4)})`,
        }}
      >
        {/* Sculpted Geometric Prism Emblem + Ignition Ripple */}
        <div style={{ position: 'relative', width: 124, height: 124, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {rippleP > 0 && rippleP < 1 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 32,
                border: `2.5px solid ${skin.accentBright}`,
                opacity: (1 - rippleP) * 0.78,
                transform: `rotate(45deg) scale(${(1 + rippleP * 0.95).toFixed(3)})`,
              }}
            />
          )}
          <div
            style={{
              width: 102,
              height: 102,
              borderRadius: 26,
              background: `linear-gradient(135deg, ${skin.accentBright}, ${skin.accent})`,
              boxShadow: `0 20px 54px ${skin.accentGlow}, inset 0 2px 4px rgba(255,255,255,0.55)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: logoP,
              transform: `rotate(${(45 - logoP * 45).toFixed(2)}deg) scale(${(0.72 + logoP * 0.28).toFixed(4)})`,
            }}
          >
            <span style={{ fontFamily: skin.fontMono, fontSize: 52, fontWeight: 900, color: skin.accentContrastText }}>
              {config.brandMark}
            </span>
          </div>
        </div>

        {/* Brand Wordmark */}
        <div
          style={{
            marginTop: 34,
            fontFamily: skin.fontMono,
            fontSize: 82,
            fontWeight: 900,
            color: skin.textPrimary,
            letterSpacing: `${(0.32 - nameP * 0.14).toFixed(3)}em`,
            opacity: nameP,
            transform: `translateY(${((1 - nameP) * 26).toFixed(1)}px)`,
          }}
        >
          {config.brandName}
        </div>

        {/* Tagline */}
        <div
          style={{
            marginTop: 18,
            fontSize: 30,
            fontWeight: 700,
            color: skin.textSecondary,
            letterSpacing: '0.12em',
            opacity: tagP,
            transform: `translateY(${((1 - tagP) * 18).toFixed(1)}px)`,
          }}
        >
          {config.tagline}
        </div>

        {/* 3 Staggered CTA / Edition Pills */}
        <div style={{ display: 'flex', gap: 18, marginTop: 48 }}>
          {config.ctaPills.map((pill, pi) => {
            const pp = easeOutCubic((u - 0.50 - pi * 0.06) / 0.18);
            const isPrimary = pi === 0;
            return (
              <span
                key={pill}
                style={{
                  padding: '12px 26px',
                  borderRadius: 999,
                  backgroundColor: isPrimary ? skin.accent : skin.surfaceGlass,
                  border: `1.5px solid ${isPrimary ? skin.accent : skin.borderStrong}`,
                  color: isPrimary ? skin.accentContrastText : skin.textPrimary,
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  opacity: pp,
                  transform: `translateY(${((1 - pp) * 18).toFixed(1)}px)`,
                }}
              >
                {pill}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}
