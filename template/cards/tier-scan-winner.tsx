import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  kicker: 'PERFORMANCE TIER',
  headline: 'INDUSTRY-LEADING',
  topBadge: '✓ TOP TIER',
  tiers: [
    { label: 'CONVENTIONAL', tag: 'STANDARD', barPct: 58, winner: false },
    { label: 'INDUSTRY AVG', tag: 'BASELINE', barPct: 74, winner: false },
    { label: 'NOVA PRO SERIES', tag: 'LEADING', barPct: 98, winner: true },
  ],
  winnerClaims: ['+15% MAX SPEED', '1s MULTI-PART'],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 84,
};

export default function TierScanWinner({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const enterP = spring({ frame, fps, config: { damping: 20, stiffness: 170 } });
  const scanX = interpolate(frame, [14, 36], [-10, 112], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scanOp = interpolate(frame, [14, 19, 31, 37], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const selectP = spring({ frame: frame - 28, fps, config: { damping: 18, stiffness: 220 } });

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
      }}
    >
      <div
        style={{
          width: 940,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          opacity: enterP,
          transform: `translateY(${(1 - enterP) * 28}px)`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 800, letterSpacing: '0.18em', color: skin.accent }}>
              {config.kicker}
            </div>
            <div style={{ fontSize: 52, fontWeight: 900, marginTop: 4 }}>{config.headline}</div>
          </div>
          <div
            style={{
              fontFamily: skin.fontMono,
              fontSize: 18,
              fontWeight: 900,
              color: skin.accentContrastText,
              backgroundColor: skin.accent,
              padding: '10px 22px',
              borderRadius: 8,
              boxShadow: `0 0 26px ${skin.accentGlow}`,
              transform: `scale(${0.86 + selectP * 0.14})`,
              opacity: 0.35 + selectP * 0.65,
            }}
          >
            {config.topBadge}
          </div>
        </div>

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {config.tiers.map((tier, idx) => {
            const barW = interpolate(frame, [8 + idx * 4, 26 + idx * 4], [0, tier.barPct], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            const isWin = tier.winner;
            const dimOp = isWin ? 1 : interpolate(selectP, [0, 1], [0.95, 0.35]);
            const scale = isWin ? 1 + selectP * 0.04 : 1 - selectP * 0.03;

            return (
              <div
                key={tier.label}
                style={{
                  backgroundColor: isWin ? skin.surfaceElevated : skin.surface,
                  border: `1.5px solid ${isWin ? skin.accent : skin.border}`,
                  borderRadius: 16,
                  padding: '24px 28px',
                  opacity: dimOp,
                  transform: `translateX(${isWin ? -selectP * 14 : selectP * 8}px) scale(${scale})`,
                  boxShadow: isWin ? `0 22px 54px rgba(0,0,0,0.42), 0 0 32px ${skin.accentSoft}` : 'none',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        backgroundColor: isWin && selectP > 0.25 ? skin.success : skin.bg,
                        border: `1px solid ${isWin ? skin.success : skin.border}`,
                        color: isWin && selectP > 0.25 ? '#FFFFFF' : skin.textMuted,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: skin.fontMono,
                        fontSize: 16,
                        fontWeight: 900,
                      }}
                    >
                      {isWin && selectP > 0.25 ? '✓' : `0${idx + 1}`}
                    </div>
                    <span style={{ fontSize: 26, fontWeight: 900, color: isWin ? skin.textPrimary : skin.textSecondary }}>
                      {tier.label}
                    </span>
                  </div>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: isWin ? skin.accent : skin.textMuted }}>
                    {tier.tag}
                  </span>
                </div>

                <div style={{ height: 14, backgroundColor: skin.bg, borderRadius: 7, overflow: 'hidden' }}>
                  <div style={{ width: `${barW}%`, height: '100%', borderRadius: 7, backgroundColor: isWin ? skin.accent : skin.textMuted }} />
                </div>

                {isWin && (
                  <div style={{ display: 'flex', gap: 12, marginTop: 16, opacity: selectP }}>
                    {config.winnerClaims.map((claim, ci) => (
                      <span
                        key={claim}
                        style={{
                          fontFamily: skin.fontMono,
                          fontSize: 14,
                          fontWeight: 800,
                          color: ci === 0 ? skin.accent : skin.secondary,
                          backgroundColor: skin.bg,
                          border: `1px solid ${ci === 0 ? skin.borderStrong : skin.border}`,
                          padding: '5px 12px',
                          borderRadius: 5,
                        }}
                      >
                        {claim}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div
            style={{
              position: 'absolute',
              top: -12,
              bottom: -12,
              left: `${scanX}%`,
              width: 90,
              background: `linear-gradient(90deg, transparent, ${skin.accentGlow}, transparent)`,
              opacity: scanOp,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
}
