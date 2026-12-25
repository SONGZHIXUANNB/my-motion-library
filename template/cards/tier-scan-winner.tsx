import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  kicker: 'BENCHMARK VERDICT · 综合实力评估',
  headline: '行业领跑 · 旗舰代差',
  topBadge: '★ TOP TIER',
  tiers: [
    { label: '传统入门方案', en: 'CONVENTIONAL', tag: '1.0× STANDARD', barPct: 44, winner: false },
    { label: '行业主流基准', en: 'INDUSTRY AVG', tag: '1.5× BASELINE', barPct: 68, winner: false },
    { label: '新一代旗舰架构', en: 'APEX PRO SERIES', tag: '2.8× LEADING', barPct: 98, winner: true },
  ],
  winnerClaims: ['+180% 综合能效', '毫秒级实时响应', '零妥协旗舰交付'],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 138,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeOutBack = (x: number) => {
  const v = clamp01(x);
  const c1 = 1.5;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2);
};
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function TierScanWinner({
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

  // Continuous living camera dolly + subtle 3D spatial breath (never freezes)
  const camScale = 0.99 + u * 0.042;
  const camRotY = Math.sin(t * 0.85) * 1.4;
  const enterP = easeOutCubic(u / 0.14);

  // Winner crowning surge & non-winner depth recession (clean direct crowning, zero scanner bar)
  const crownP = easeOutBack((u - 0.36) / 0.19);
  const crownClean = easeOutCubic((u - 0.36) / 0.18);
  const glintP = clamp01((u - 0.45) / 0.24);
  const glintX = -120 + easeInOutQuart(glintP) * 260;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        color: skin.textPrimary,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Spotlight Glow behind Winner Podium */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '66%',
          width: 1120,
          height: 520,
          marginLeft: -560,
          marginTop: -260,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.accentGlow} 0%, transparent 66%)`,
          opacity: (skin.isLight ? 0.16 : 0.28) * (0.35 + crownClean * 0.65),
          pointerEvents: 'none',
        }}
      />

      {/* 3D Spatial Benchmark Stage */}
      <div
        style={{
          width: 1220,
          display: 'flex',
          flexDirection: 'column',
          gap: 30,
          opacity: enterP,
          transform: `perspective(1600px) scale(${camScale.toFixed(4)}) rotateY(${camRotY.toFixed(2)}deg) translateY(${((1 - enterP) * 32).toFixed(1)}px)`,
        }}
      >
        {/* Editorial Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: skin.fontMono, fontSize: 16, fontWeight: 800, letterSpacing: '0.18em', color: skin.accentBright }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: skin.accent, boxShadow: `0 0 12px ${skin.accentGlow}` }} />
              {config.kicker}
            </div>
            <div style={{ fontSize: 58, fontWeight: 900, marginTop: 8, letterSpacing: '-0.01em', lineHeight: 1.08 }}>
              {config.headline}
            </div>
          </div>

          <div
            style={{
              fontFamily: skin.fontMono,
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: '0.12em',
              color: skin.accentContrastText,
              backgroundColor: skin.accent,
              padding: '12px 26px',
              borderRadius: 999,
              boxShadow: `0 12px 32px ${skin.accentGlow}`,
              transform: `scale(${(0.84 + crownP * 0.16).toFixed(4)})`,
              opacity: 0.28 + crownClean * 0.72,
            }}
          >
            {config.topBadge}
          </div>
        </div>

        {/* 3 Depth-Separated Tier Slabs */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 22 }}>
          {config.tiers.map((tier, idx) => {
            const rowIn = easeOutCubic((u - idx * 0.055) / 0.18);
            const barP = easeOutCubic((u - 0.08 - idx * 0.055) / 0.26);
            const barW = tier.barPct * barP;
            const isWin = tier.winner;

            const floatY = isWin ? Math.sin(t * 1.9) * 4.5 * crownClean : 0;
            const zOffset = isWin ? crownClean * 54 : -crownClean * 58;
            const tiltX = isWin ? 0 : crownClean * (idx === 0 ? 4.5 : 2.5);
            const scale = isWin ? 1 + crownClean * 0.05 : 1 - crownClean * 0.04;
            const op = rowIn * (isWin ? 1 : 1 - crownClean * 0.58);

            return (
              <div
                key={tier.label}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  backgroundColor: isWin ? skin.surfaceElevated : skin.surfaceGlass,
                  border: `1.5px solid ${isWin ? (crownClean > 0.2 ? skin.accent : skin.borderStrong) : skin.border}`,
                  borderRadius: 22,
                  padding: isWin ? '30px 36px' : '24px 32px',
                  opacity: op,
                  zIndex: isWin ? 20 : 10 - idx,
                  transform: `perspective(1400px) translate3d(0, ${((1 - rowIn) * 34 + floatY).toFixed(1)}px, ${zOffset.toFixed(1)}px) rotateX(${tiltX.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
                  boxShadow: isWin
                    ? `0 28px 68px rgba(0,0,0,${(0.32 + crownClean * 0.24).toFixed(2)}), 0 0 ${(20 + crownClean * 36).toFixed(0)}px ${skin.accentSoft}`
                    : '0 12px 28px rgba(0,0,0,0.22)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        backgroundColor: isWin && crownClean > 0.25 ? skin.success : skin.bg,
                        border: `1.5px solid ${isWin && crownClean > 0.25 ? skin.success : skin.borderStrong}`,
                        color: isWin && crownClean > 0.25 ? '#FFFFFF' : skin.textMuted,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: skin.fontMono,
                        fontSize: 18,
                        fontWeight: 900,
                        boxShadow: isWin && crownClean > 0.25 ? '0 0 18px rgba(34, 197, 94, 0.45)' : 'none',
                      }}
                    >
                      {isWin && crownClean > 0.25 ? '✓' : `0${idx + 1}`}
                    </div>
                    <div>
                      <div style={{ fontSize: isWin ? 30 : 25, fontWeight: 900, color: isWin ? skin.textPrimary : skin.textSecondary }}>
                        {tier.label}
                      </div>
                      <div style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: skin.textMuted, marginTop: 2 }}>
                        {tier.en}
                      </div>
                    </div>
                  </div>

                  <span
                    style={{
                      fontFamily: skin.fontMono,
                      fontSize: 16,
                      fontWeight: 900,
                      letterSpacing: '0.14em',
                      color: isWin ? skin.accentBright : skin.textMuted,
                      backgroundColor: isWin ? skin.accentSoft : skin.bg,
                      border: `1px solid ${isWin ? skin.borderStrong : skin.border}`,
                      padding: '6px 14px',
                      borderRadius: 999,
                    }}
                  >
                    {tier.tag}
                  </span>
                </div>

                {/* Calibrated Cinema Progress Gauge with Leading Photon Tip */}
                <div style={{ position: 'relative', height: isWin ? 18 : 13, backgroundColor: skin.bg, borderRadius: 999, overflow: 'hidden', border: `1px solid ${skin.border}` }}>
                  <div
                    style={{
                      position: 'relative',
                      width: `${barW.toFixed(2)}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: isWin
                        ? `linear-gradient(90deg, ${skin.accent}, ${skin.accentBright})`
                        : `linear-gradient(90deg, rgba(148,163,184,0.38), rgba(148,163,184,0.68))`,
                      boxShadow: isWin ? `0 0 20px ${skin.accentGlow}` : 'none',
                    }}
                  >
                    {isWin && (
                      <div
                        style={{
                          position: 'absolute',
                          right: 0,
                          top: 0,
                          bottom: 0,
                          width: 24,
                          borderRadius: 999,
                          background: 'linear-gradient(90deg, transparent, #FFFFFF)',
                          opacity: 0.88,
                        }}
                      />
                    )}
                  </div>
                </div>

                {/* Staggered Winner Claim Pills */}
                {isWin && (
                  <div style={{ display: 'flex', gap: 14, marginTop: 20, flexWrap: 'wrap' }}>
                    {config.winnerClaims.map((claim, ci) => {
                      const cp = easeOutCubic((u - 0.42 - ci * 0.045) / 0.14);
                      return (
                        <span
                          key={claim}
                          style={{
                            fontFamily: skin.fontSans,
                            fontSize: 16,
                            fontWeight: 800,
                            color: ci === 0 ? skin.accentContrastText : skin.textPrimary,
                            backgroundColor: ci === 0 ? skin.accent : skin.bg,
                            border: `1px solid ${ci === 0 ? skin.accent : skin.borderStrong}`,
                            padding: '7px 16px',
                            borderRadius: 999,
                            opacity: cp,
                            transform: `translateY(${((1 - cp) * 12).toFixed(1)}px)`,
                          }}
                        >
                          {claim}
                        </span>
                      );
                    })}
                  </div>
                )}

                {/* Specular Bezel Glint across Winner Slab */}
                {isWin && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(112deg, transparent 36%, rgba(255,255,255,0.22) 50%, transparent 64%)',
                      transform: `translateX(${glintX.toFixed(1)}%)`,
                      opacity: glintP > 0 && glintP < 1 ? Math.sin(glintP * Math.PI) * 0.85 : 0,
                      pointerEvents: 'none',
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}
