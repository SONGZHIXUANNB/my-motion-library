import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  kicker: 'CORE BREAKTHROUGH',
  keyword: '从零开始 0',
  subline: '问题不在提示词，而在于每次都让 AI 重新写一遍',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 75,
};

export default function ImpactKeywordSlam({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const slam = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const mainScale = interpolate(slam, [0, 1], [1.9, 1]);
  const mainBlur = interpolate(slam, [0, 1], [12, 0]);
  const shake =
    frame >= 9 && frame <= 18
      ? Math.sin((frame - 9) * 2.2) * (1 - (frame - 9) / 9) * 8
      : 0;

  const ringProgress = interpolate(frame, [9, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const subPop = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 16, stiffness: 170 },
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
        transform: `translate(${shake}px, ${shake * 0.5}px)`,
      }}
    >
      {/* 冲击波扩撒环 */}
      {ringProgress > 0 && ringProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            width: interpolate(ringProgress, [0, 1], [280, 960]),
            height: interpolate(ringProgress, [0, 1], [160, 480]),
            borderRadius: 48,
            border: `4px solid ${skin.accentBright}`,
            opacity: 1 - ringProgress,
            boxShadow: `0 0 40px ${skin.accentGlow}`,
          }}
        />
      )}

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
        <div
          style={{
            padding: '8px 20px',
            borderRadius: 999,
            backgroundColor: skin.accentSoft,
            border: `1.5px solid ${skin.borderStrong}`,
            color: skin.accentBright,
            fontFamily: skin.fontMono,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '0.14em',
            opacity: subPop,
          }}
        >
          {config.kicker}
        </div>

        <div
          style={{
            padding: '32px 68px',
            borderRadius: 28,
            backgroundColor: skin.surface,
            border: `2.5px solid ${skin.accent}`,
            boxShadow: `0 28px 80px rgba(0,0,0,0.5), 0 0 48px ${skin.accentGlow}`,
            transform: `scale(${mainScale})`,
            filter: `blur(${mainBlur}px)`,
            opacity: slam,
          }}
        >
          <div
            style={{
              fontSize: 118,
              fontWeight: 900,
              color: skin.textPrimary,
              letterSpacing: '-0.02em',
              textShadow: `0 0 36px ${skin.accentGlow}`,
            }}
          >
            {config.keyword}
          </div>
        </div>

        <div
          style={{
            padding: '14px 30px',
            borderRadius: 14,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.border}`,
            fontSize: 28,
            fontWeight: 700,
            color: skin.textSecondary,
            transform: `translateY(${interpolate(subPop, [0, 1], [18, 0])}px)`,
            opacity: subPop,
          }}
        >
          {config.subline}
        </div>
      </div>
    </AbsoluteFill>
  );
}
