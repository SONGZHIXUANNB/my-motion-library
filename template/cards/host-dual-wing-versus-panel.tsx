import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'BILATERAL VERDICT · 真人双翼裁决台',
  hostCutoutImage: '',
  winnerSide: 'right' as 'left' | 'right',
  leftTitle: '传统人工流程',
  leftTag: 'OPTION A · LEGACY',
  rightTitle: '新一代智能引擎',
  rightTag: 'OPTION B · NEXT-GEN',
  verdictBadge: '✓ 优胜推荐',
  rows: [
    { name: '交付周期', leftVal: '3–5 天', leftPct: 38, rightVal: '15 分钟', rightPct: 96 },
    { name: '画质一致性', leftVal: '人工波动', leftPct: 52, rightVal: '广播级锁定', rightPct: 98 },
    { name: '单条边际成本', leftVal: '高昂外包', leftPct: 34, rightVal: '近乎为零', rightPct: 94 },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 192,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeOutBack = (x: number) => {
  const v = clamp01(x);
  const c1 = 1.4;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2);
};
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function HostDualWingVersusPanel({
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
  const wingSpread = easeInOutQuart((u - 0.06) / 0.20);
  const verdictP = easeOutCubic((u - 0.56) / 0.18);
  const verdictBack = easeOutBack((u - 0.56) / 0.20);
  const glintP = clamp01((u - 0.64) / 0.22);
  const glintX = -130 + easeInOutQuart(glintP) * 280;

  const hostScale = 1.0 + u * 0.042;
  const hostFloatY = Math.sin(t * 1.2) * 5;

  const renderWing = (side: 'left' | 'right') => {
    const isRight = side === 'right';
    const isWinner = config.winnerSide === side;
    const baseRotY = isRight ? -16 : 16;
    const rotY = baseRotY + (isWinner ? (isRight ? 8 : -8) * verdictP : (isRight ? -5 : 5) * verdictP);
    const slideFromCenter = (1 - wingSpread) * (isRight ? -260 : 260);
    const wingScale = 1 + (isWinner ? 0.045 * verdictP : -0.045 * verdictP);
    const wingOp = wingSpread * (isWinner ? 1 : 1 - 0.50 * verdictP);
    const floatY = Math.sin(t * 1.4 + (isRight ? 1.5 : 0)) * 6;

    return (
      <div
        style={{
          position: 'absolute',
          top: 162,
          bottom: 122,
          ...(isRight ? { right: 64 } : { left: 64 }),
          width: 610,
          zIndex: isWinner ? 18 : 12,
          borderRadius: 24,
          overflow: 'hidden',
          padding: '32px 34px',
          backgroundColor: isWinner ? skin.surfaceElevated : skin.surfaceGlass,
          border: `1.5px solid ${isWinner && verdictP > 0.2 ? skin.accent : skin.border}`,
          boxShadow:
            isWinner && verdictP > 0.2
              ? `0 30px 72px rgba(0,0,0,0.52), 0 0 40px ${skin.accentSoft}`
              : '0 18px 42px rgba(0,0,0,0.34)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: wingOp,
          transform: `perspective(1500px) translate3d(${slideFromCenter.toFixed(1)}px, ${floatY.toFixed(1)}px, ${(isWinner ? verdictP * 40 : -verdictP * 40).toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${wingScale.toFixed(4)})`,
        }}
      >
        {/* Wing Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <div style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 800, letterSpacing: '0.16em', color: isWinner ? skin.accentBright : skin.textMuted }}>
              {isRight ? config.rightTag : config.leftTag}
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, color: skin.textPrimary, marginTop: 8 }}>
              {isRight ? config.rightTitle : config.leftTitle}
            </div>
          </div>
          {isWinner && (
            <span
              style={{
                padding: '7px 16px',
                borderRadius: 999,
                backgroundColor: skin.accent,
                color: skin.accentContrastText,
                fontFamily: skin.fontSans,
                fontSize: 15,
                fontWeight: 900,
                opacity: verdictP,
                transform: `scale(${(0.8 + verdictBack * 0.2).toFixed(3)})`,
                whiteSpace: 'nowrap',
              }}
            >
              {config.verdictBadge}
            </span>
          )}
        </div>

        {/* 3 Synced Comparison Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {config.rows.map((row, ri) => {
            const rp = easeOutCubic((u - 0.22 - ri * 0.10) / 0.22);
            const pct = (isRight ? row.rightPct : row.leftPct) * rp;
            const val = isRight ? row.rightVal : row.leftVal;
            return (
              <div key={`${side}-${row.name}`} style={{ opacity: rp, transform: `translateY(${((1 - rp) * 14).toFixed(1)}px)` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
                  <span style={{ fontSize: 20, fontWeight: 700, color: skin.textSecondary }}>{row.name}</span>
                  <span
                    style={{
                      fontFamily: skin.fontMono,
                      fontSize: 24,
                      fontWeight: 900,
                      color: isWinner ? skin.accentBright : skin.textMuted,
                    }}
                  >
                    {val}
                  </span>
                </div>
                <div style={{ height: 12, borderRadius: 999, backgroundColor: skin.bg, border: `1px solid ${skin.border}`, overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${pct.toFixed(1)}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: isWinner
                        ? `linear-gradient(90deg, ${skin.accent}, ${skin.accentBright})`
                        : 'linear-gradient(90deg, rgba(148,163,184,0.35), rgba(148,163,184,0.68))',
                      boxShadow: isWinner ? `0 0 14px ${skin.accentGlow}` : 'none',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ borderTop: `1px solid ${skin.border}`, paddingTop: 16, display: 'flex', justifyContent: 'space-between', fontFamily: skin.fontMono, fontSize: 13, fontWeight: 800, color: isWinner ? skin.accentBright : skin.textMuted }}>
          <span>{isRight ? 'SIDE B' : 'SIDE A'}</span>
          <span>{isWinner ? 'VERDICT: RECOMMENDED' : 'BASELINE'}</span>
        </div>

        {/* Specular Glint on Winning Wing */}
        {isWinner && (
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
  };

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Top Centered Eyebrow + VS Pill */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 0,
          right: 0,
          zIndex: 30,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          opacity: enterP,
        }}
      >
        <div
          style={{
            padding: '7px 20px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1px solid ${skin.borderStrong}`,
            fontFamily: skin.fontMono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '0.18em',
            color: skin.accentBright,
          }}
        >
          {config.eyebrow}
        </div>
      </div>

      {/* Center Halo Behind Presenter */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '56%',
          width: 680,
          height: 680,
          marginLeft: -340,
          marginTop: -340,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.accentGlow} 0%, transparent 66%)`,
          opacity: skin.isLight ? 0.18 : 0.30,
          pointerEvents: 'none',
        }}
      />

      {/* Bilateral 3D Glass Comparison Wings */}
      {renderWing('left')}
      {renderWing('right')}

      {/* CENTER FOREGROUND PRESENTER (Judge / Authority C-Position) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -18,
          width: 640,
          height: 860,
          marginLeft: -320,
          zIndex: 22,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: enterP,
          transform: `translate3d(0, ${hostFloatY.toFixed(1)}px, 0) scale(${hostScale.toFixed(4)})`,
          transformOrigin: '50% 100%',
        }}
      >
        {config.hostCutoutImage ? (
          <Img
            src={config.hostCutoutImage}
            style={{
              height: '100%',
              width: 'auto',
              objectFit: 'contain',
              filter: `drop-shadow(0 22px 48px rgba(0,0,0,0.68)) drop-shadow(0 0 24px ${skin.accentSoft})`,
            }}
          />
        ) : (
          <svg viewBox="0 0 420 560" style={{ height: '94%', width: 'auto' }}>
            <ellipse cx="210" cy="148" rx="64" ry="78" fill="#334155" stroke={skin.accent} strokeWidth="2.5" />
            <path d="M 54 560 C 60 360, 110 264, 210 264 C 310 264, 360 360, 366 560 Z" fill="#1E293B" stroke={skin.accent} strokeWidth="2.5" />
          </svg>
        )}
      </div>

      {/* VS Emblem Floating Cleanly at Bottom Center */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 42,
          transform: 'translateX(-50%)',
          zIndex: 30,
          padding: '8px 22px',
          borderRadius: 999,
          backgroundColor: 'rgba(10, 14, 22, 0.86)',
          border: `1.5px solid ${skin.accent}`,
          fontFamily: skin.fontMono,
          fontSize: 18,
          fontWeight: 900,
          letterSpacing: '0.16em',
          color: skin.accentBright,
          opacity: wingSpread,
        }}
      >
        A ◀ VS ▶ B
      </div>
    </AbsoluteFill>
  );
}
