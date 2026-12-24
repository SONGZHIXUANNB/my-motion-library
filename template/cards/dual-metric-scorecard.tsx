import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'BENCHMARK LAB · HEAD-TO-HEAD REVIEW',
  headline: '旗舰端侧芯片实测：三维度盲测复盘',
  left: {
    badge: 'MODEL A · WINNER',
    name: 'A19 Pro 旗舰架构',
    subtitle: '高能效 · 强表现力',
    metrics: [
      { label: '能效表现', value: 94 },
      { label: '图形渲染', value: 89 },
      { label: '端侧推理', value: 92 },
    ],
    timeLabel: '单轮实测耗时',
    timeText: '25 分钟',
    timePct: 68,
  },
  right: {
    badge: 'MODEL B',
    name: 'X-Gen Ultra 平台',
    subtitle: '稳健 · 工程向',
    metrics: [
      { label: '能效表现', value: 81 },
      { label: '图形渲染', value: 86 },
      { label: '端侧推理', value: 78 },
    ],
    timeLabel: '单轮实测耗时',
    timeText: '35 分钟',
    timePct: 95,
  },
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 144,
};

export default function DualMetricScorecard({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const headIn = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const cardIn = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 130 } });
  const winPop = spring({ frame: Math.max(0, frame - 104), fps, config: { damping: 13, stiffness: 170 } });
  const timeP = interpolate(frame, [74, 106], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const renderCard = (side: typeof CONFIG.left, isWinner: boolean, rotateY: number) => {
    const lit = isWinner && frame >= 104;
    return (
      <div
        style={{
          flex: 1,
          padding: '36px 40px',
          borderRadius: 26,
          backgroundColor: lit ? skin.surfaceElevated : skin.surfaceGlass,
          border: `2px solid ${lit ? skin.accentBright : skin.border}`,
          boxShadow: lit
            ? `0 26px 64px rgba(0,0,0,0.4), 0 0 36px ${skin.accentGlow}`
            : '0 20px 50px rgba(0,0,0,0.28)',
          transform: `perspective(1200px) rotateY(${rotateY}deg) translateY(${(1 - cardIn) * 32}px)`,
          opacity: cardIn,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span
              style={{
                fontFamily: skin.fontMono,
                fontSize: 16,
                fontWeight: 900,
                padding: '6px 14px',
                borderRadius: 999,
                backgroundColor: isWinner ? skin.accentSoft : skin.surfaceElevated,
                color: isWinner ? skin.accentBright : skin.textMuted,
              }}
            >
              {side.badge}
            </span>
            {lit && (
              <span
                style={{
                  fontFamily: skin.fontMono,
                  fontSize: 16,
                  fontWeight: 900,
                  padding: '6px 14px',
                  borderRadius: 999,
                  backgroundColor: skin.accent,
                  color: skin.accentContrastText,
                  transform: `scale(${winPop})`,
                }}
              >
                ★ 综合胜出
              </span>
            )}
          </div>
          <div style={{ fontSize: 40, fontWeight: 900, color: skin.textPrimary, marginBottom: 6 }}>
            {side.name}
          </div>
          <div style={{ fontSize: 20, fontWeight: 600, color: skin.textSecondary, marginBottom: 32 }}>
            {side.subtitle}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            {side.metrics.map((m, idx) => {
              const p = interpolate(frame, [20 + idx * 12, 54 + idx * 12], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });
              const cur = Math.round(m.value * p);
              return (
                <div key={m.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    <span style={{ fontSize: 22, fontWeight: 800, color: skin.textPrimary }}>{m.label}</span>
                    <span style={{ fontFamily: skin.fontMono, fontSize: 24, fontWeight: 900, color: isWinner ? skin.accentBright : skin.secondary }}>
                      {cur} / 100
                    </span>
                  </div>
                  <div style={{ height: 14, borderRadius: 999, backgroundColor: skin.gridLine, overflow: 'hidden', border: `1px solid ${skin.border}` }}>
                    <div
                      style={{
                        width: `${(m.value * p).toFixed(1)}%`,
                        height: '100%',
                        borderRadius: 999,
                        backgroundColor: isWinner ? skin.accentBright : skin.secondary,
                        boxShadow: isWinner ? `0 0 14px ${skin.accentGlow}` : 'none',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Speed Race Track */}
        <div style={{ marginTop: 34, paddingTop: 22, borderTop: `1px solid ${skin.border}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: skin.textSecondary }}>{side.timeLabel}</span>
            <span style={{ fontFamily: skin.fontMono, fontSize: 22, fontWeight: 900, color: skin.textPrimary }}>
              {side.timeText}
            </span>
          </div>
          <div style={{ height: 10, borderRadius: 999, backgroundColor: skin.gridLine, overflow: 'hidden' }}>
            <div
              style={{
                width: `${(side.timePct * timeP).toFixed(1)}%`,
                height: '100%',
                borderRadius: 999,
                backgroundColor: isWinner ? skin.success : skin.textMuted,
              }}
            />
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
        padding: '60px 110px 64px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ opacity: headIn, marginBottom: 34 }}>
        <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, letterSpacing: '0.16em', color: skin.accentBright, marginBottom: 10 }}>
          {config.eyebrow}
        </div>
        <div style={{ fontSize: 54, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.02em' }}>
          {config.headline}
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', gap: 56, position: 'relative', alignItems: 'stretch' }}>
        {renderCard(config.left, true, 5)}
        {/* Center VS Badge */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%) scale(${cardIn})`,
            width: 76,
            height: 76,
            borderRadius: 999,
            backgroundColor: skin.surfaceElevated,
            border: `2px solid ${skin.borderStrong}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: skin.fontMono,
            fontSize: 24,
            fontWeight: 900,
            color: skin.accentBright,
            zIndex: 5,
            boxShadow: `0 12px 32px rgba(0,0,0,0.4)`,
          }}
        >
          VS
        </div>
        {renderCard(config.right, false, -5)}
      </div>
    </AbsoluteFill>
  );
}
