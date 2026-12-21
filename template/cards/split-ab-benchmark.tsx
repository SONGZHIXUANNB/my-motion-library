import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  headline: '同一句需求 · 从零写 vs 复用动效卡',
  centerBadge: 'VS',
  left: {
    tag: 'FROM SCRATCH',
    title: '每次从零写代码',
    metric: '37%',
    badge: '底边裁切 ×',
    timeText: '14分22秒',
    ratio: 1.0,
    note: '反复抽卡修改，字号与排版每次走样',
  },
  right: {
    tag: 'MOTION CARD',
    title: '使用本套动效卡',
    metric: '37%',
    badge: '一次到位 ✓',
    timeText: '0分08秒',
    ratio: 0.15,
    note: '动作骨架锁死，只换数据与文案字段',
  },
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 135,
};

export default function SplitAbBenchmark({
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
  const badgePop = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 12, stiffness: 210 } });
  const barProgress = interpolate(frame, [18, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const renderCol = (side: typeof config.left, isLeft: boolean) => {
    const tone = isLeft ? skin.danger : skin.accent;
    const lit = Math.round(10 * side.ratio * barProgress);

    return (
      <div
        style={{
          flex: 1,
          borderRadius: 24,
          padding: '34px 36px',
          backgroundColor: skin.surface,
          border: `2px solid ${isLeft ? 'rgba(239,68,68,0.35)' : skin.borderStrong}`,
          boxShadow: isLeft ? '0 20px 50px rgba(0,0,0,0.4)' : `0 22px 54px rgba(0,0,0,0.45), 0 0 32px ${skin.accentSoft}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateX(${interpolate(enter, [0, 1], [isLeft ? -40 : 40, 0])}px)`,
          opacity: enter,
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                backgroundColor: isLeft ? 'rgba(239,68,68,0.14)' : skin.accentSoft,
                color: tone,
                fontFamily: skin.fontMono,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              {side.tag}
            </span>
            <span style={{ fontSize: 16, fontWeight: 700, color: tone }}>{side.badge}</span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: skin.textPrimary, marginBottom: 20 }}>
            {side.title}
          </div>
          <div
            style={{
              height: 220,
              borderRadius: 18,
              backgroundColor: skin.bg,
              border: `1.5px solid ${skin.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              marginBottom: 20,
            }}
          >
            <span
              style={{
                fontSize: 96,
                fontWeight: 900,
                fontFamily: skin.fontMono,
                color: isLeft ? skin.textMuted : skin.accentBright,
                transform: isLeft ? 'translateY(42px)' : 'none',
                textShadow: isLeft ? 'none' : `0 0 28px ${skin.accentGlow}`,
              }}
            >
              {side.metric}
            </span>
          </div>
          <div style={{ fontSize: 20, color: skin.textSecondary }}>{side.note}</div>
        </div>

        <div
          style={{
            marginTop: 26,
            paddingTop: 20,
            borderTop: `1px solid ${skin.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div>
            <div style={{ fontSize: 13, color: skin.textMuted }}>实际耗时</div>
            <div style={{ fontSize: 34, fontWeight: 900, fontFamily: skin.fontMono, color: tone }}>
              {side.timeText}
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', gap: 6 }}>
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: 18,
                  borderRadius: 4,
                  backgroundColor: i < lit ? tone : skin.surfaceElevated,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        padding: '84px 96px 110px',
      }}
    >
      <div style={{ fontSize: 42, fontWeight: 900, color: skin.textPrimary, marginBottom: 32, opacity: enter }}>
        {config.headline}
      </div>
      <div style={{ flex: 1, display: 'flex', gap: 36, position: 'relative' }}>
        {renderCol(config.left, true)}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%) scale(${badgePop})`,
            width: 82,
            height: 82,
            borderRadius: '50%',
            backgroundColor: skin.accent,
            color: skin.accentContrastText,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 28,
            fontWeight: 900,
            fontFamily: skin.fontMono,
            boxShadow: `0 12px 32px rgba(0,0,0,0.45), 0 0 28px ${skin.accentGlow}`,
            zIndex: 10,
          }}
        >
          {config.centerBadge}
        </div>
        {renderCol(config.right, false)}
      </div>
    </AbsoluteFill>
  );
}
