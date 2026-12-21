import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  headline: '局部异常聚焦 · 放大镜标注',
  targetMetric: '37%',
  calloutTitle: '底边裁切 ×',
  calloutDesc: '从零盲写未留安全边距，数字下缘被意外截断',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 90,
};

export default function MagnifierReticleCallout({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const lensEnter = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 165 } });
  const tagEnter = spring({ frame: Math.max(0, frame - 22), fps, config: { damping: 15, stiffness: 180 } });
  const lineRatio = interpolate(frame, [18, 34], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
      {/* 被检视的页面大卡（背景略压暗） */}
      <div
        style={{
          width: 1360,
          height: 700,
          borderRadius: 28,
          backgroundColor: skin.surface,
          border: `1.5px solid ${skin.border}`,
          padding: '44px 54px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: 0.65,
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 800, color: skin.textSecondary }}>{config.headline}</div>
        <div
          style={{
            height: 460,
            borderRadius: 20,
            backgroundColor: skin.bg,
            border: `1px solid ${skin.border}`,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <span
            style={{
              fontSize: 220,
              fontWeight: 900,
              fontFamily: skin.fontMono,
              color: skin.textMuted,
              transform: 'translateY(48px)',
            }}
          >
            {config.targetMetric}
          </span>
        </div>
      </div>

      {/* 圆形放大镜锁定位 */}
      <div
        style={{
          position: 'absolute',
          left: '48%',
          top: '56%',
          width: 320,
          height: 320,
          borderRadius: '50%',
          backgroundColor: skin.surfaceElevated,
          border: `4px solid ${skin.accent}`,
          boxShadow: `0 24px 70px rgba(0,0,0,0.65), 0 0 42px ${skin.accentGlow}`,
          transform: `translate(-50%, -50%) scale(${interpolate(lensEnter, [0, 1], [0.55, 1])})`,
          opacity: lensEnter,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            fontSize: 280,
            lineHeight: 0.85,
            fontWeight: 900,
            fontFamily: skin.fontMono,
            color: skin.accentBright,
            transform: 'translateY(52px)',
          }}
        >
          {config.targetMetric}
        </span>
      </div>

      {/* 引导线 + 标注牌 */}
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <line
          x1={1082}
          y1={560}
          x2={1082 + 160 * lineRatio}
          y2={560 - 70 * lineRatio}
          stroke={skin.accentBright}
          strokeWidth={3}
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          left: 1250,
          top: 410,
          width: 420,
          padding: '24px 28px',
          borderRadius: 20,
          backgroundColor: skin.surfaceElevated,
          border: `2px solid ${skin.danger}`,
          boxShadow: '0 22px 54px rgba(0,0,0,0.5)',
          transform: `translateX(${interpolate(tagEnter, [0, 1], [24, 0])}px)`,
          opacity: tagEnter,
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 900, color: skin.danger, marginBottom: 8 }}>
          {config.calloutTitle}
        </div>
        <div style={{ fontSize: 19, color: skin.textSecondary, lineHeight: 1.45 }}>
          {config.calloutDesc}
        </div>
      </div>
    </AbsoluteFill>
  );
}
