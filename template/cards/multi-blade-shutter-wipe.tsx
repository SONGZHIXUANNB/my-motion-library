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
  zoneALabel: 'ZONE A · SIMULTANEOUS',
  zoneATitle: 'ACTIVE LASER CUTTING',
  zoneBLabel: 'ZONE B · SIMULTANEOUS',
  zoneBTitle: 'LOADING & UNLOADING',
  centerCaption: 'ULTRA-LARGE MODULAR WORKSTATION',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 72,
};

export default function MultiBladeShutterWipe({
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

  const hudPop =
    t >= 0.62
      ? spring({ frame: frame - Math.round(0.62 * fps), fps, config: { damping: 18, stiffness: 220, mass: 0.8 } })
      : 0;
  const pulse = 1 + 0.32 * Math.sin(t * 9);

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Revealed full-screen industrial dual-zone stage */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            marginTop: 180,
            padding: '14px 28px',
            borderRadius: 12,
            background: skin.surfaceGlass,
            border: `1px solid ${skin.border}`,
            fontFamily: skin.fontMono,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.2em',
            color: skin.textSecondary,
          }}
        >
          {config.centerCaption}
        </div>
      </AbsoluteFill>

      {/* Precision AR Engineering Leader Lines */}
      {hudPop > 0.05 && (
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none" style={{ position: 'absolute', inset: 0 }}>
          <path
            d="M 280 214 L 280 330 L 580 560"
            stroke={skin.accent}
            strokeWidth="2.5"
            strokeDasharray="500"
            strokeDashoffset={(1 - hudPop) * 500}
          />
          <circle cx="580" cy="560" r="7" fill={skin.accent} />
          <circle cx="580" cy="560" r={15 * pulse} stroke={skin.accent} strokeWidth="1.8" opacity="0.7" />

          <path
            d="M 1640 214 L 1640 320 L 1360 490"
            stroke={skin.secondary}
            strokeWidth="2.5"
            strokeDasharray="480"
            strokeDashoffset={(1 - hudPop) * 480}
          />
          <circle cx="1360" cy="490" r="7" fill={skin.secondary} />
          <circle cx="1360" cy="490" r={15 * pulse} stroke={skin.secondary} strokeWidth="1.8" opacity="0.7" />
        </svg>
      )}

      {/* Dual-zone synchronized telemetry pills */}
      {hudPop > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 122,
            left: 64,
            right: 64,
            display: 'flex',
            justifyContent: 'space-between',
            opacity: hudPop,
            transform: `translateY(${interpolate(hudPop, [0, 1], [-22, 0])}px)`,
          }}
        >
          <div
            style={{
              background: skin.surfaceGlass,
              border: `1.5px solid ${skin.borderStrong}`,
              borderRadius: 16,
              padding: '16px 28px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: skin.accent, boxShadow: `0 0 14px ${skin.accent}` }} />
            <div>
              <div style={{ fontFamily: skin.fontMono, fontSize: 12, fontWeight: 700, color: skin.accent, letterSpacing: '0.16em' }}>
                {config.zoneALabel}
              </div>
              <div style={{ fontSize: 28, fontWeight: 900, color: skin.textPrimary }}>{config.zoneATitle}</div>
            </div>
          </div>

          <div
            style={{
              background: skin.surfaceGlass,
              border: `1.5px solid ${skin.secondary}`,
              borderRadius: 16,
              padding: '16px 28px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: skin.secondary, boxShadow: `0 0 14px ${skin.secondary}` }} />
            <div>
              <div style={{ fontFamily: skin.fontMono, fontSize: 12, fontWeight: 700, color: skin.secondary, letterSpacing: '0.16em' }}>
                {config.zoneBLabel}
              </div>
              <div style={{ fontSize: 28, fontWeight: 900, color: skin.textPrimary }}>{config.zoneBTitle}</div>
            </div>
          </div>
        </div>
      )}

      {/* 5 Staggered Vertical Industrial Shutter Blades */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', pointerEvents: 'none', zIndex: 25 }}>
        {[0, 1, 2, 3, 4].map((b) => {
          const start = 0.14 + b * 0.05;
          const prog = interpolate(t, [start, start + 0.36], [0, 1], {
            easing: Easing.bezier(0.22, 1, 0.36, 1),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const edgeColor = b % 2 === 0 ? skin.secondary : skin.accent;
          return (
            <div
              key={b}
              style={{
                flex: 1,
                height: '100%',
                background: skin.surface,
                borderRight: `1px solid ${skin.border}`,
                borderBottom: `4px solid ${edgeColor}`,
                boxShadow: `0 12px 32px ${skin.accentGlow}`,
                transform: `translateY(${(-prog * 112).toFixed(1)}%)`,
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
