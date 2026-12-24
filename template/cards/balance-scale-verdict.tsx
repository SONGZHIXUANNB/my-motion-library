import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'STRATEGIC TRADE-OFF · DECISION SCALE',
  headline: '核心增长引擎：第三方采购 vs 核心链路自研',
  leftTitle: '第三方 SaaS 采购',
  leftTag: 'OPTION A',
  leftPoints: ['7 天快速上线', '按席位持续付费'],
  rightTitle: '核心链路自研',
  rightTag: 'OPTION B · 胜出',
  rightPoints: ['数据资产完全闭环', '边际成本趋近于零', '高壁垒差异化体验'],
  verdict: '结论：长期复用核心链路，优先自研沉淀数字资产',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 135,
};

export default function BalanceScaleVerdict({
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

  const framePop = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });

  // Physical tilt angle: 0 -> left dip (-10deg at f22) -> right overpower (+11.5deg at f52) with damped settle
  const leftPush = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 10, stiffness: 95, mass: 1.1 },
  });
  const rightPush = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: { damping: 11, stiffness: 90, mass: 1.2 },
  });

  const angleDeg = -10.5 * leftPush + 22 * rightPush; // settles at +11.5deg (right side heavier/winning)
  const rad = (angleDeg * Math.PI) / 180;
  const halfBeam = 430;

  // Pivot at (960, 470) in 1920x1080 SVG
  const pivotX = 960;
  const pivotY = 470;
  const leftX = pivotX - Math.cos(rad) * halfBeam;
  const leftY = pivotY - Math.sin(rad) * halfBeam;
  const rightX = pivotX + Math.cos(rad) * halfBeam;
  const rightY = pivotY + Math.sin(rad) * halfBeam;

  const verdictPop = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const rightLit = frame >= 68;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 110,
          right: 110,
          textAlign: 'center',
          opacity: headIn,
          transform: `translateY(${(1 - headIn) * 14}px)`,
        }}
      >
        <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, letterSpacing: '0.16em', color: skin.accentBright, marginBottom: 10 }}>
          {config.eyebrow}
        </div>
        <div style={{ fontSize: 54, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.02em' }}>
          {config.headline}
        </div>
      </div>

      {/* Physical Beam & Pillar SVG */}
      <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {/* Center Pillar */}
        <g opacity={framePop}>
          <rect x="953" y="470" width="14" height="360" rx="7" fill={skin.surfaceElevated} stroke={skin.borderStrong} strokeWidth="2" />
          <path d="M 810 834 L 1110 834 L 1082 806 L 838 806 Z" fill={skin.surfaceElevated} stroke={skin.borderStrong} strokeWidth="2" />
          {/* Beam */}
          <line
            x1={leftX}
            y1={leftY}
            x2={rightX}
            y2={rightY}
            stroke={rightLit ? skin.accentBright : skin.textSecondary}
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Left Hanger Lines */}
          <line x1={leftX} y1={leftY} x2={leftX - 110} y2={leftY + 115} stroke={skin.borderStrong} strokeWidth="2.5" />
          <line x1={leftX} y1={leftY} x2={leftX + 110} y2={leftY + 115} stroke={skin.borderStrong} strokeWidth="2.5" />
          <line x1={leftX - 165} y1={leftY + 115} x2={leftX + 165} y2={leftY + 115} stroke={skin.textSecondary} strokeWidth="6" strokeLinecap="round" />

          {/* Right Hanger Lines */}
          <line x1={rightX} y1={rightY} x2={rightX - 110} y2={rightY + 115} stroke={rightLit ? skin.accentBright : skin.borderStrong} strokeWidth="2.5" />
          <line x1={rightX} y1={rightY} x2={rightX + 110} y2={rightY + 115} stroke={rightLit ? skin.accentBright : skin.borderStrong} strokeWidth="2.5" />
          <line x1={rightX - 165} y1={rightY + 115} x2={rightX + 165} y2={rightY + 115} stroke={rightLit ? skin.accentBright : skin.textSecondary} strokeWidth="6" strokeLinecap="round" />

          {/* Pivot Jewel */}
          <circle cx={pivotX} cy={pivotY} r="28" fill={skin.surface} stroke={skin.accentBright} strokeWidth="5" />
          <circle cx={pivotX} cy={pivotY} r="10" fill={skin.accentBright} />
        </g>
      </svg>

      {/* Left Pan Card */}
      <div
        style={{
          position: 'absolute',
          left: leftX - 230,
          top: leftY + 132,
          width: 460,
          padding: '24px 28px',
          borderRadius: 22,
          backgroundColor: skin.surfaceGlass,
          border: `1.5px solid ${skin.border}`,
          opacity: interpolate(frame, [16, 26], [0, rightLit ? 0.68 : 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          boxShadow: '0 18px 42px rgba(0,0,0,0.28)',
        }}
      >
        <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 800, color: skin.textMuted, marginBottom: 6 }}>
          {config.leftTag}
        </div>
        <div style={{ fontSize: 30, fontWeight: 900, color: skin.textPrimary, marginBottom: 14 }}>
          {config.leftTitle}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {config.leftPoints.map((pt) => (
            <div key={pt} style={{ fontSize: 20, fontWeight: 600, color: skin.textSecondary }}>
              • {pt}
            </div>
          ))}
        </div>
      </div>

      {/* Right Pan Card (Winner) */}
      <div
        style={{
          position: 'absolute',
          left: rightX - 230,
          top: rightY + 132,
          width: 460,
          padding: '24px 28px',
          borderRadius: 22,
          backgroundColor: rightLit ? skin.surfaceElevated : skin.surfaceGlass,
          border: `2px solid ${rightLit ? skin.accentBright : skin.border}`,
          opacity: interpolate(frame, [44, 54], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          boxShadow: rightLit
            ? `0 22px 54px rgba(0,0,0,0.38), 0 0 32px ${skin.accentGlow}`
            : '0 18px 42px rgba(0,0,0,0.28)',
        }}
      >
        <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 900, color: skin.accentBright, marginBottom: 6 }}>
          {config.rightTag}
        </div>
        <div style={{ fontSize: 30, fontWeight: 900, color: skin.textPrimary, marginBottom: 14 }}>
          {config.rightTitle}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {config.rightPoints.map((pt) => (
            <div key={pt} style={{ fontSize: 20, fontWeight: 700, color: skin.textPrimary }}>
              ✓ {pt}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Verdict Pill */}
      <div
        style={{
          position: 'absolute',
          bottom: 52,
          left: '50%',
          transform: `translate(-50%, ${(1 - verdictPop) * 26}px) scale(${0.92 + 0.08 * verdictPop})`,
          opacity: verdictPop,
          padding: '16px 36px',
          borderRadius: 999,
          backgroundColor: skin.accent,
          color: skin.accentContrastText,
          fontSize: 26,
          fontWeight: 900,
          boxShadow: `0 16px 40px ${skin.accentGlow}`,
          whiteSpace: 'nowrap',
        }}
      >
        {config.verdict}
      </div>
    </AbsoluteFill>
  );
}
