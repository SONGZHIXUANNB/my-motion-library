import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  kicker: 'NEXT ERA',
  headline: 'BREAKTHROUGH',
  subline: '电影级商业质感 · 重塑表达边界',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 60,
};

export default function LaserSlashHeadline({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const beamX = interpolate(frame, [0, 14], [-18, 118], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const beamOp = interpolate(frame, [0, 4, 13, 20], [0, 1, 0.9, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pop = spring({ frame: frame - 3, fps, config: { damping: 14, stiffness: 260, mass: 0.7 } });
  const subPop = spring({ frame: frame - 10, fps, config: { damping: 18, stiffness: 220 } });
  const lineW = interpolate(frame, [6, 20], [0, 580], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exitP = interpolate(frame, [48, 59], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const sparks = [
    { dx: -120, dy: -38, size: 7, delay: 2 },
    { dx: -48, dy: 28, size: 5, delay: 4 },
    { dx: 24, dy: -50, size: 8, delay: 5 },
    { dx: 92, dy: 34, size: 6, delay: 6 },
    { dx: 168, dy: -26, size: 6, delay: 7 },
    { dx: -180, dy: 42, size: 6, delay: 3 },
  ];

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 1 - exitP,
        transform: `translateY(${-exitP * 24}px)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: `${beamX - 26}%`,
          top: '48%',
          width: '46%',
          height: 8,
          background: `linear-gradient(90deg, transparent, ${skin.accent}, #FFFFFF, ${skin.accent}, transparent)`,
          boxShadow: `0 0 42px 10px ${skin.accentGlow}`,
          transform: 'rotate(-3.5deg)',
          opacity: beamOp,
        }}
      />

      {sparks.map((sp, i) => {
        const t = interpolate(frame, [sp.delay, sp.delay + 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const op = interpolate(t, [0, 0.2, 1], [0, 1, 0]);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `calc(50% + ${sp.dx * (1 + t * 1.4)}px)`,
              top: `calc(48% + ${sp.dy * (1 + t * 1.5)}px)`,
              width: sp.size * 2.5,
              height: 3,
              borderRadius: 2,
              backgroundColor: i % 2 === 0 ? skin.accentBright : skin.accent,
              boxShadow: `0 0 12px ${skin.accent}`,
              transform: `rotate(${sp.dy > 0 ? 16 : -16}deg)`,
              opacity: op,
            }}
          />
        );
      })}

      <div
        style={{
          fontFamily: skin.fontMono,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: '0.32em',
          color: skin.accent,
          backgroundColor: skin.surfaceGlass,
          border: `1px solid ${skin.borderStrong}`,
          padding: '8px 24px',
          borderRadius: 6,
          marginBottom: 16,
          transform: `translateY(${(1 - pop) * 20}px)`,
          opacity: pop,
        }}
      >
        {config.kicker}
      </div>

      <div
        style={{
          fontSize: 146,
          fontWeight: 900,
          fontStyle: 'italic',
          letterSpacing: '0.04em',
          lineHeight: 0.96,
          color: skin.textPrimary,
          textShadow: `0 12px 42px rgba(0,0,0,0.45), 0 0 34px ${skin.accentGlow}`,
          transform: `scale(${0.84 + pop * 0.16}) skewX(-4deg)`,
          opacity: pop,
        }}
      >
        {config.headline}
      </div>

      <div
        style={{
          width: lineW,
          height: 5,
          marginTop: 16,
          borderRadius: 3,
          background: `linear-gradient(90deg, transparent, ${skin.accent}, ${skin.accentBright}, ${skin.accent}, transparent)`,
          boxShadow: `0 0 22px ${skin.accentGlow}`,
        }}
      />

      <div
        style={{
          marginTop: 22,
          fontSize: 38,
          fontWeight: 800,
          letterSpacing: '0.14em',
          color: skin.textSecondary,
          transform: `translateY(${(1 - subPop) * 16}px)`,
          opacity: subPop,
        }}
      >
        {config.subline}
      </div>
    </AbsoluteFill>
  );
}
