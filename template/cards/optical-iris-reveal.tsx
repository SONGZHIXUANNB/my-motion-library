import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  badgeTag: 'ANTI-REFLECTION SCANNING',
  badgeTitle: 'HIGH-REFLECTIVE BREAKTHROUGH',
  centerCaption: 'OPTICAL MACRO DETAIL VIEW',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 78,
};

export default function OpticalIrisReveal({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const skin = getSkin(skinId);

  const irisIn = interpolate(t, [0.22, 0.78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const radiusPct = irisIn * 84;
  const ringOp = interpolate(irisIn, [0.02, 0.25, 0.84, 1], [0, 0.9, 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const innerScale = interpolate(irisIn, [0, 1], [1.14, 1.0]) + Math.max(0, t - 0.78) * 0.015;
  const badgePop =
    t >= 0.76
      ? spring({ frame: frame - Math.round(0.76 * fps), fps, config: { damping: 18, stiffness: 210, mass: 0.8 } })
      : 0;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: skin.bg, fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {/* Previous scene muted slate backdrop */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${skin.surface} 0%, ${skin.bg} 80%)`,
          alignItems: 'center',
          justifyContent: 'center',
          color: skin.textMuted,
          fontFamily: skin.fontMono,
          fontSize: 18,
          letterSpacing: '0.28em',
        }}
      >
        PREVIOUS SCENE
      </AbsoluteFill>

      {/* Expanding Circular Optical Iris Layer */}
      <AbsoluteFill
        style={{
          clipPath: `circle(${radiusPct.toFixed(2)}% at 50% 50%)`,
          background: `radial-gradient(circle at 50% 48%, ${skin.accent}44 0%, ${skin.surfaceElevated} 52%, ${skin.bg} 100%)`,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            transform: `scale(${innerScale.toFixed(4)})`,
            width: 960,
            height: 460,
            borderRadius: 28,
            border: `1.5px solid ${skin.borderStrong}`,
            background: skin.surfaceGlass,
            boxShadow: `0 32px 84px rgba(0,0,0,0.65), 0 0 64px ${skin.accentGlow}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: skin.fontMono,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.24em',
            color: skin.textPrimary,
          }}
        >
          {config.centerCaption}
        </div>

        {/* Clean Matte Editorial Corner Badge */}
        {badgePop > 0.01 && (
          <div
            style={{
              position: 'absolute',
              top: 52,
              right: 68,
              background: skin.surfaceGlass,
              border: `1px solid ${skin.border}`,
              borderRadius: 14,
              padding: '18px 26px',
              boxShadow: '0 22px 48px rgba(0,0,0,0.52)',
              opacity: badgePop,
              transform: `translateY(${interpolate(badgePop, [0, 1], [-18, 0])}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: skin.accent }} />
              <span style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', color: skin.textSecondary }}>
                {config.badgeTag}
              </span>
            </div>
            <div style={{ fontSize: 30, fontWeight: 900, color: skin.textPrimary, marginTop: 6 }}>
              {config.badgeTitle}
            </div>
          </div>
        )}
      </AbsoluteFill>

      {/* Crisp thin warm-white optical aperture ring */}
      {ringOp > 0.02 && radiusPct > 1 && radiusPct < 82 && (
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none" style={{ position: 'absolute', inset: 0, opacity: ringOp }}>
          <circle
            cx="960"
            cy="540"
            r={(radiusPct / 100) * Math.hypot(960, 540)}
            stroke="rgba(255,248,240,0.8)"
            strokeWidth="2.5"
          />
        </svg>
      )}
    </AbsoluteFill>
  );
}
