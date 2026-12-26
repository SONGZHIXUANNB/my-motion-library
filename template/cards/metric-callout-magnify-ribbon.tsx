import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'KEYNOTE MILESTONE · 旗舰实测战绩',
  metricPrefix: '',
  metricTarget: 3.8,
  metricDecimals: 1,
  metricSuffix: '×',
  metricLabel: '综合视频产出效率跃升',
  leftKicker: 'PREVIOUS BASELINE',
  leftText: '传统单条 1.0× 基准',
  rightKicker: 'VERIFIED SOURCE',
  rightText: '2026 全链路实测均值',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 132,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeOutBack = (x: number) => {
  const v = clamp01(x);
  const c1 = 1.35;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2);
};
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function MetricCalloutMagnifyRibbon({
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
  const ribbonP = easeInOutQuart(u / 0.24);
  const numP = easeOutCubic((u - 0.16) / 0.38);
  const popScale = easeOutBack((u - 0.14) / 0.26);
  const wingsP = easeOutCubic((u - 0.44) / 0.22);
  const camScale = 0.99 + u * 0.048;

  const liveVal = (config.metricTarget * numP).toFixed(config.metricDecimals);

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
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Massive Central Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 960,
          height: 520,
          marginLeft: -480,
          marginTop: -260,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.accentGlow} 0%, transparent 66%)`,
          opacity: (skin.isLight ? 0.20 : 0.36) * (0.4 + numP * 0.6) * (0.92 + Math.sin(t * 2.2) * 0.08),
          pointerEvents: 'none',
        }}
      />

      {/* Full-Width Unfurling Cinema Ribbon */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 460,
          backgroundColor: skin.surfaceGlass,
          borderTop: `2px solid ${skin.borderStrong}`,
          borderBottom: `2px solid ${skin.borderStrong}`,
          boxShadow: `0 36px 96px rgba(0,0,0,0.45), 0 0 48px ${skin.accentSoft}`,
          clipPath: `inset(0 ${((1 - ribbonP) * 50).toFixed(2)}% 0 ${((1 - ribbonP) * 50).toFixed(2)}%)`,
          display: 'grid',
          gridTemplateColumns: '1fr 1.5fr 1fr',
          alignItems: 'center',
          padding: '0 92px',
          transform: `scale(${camScale.toFixed(4)})`,
        }}
      >
        {/* Left Baseline Wing */}
        <div
          style={{
            borderRight: `1px solid ${skin.border}`,
            paddingRight: 44,
            textAlign: 'right',
            opacity: wingsP,
            transform: `translate3d(${((1 - wingsP) * 32).toFixed(1)}px, 0, 0)`,
          }}
        >
          <div style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 800, letterSpacing: '0.18em', color: skin.textMuted }}>
            {config.leftKicker}
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: skin.textSecondary, marginTop: 10 }}>
            {config.leftText}
          </div>
        </div>

        {/* Center Monumental Core Metric */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            transform: `scale(${(0.76 + popScale * 0.24).toFixed(4)})`,
            opacity: clamp01(numP * 4),
          }}
        >
          <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 900, letterSpacing: '0.24em', color: skin.accentBright }}>
            {config.eyebrow}
          </div>
          <div
            style={{
              fontFamily: skin.fontMono,
              fontSize: 214,
              fontWeight: 900,
              lineHeight: 0.96,
              letterSpacing: '-0.03em',
              color: skin.accentBright,
              textShadow: skin.isLight ? '0 10px 28px rgba(37,99,235,0.22)' : `0 18px 54px rgba(0,0,0,0.6), 0 0 42px ${skin.accentGlow}`,
              marginTop: 12,
            }}
          >
            {config.metricPrefix}
            {liveVal}
            {config.metricSuffix}
          </div>
          <div style={{ fontSize: 30, fontWeight: 900, color: skin.textPrimary, marginTop: 14, letterSpacing: '0.04em' }}>
            {config.metricLabel}
          </div>
        </div>

        {/* Right Verified Source Wing */}
        <div
          style={{
            borderLeft: `1px solid ${skin.border}`,
            paddingLeft: 44,
            textAlign: 'left',
            opacity: wingsP,
            transform: `translate3d(${((1 - wingsP) * -32).toFixed(1)}px, 0, 0)`,
          }}
        >
          <div style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 800, letterSpacing: '0.18em', color: skin.accentBright }}>
            {config.rightKicker}
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: skin.textPrimary, marginTop: 10 }}>
            {config.rightText}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
