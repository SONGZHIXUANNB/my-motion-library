import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'EVIDENCE BOARD · 三维实证定论',
  headline: '经得起逐帧验证的交付标准',
  stampTitle: 'VERIFIED',
  stampSub: '实测全项通过',
  evidences: [
    { id: '01', title: '画质编码规范', metric: 'BT.709 100%', desc: '无损中转帧 + 全链路色彩校准' },
    { id: '02', title: '音画峰值对齐', metric: '±0.01 sec', desc: '实测 10ms RMS 峰值扣偏移' },
    { id: '03', title: '响度母带标准', metric: '-15.4 LUFS', desc: '人声智能闪避 · 零削波失真' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 156,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

export default function VerdictStampEvidenceBoard({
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
  const enterP = easeOutCubic(u / 0.14);

  // Heavy stamp slam (u: 0.50 -> 0.61) + tiny damped impact recoil on board
  const stampRaw = clamp01((u - 0.50) / 0.11);
  const stampEase = 1 - Math.pow(1 - stampRaw, 4);
  const stampScale = 2.15 - stampEase * 1.15;
  const impactAge = Math.max(0, u - 0.59);
  const boardShake = impactAge > 0 && impactAge < 0.12 ? Math.sin(impactAge * 140) * Math.exp(-impactAge * 28) * 10 : 0;
  const rippleP = clamp01((u - 0.59) / 0.24);
  const camScale = 0.99 + u * 0.04;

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
      <div
        style={{
          position: 'relative',
          width: 1460,
          display: 'flex',
          flexDirection: 'column',
          gap: 36,
          opacity: enterP,
          transform: `translate3d(0, ${boardShake.toFixed(1)}px, 0) scale(${camScale.toFixed(4)})`,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 900, letterSpacing: '0.22em', color: skin.accentBright }}>
            {config.eyebrow}
          </div>
          <div style={{ fontSize: 60, fontWeight: 900, color: skin.textPrimary, marginTop: 10 }}>
            {config.headline}
          </div>
        </div>

        {/* 3 Evidence Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
          {config.evidences.map((ev, idx) => {
            const p = easeOutCubic((u - 0.12 - idx * 0.11) / 0.18);
            const checkP = easeOutCubic((u - 0.24 - idx * 0.11) / 0.12);
            const floatY = Math.sin(t * 1.4 + idx * 1.2) * 5;
            return (
              <div
                key={ev.id}
                style={{
                  padding: '34px 32px',
                  borderRadius: 24,
                  backgroundColor: skin.surfaceElevated,
                  border: `1.5px solid ${checkP > 0.5 ? skin.borderStrong : skin.border}`,
                  boxShadow: '0 22px 54px rgba(0,0,0,0.36)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 20,
                  opacity: p,
                  transform: `translate3d(0, ${((1 - p) * 38 + floatY).toFixed(1)}px, 0)`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 900, letterSpacing: '0.16em', color: skin.textMuted }}>
                    EVIDENCE {ev.id}
                  </span>
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      backgroundColor: skin.success,
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: 17,
                      opacity: checkP,
                      transform: `scale(${(0.6 + checkP * 0.4).toFixed(3)})`,
                    }}
                  >
                    ✓
                  </span>
                </div>

                <div>
                  <div style={{ fontFamily: skin.fontMono, fontSize: 42, fontWeight: 900, color: skin.accentBright, lineHeight: 1.1 }}>
                    {ev.metric}
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: skin.textPrimary, marginTop: 12 }}>
                    {ev.title}
                  </div>
                </div>

                <div style={{ fontSize: 18, color: skin.textSecondary, lineHeight: 1.5, borderTop: `1px solid ${skin.border}`, paddingTop: 16 }}>
                  {ev.desc}
                </div>
              </div>
            );
          })}
        </div>

        {/* Impact Shockwave Ripple */}
        {rippleP > 0 && rippleP < 1 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: -24,
              width: 380,
              height: 150,
              marginLeft: -190,
              borderRadius: 24,
              border: `3px solid ${skin.accentBright}`,
              opacity: (1 - rippleP) * 0.78,
              transform: `rotate(-5deg) scale(${(1 + rippleP * 0.65).toFixed(3)})`,
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Heavy Metallic Verdict Stamp Seal */}
        <div
          style={{
            alignSelf: 'center',
            marginTop: 8,
            padding: '18px 46px',
            borderRadius: 18,
            backgroundColor: skin.surfaceGlass,
            border: `4px solid ${skin.accent}`,
            boxShadow: `0 24px 64px rgba(0,0,0,0.52), 0 0 38px ${skin.accentGlow}, inset 0 0 0 4px ${skin.bg}`,
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            opacity: stampRaw > 0 ? clamp01(stampRaw * 3) : 0,
            transform: `rotate(-4deg) scale(${stampScale.toFixed(4)})`,
          }}
        >
          <span style={{ fontFamily: skin.fontMono, fontSize: 44, fontWeight: 900, letterSpacing: '0.16em', color: skin.accentBright }}>
            {config.stampTitle}
          </span>
          <span style={{ width: 2, height: 38, backgroundColor: skin.borderStrong }} />
          <span style={{ fontSize: 26, fontWeight: 900, color: skin.textPrimary }}>{config.stampSub}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}
