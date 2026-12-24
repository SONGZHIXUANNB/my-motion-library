import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'DIAGNOSTIC & FIX · BEFORE → AFTER',
  headline: '落地页首屏转化暴跌：一键定位与修复',
  errorBadge: '✗ 病灶：核心 CTA 被浮层遮挡 · 跳出率 68%',
  fixedBadge: '✓ 已修正：层级重构留白 · 转化率 +42%',
  issueTitle: '信息堆叠 + 核心按钮被遮挡',
  issueNote: '视觉焦点冲突',
  fixTitle: '单焦视觉动线 + 首屏强对比 CTA',
  fixNote: '3 秒看清核心价值',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 138,
};

export default function ProblemFixCallout({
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
  const cardIn = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 130 } });
  const errPop = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 13, stiffness: 180 } });

  // Repair wipe sweeps 0 -> 100% between f54..82
  const wipe = interpolate(frame, [54, 82], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const isFixed = frame >= 82;
  const fixPop = spring({ frame: Math.max(0, frame - 82), fps, config: { damping: 13, stiffness: 170 } });
  const errPulse = 0.72 + Math.sin(frame * 0.28) * 0.28;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        padding: '58px 120px 60px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header + Live Status Pill */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, opacity: headIn }}>
        <div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, letterSpacing: '0.16em', color: skin.accentBright, marginBottom: 10 }}>
            {config.eyebrow}
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.02em' }}>
            {config.headline}
          </div>
        </div>
        <div
          style={{
            padding: '12px 24px',
            borderRadius: 999,
            backgroundColor: isFixed ? 'rgba(34,197,94,0.16)' : 'rgba(239,68,68,0.16)',
            border: `2px solid ${isFixed ? skin.success : skin.danger}`,
            color: isFixed ? skin.success : skin.danger,
            fontSize: 22,
            fontWeight: 900,
            transform: `scale(${isFixed ? fixPop : errPop})`,
          }}
        >
          {isFixed ? config.fixedBadge : config.errorBadge}
        </div>
      </div>

      {/* Main Split-Wipe Showcase Window */}
      <div
        style={{
          flex: 1,
          position: 'relative',
          borderRadius: 28,
          overflow: 'hidden',
          border: `2px solid ${isFixed ? skin.success : skin.borderStrong}`,
          boxShadow: isFixed
            ? '0 28px 68px rgba(0,0,0,0.38), 0 0 36px rgba(34,197,94,0.28)'
            : '0 24px 60px rgba(0,0,0,0.34)',
          transform: `perspective(1400px) rotateX(2deg) translateY(${(1 - cardIn) * 28}px)`,
          opacity: cardIn,
        }}
      >
        {/* Layer A: Problem State (Bottom) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: skin.surface,
            padding: '54px 72px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 36, fontWeight: 900, color: skin.textMuted }}>{config.issueTitle}</div>
            <div style={{ fontFamily: skin.fontMono, fontSize: 20, fontWeight: 800, color: skin.danger }}>BEFORE · ERROR</div>
          </div>

          {/* Cluttered overlapping mock blocks */}
          <div style={{ position: 'relative', flex: 1, margin: '34px 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 920, height: 220, borderRadius: 18, backgroundColor: skin.surfaceElevated, border: `1.5px solid ${skin.border}`, padding: 28, opacity: 0.65 }}>
              <div style={{ width: '58%', height: 26, borderRadius: 8, backgroundColor: skin.textMuted, opacity: 0.35, marginBottom: 16 }} />
              <div style={{ width: '82%', height: 18, borderRadius: 6, backgroundColor: skin.textMuted, opacity: 0.25, marginBottom: 24 }} />
              <div style={{ width: 220, height: 52, borderRadius: 12, backgroundColor: skin.accent, opacity: 0.5 }} />
            </div>
            {/* Clashing overlapping popup box */}
            <div
              style={{
                position: 'absolute',
                left: 340,
                bottom: 58,
                width: 460,
                height: 112,
                borderRadius: 16,
                backgroundColor: 'rgba(239,68,68,0.14)',
                border: `3px dashed ${skin.danger}`,
                boxShadow: `0 0 28px rgba(239,68,68,${(0.32 * errPulse).toFixed(2)})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                transform: `scale(${errPop})`,
              }}
            >
              <span style={{ fontSize: 32, fontWeight: 900, color: skin.danger }}>✗</span>
              <span style={{ fontSize: 28, fontWeight: 900, color: skin.danger }}>{config.issueNote}</span>
            </div>
          </div>
        </div>

        {/* Layer B: Fixed State (Clipped by Wipe Progress) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: skin.surfaceElevated,
            padding: '54px 72px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            clipPath: `inset(0 ${(100 - wipe).toFixed(2)}% 0 0)`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 36, fontWeight: 900, color: skin.textPrimary }}>{config.fixTitle}</div>
            <div style={{ fontFamily: skin.fontMono, fontSize: 20, fontWeight: 900, color: skin.success }}>AFTER · VERIFIED</div>
          </div>

          {/* Clean aligned hero layout */}
          <div style={{ flex: 1, margin: '34px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 56 }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ width: '76%', height: 32, borderRadius: 10, backgroundColor: skin.textPrimary, opacity: 0.9 }} />
              <div style={{ width: '92%', height: 20, borderRadius: 8, backgroundColor: skin.textSecondary, opacity: 0.45 }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 18 }}>
                <div
                  style={{
                    padding: '16px 38px',
                    borderRadius: 14,
                    backgroundColor: skin.accent,
                    color: skin.accentContrastText,
                    fontSize: 24,
                    fontWeight: 900,
                    boxShadow: `0 12px 28px ${skin.accentGlow}`,
                  }}
                >
                  立即体验 →
                </div>
                <span style={{ fontSize: 22, fontWeight: 800, color: skin.success }}>✓ {config.fixNote}</span>
              </div>
            </div>

            {/* Verified Green Stamp */}
            <div
              style={{
                width: 240,
                height: 240,
                borderRadius: 28,
                backgroundColor: 'rgba(34,197,94,0.12)',
                border: `3px solid ${skin.success}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${fixPop})`,
              }}
            >
              <div style={{ fontSize: 78, fontWeight: 900, color: skin.success, lineHeight: 1 }}>✓</div>
              <div style={{ fontFamily: skin.fontMono, fontSize: 24, fontWeight: 900, color: skin.success, marginTop: 10 }}>FIXED</div>
            </div>
          </div>
        </div>

        {/* Glowing Vertical Repair Scan Beam */}
        {wipe > 0.5 && wipe < 99.5 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${wipe.toFixed(2)}%`,
              width: 6,
              backgroundColor: skin.success,
              boxShadow: `0 0 28px 8px rgba(34,197,94,0.65)`,
              transform: 'translateX(-50%)',
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
}
