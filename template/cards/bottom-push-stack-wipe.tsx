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
  oldLabel: 'OUTGOING SCENE · 3D VIEW',
  eyebrow: 'ZERO-WAIT SYNCHRONIZED WORKFLOW',
  headlineLead: 'CONTINUOUS,',
  headlineAccent: 'TIME-SAVING',
  headlineTail: 'THROUGHPUT',
  trackALabel: 'TRACK A · ACTIVE CUTTING',
  trackBLabel: 'TRACK B · PARALLEL LOADING / UNLOADING',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 78,
};

export default function BottomPushStackWipe({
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

  // Rigid synchronous push: old pushes to -1080px, new pushes from +1080px -> 0 with heavy ease-out
  const push = interpolate(t, [0.32, 0.85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.12, 0.9, 0.2, 1),
  });
  const contentIn =
    t >= 0.56
      ? spring({ frame: frame - Math.round(0.56 * fps), fps, config: { damping: 18, stiffness: 210, mass: 0.8 } })
      : 0;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: skin.bg, fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {/* Outgoing Scene rigidly pushed upward */}
      {push < 0.999 && (
        <AbsoluteFill
          style={{
            transform: `translateY(${(-push * 1080).toFixed(1)}px)`,
            background: `radial-gradient(ellipse at 50% 45%, ${skin.surfaceElevated} 0%, ${skin.bg} 82%)`,
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: skin.fontMono,
            fontSize: 22,
            letterSpacing: '0.28em',
            color: skin.textMuted,
          }}
        >
          {config.oldLabel}
        </AbsoluteFill>
      )}

      {/* Incoming Scene pushing rigidly from bottom edge with 56px contact shadow */}
      <AbsoluteFill
        style={{
          transform: `translateY(${((1 - push) * 1080).toFixed(1)}px)`,
          background: `linear-gradient(160deg, ${skin.surfaceElevated} 0%, ${skin.bg} 100%)`,
        }}
      >
        {push > 0.01 && push < 0.99 && (
          <>
            <div
              style={{
                position: 'absolute',
                top: -56,
                left: 0,
                right: 0,
                height: 56,
                background: 'linear-gradient(180deg, transparent, rgba(5,7,11,0.7))',
              }}
            />
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'rgba(255,255,255,0.48)' }} />
          </>
        )}

        <div
          style={{
            position: 'absolute',
            left: 110,
            right: 110,
            top: 200,
            bottom: 200,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 32,
            opacity: contentIn,
            transform: `translateY(${interpolate(contentIn, [0, 1], [36, 0])}px)`,
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 700, letterSpacing: '0.28em', color: skin.textSecondary, marginBottom: 12 }}>
              {config.eyebrow}
            </div>
            <div style={{ fontSize: 58, fontWeight: 900, letterSpacing: '0.02em', color: skin.textPrimary }}>
              {config.headlineLead} <span style={{ color: skin.accent }}>{config.headlineAccent}</span> {config.headlineTail}
            </div>
          </div>

          {[
            { label: config.trackALabel, color: skin.accent, dir: 1 },
            { label: config.trackBLabel, color: skin.secondary, dir: -1 },
          ].map((track) => {
            const shiftPx = (t * 240 * track.dir) % 160;
            return (
              <div
                key={track.label}
                style={{
                  position: 'relative',
                  height: 88,
                  borderRadius: 16,
                  overflow: 'hidden',
                  background: skin.surfaceGlass,
                  border: `1.5px solid ${skin.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 36px',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `repeating-linear-gradient(90deg, ${track.color}26 0px, ${track.color}26 36px, transparent 36px, transparent 80px)`,
                    backgroundPosition: `${shiftPx.toFixed(1)}px 0px`,
                  }}
                />
                <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 19, fontWeight: 800, letterSpacing: '0.16em', color: skin.textPrimary }}>
                    {track.label}
                  </span>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 700, letterSpacing: '0.18em', color: track.color }}>
                    RUNNING IN PARALLEL ▸▸▸
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
