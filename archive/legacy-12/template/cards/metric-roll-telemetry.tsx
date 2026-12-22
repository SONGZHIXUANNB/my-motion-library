import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  badge: 'DATA TELEMETRY',
  headline: '模板化复用后：单条动效稳定产出率',
  startValue: 1,
  targetValue: 96,
  unit: '张动效卡',
  subLabel: '动作骨架锁死，只换数据与文案字段',
  calloutText: '一句点名即可精准调出，不抽卡、不走样',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 90,
};

export default function MetricRollTelemetry({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });
  const countProgress = interpolate(frame, [6, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const display = Math.round(
    interpolate(countProgress, [0, 1], [config.startValue, config.targetValue])
  );
  const calloutPop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 1540,
          height: 760,
          borderRadius: 30,
          backgroundColor: skin.surface,
          border: `2px solid ${skin.borderStrong}`,
          boxShadow: `0 28px 80px rgba(0,0,0,0.48), 0 0 42px ${skin.accentSoft}`,
          padding: '48px 58px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `scale(${interpolate(enter, [0, 1], [0.94, 1])})`,
          opacity: enter,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span
              style={{
                padding: '6px 16px',
                borderRadius: 8,
                backgroundColor: skin.accentSoft,
                border: `1px solid ${skin.borderStrong}`,
                color: skin.accentBright,
                fontFamily: skin.fontMono,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              {config.badge}
            </span>
            <span style={{ fontSize: 32, fontWeight: 800, color: skin.textPrimary }}>{config.headline}</span>
          </div>
          <span
            style={{
              padding: '6px 16px',
              borderRadius: 999,
              backgroundColor: skin.surfaceElevated,
              border: `1px solid ${skin.border}`,
              fontFamily: skin.fontMono,
              fontSize: 15,
              color: skin.accentBright,
            }}
          >
            {Math.round(countProgress * 100)}% LOCKED
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 44 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 20 }}>
            <span
              style={{
                fontSize: 210,
                lineHeight: 0.95,
                fontWeight: 900,
                fontFamily: skin.fontMono,
                fontVariantNumeric: 'tabular-nums',
                color: skin.accentBright,
                textShadow: `0 0 52px ${skin.accentGlow}`,
              }}
            >
              {display}
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 44, fontWeight: 900, color: skin.textPrimary }}>{config.unit}</span>
              <span style={{ fontSize: 21, color: skin.textSecondary }}>{config.subLabel}</span>
            </div>
          </div>

          <div
            style={{
              width: 440,
              padding: '28px 32px',
              borderRadius: 22,
              backgroundColor: skin.bg,
              border: `2px solid ${skin.accent}`,
              boxShadow: `0 0 32px ${skin.accentSoft}`,
              transform: `scale(${interpolate(calloutPop, [0, 1], [0.88, 1])})`,
              opacity: calloutPop,
            }}
          >
            <div style={{ fontSize: 14, fontFamily: skin.fontMono, color: skin.accentBright, marginBottom: 10 }}>
              TELEMETRY CALLOUT
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: skin.textPrimary, lineHeight: 1.4 }}>
              {config.calloutText}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 64 }}>
          {Array.from({ length: 32 }).map((_, i) => {
            const active = i / 32 <= countProgress;
            const wave = 0.25 + 0.75 * Math.abs(Math.sin(frame * 0.14 + i * 0.42)) * (active ? 1 : 0.35);
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${Math.round(wave * 100)}%`,
                  borderRadius: 4,
                  backgroundColor: active ? skin.accent : skin.surfaceElevated,
                  opacity: active ? 0.94 : 0.45,
                }}
              />
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}
