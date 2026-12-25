import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  headerTag: 'COMMERCIAL ECOSYSTEM · 全域商业生态',
  brandBadge: 'APEX · STUDIO',
  items: [
    { index: '01', en: 'ARCHITECTURE', zh: '建筑空间美学', spec: '光影结构重构 · 极简先锋地标设计', image: '' },
    { index: '02', en: 'MOBILITY', zh: '智能电动出行', spec: '空气动力流体雕塑 · 旗舰数字座舱', image: '' },
    { index: '03', en: 'HARDWARE', zh: '旗舰工业设计', spec: '钛金属蓝宝石工艺 · 精密声学质感', image: '' },
    { index: '04', en: 'STUDIO', zh: '沉浸数字创作', spec: '电影级实时工作流 · 全链路质感交付', image: '' },
  ],
  finaleTitle: '四大核心商业场景 · 全域矩阵覆盖',
  finaleSpec: '建筑美学 · 智能出行 · 旗舰硬件 · 数字创作',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 216,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function RackFocusSectorFan({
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
  const count = Math.max(1, config.items.length);

  // Smooth Gaussian focus wave from card 0 -> card N-1, then panoramic hold
  const scanNorm = easeInOutQuart((u - 0.12) / 0.64);
  const scanPos = scanNorm * (count - 1);
  const finaleW = easeInOutQuart((u - 0.78) / 0.14);
  const focusActiveEnvelope = easeOutCubic((u - 0.08) / 0.08) * (1 - finaleW);

  // Continuous living Ken Burns backdrop dolly (never freezes)
  const bgDolly = 1.07 + u * 0.08;
  const stageBreathScale = 1 + u * 0.025;
  const haloX = 18 + (count > 1 ? (scanPos / (count - 1)) * 64 : 32) * (1 - finaleW) + 32 * finaleW;

  const nearestIdx = finaleW > 0.5 ? -1 : Math.round(scanPos);
  const current = nearestIdx >= 0 ? config.items[nearestIdx] : null;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        fontFamily: skin.fontSans,
        color: skin.textPrimary,
        overflow: 'hidden',
      }}
    >
      {/* Living Rack-Focus Crossfading Photo Backdrop */}
      <AbsoluteFill
        style={{
          transform: `scale(${bgDolly.toFixed(4)})`,
          filter: skin.isLight ? 'blur(26px) brightness(1.06) saturate(1.1)' : 'blur(24px) brightness(0.36) saturate(1.25)',
          opacity: skin.isLight ? 0.24 : 0.92,
        }}
      >
        {config.items.map((item, idx) => {
          const dist = Math.abs(scanPos - idx);
          const bgW = finaleW > 0.5 ? (idx === 0 ? 1 : 0) : Math.exp(-(dist * dist) / 0.55);
          if (!item.image) return null;
          return (
            <Img
              key={`bg-${item.index}`}
              src={item.image}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: clamp01(bgW),
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Atmospheric Grid + Tracking Ambient Spotlight Halo */}
      <AbsoluteFill
        style={{
          backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 72px 72px, 72px 72px',
          opacity: skin.isLight ? 0.72 : 0.55,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${haloX.toFixed(1)}%`,
          top: '44%',
          width: 780,
          height: 520,
          marginLeft: -390,
          marginTop: -260,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.accentGlow} 0%, transparent 68%)`,
          opacity: skin.isLight ? 0.22 : 0.36,
          pointerEvents: 'none',
        }}
      />

      {/* Top Cinema Header */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 84,
          right: 84,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: easeOutCubic(u / 0.1),
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: skin.surfaceGlass,
            border: `1px solid ${skin.border}`,
            padding: '9px 20px',
            borderRadius: 999,
          }}
        >
          <div style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: skin.accent, boxShadow: `0 0 10px ${skin.accentGlow}` }} />
          <span style={{ fontFamily: skin.fontMono, fontSize: 15, letterSpacing: '0.16em', fontWeight: 800, color: skin.textSecondary }}>
            {config.headerTag}
          </span>
        </div>
        <span
          style={{
            fontFamily: skin.fontMono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.14em',
            color: skin.accentBright,
            border: `1px solid ${skin.borderStrong}`,
            backgroundColor: skin.accentSoft,
            padding: '8px 18px',
            borderRadius: 999,
          }}
        >
          {config.brandBadge}
        </span>
      </div>

      {/* 4 Living 3D Media Cards with Smooth Focus Wave & Neighbor Yield */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          top: 132,
          height: 676,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 32,
          transform: `scale(${stageBreathScale.toFixed(4)})`,
        }}
      >
        {config.items.map((item, idx) => {
          const dealP = easeOutCubic((u - idx * 0.028) / 0.13);
          const dist = Math.abs(scanPos - idx);
          const rawFocus = Math.exp(-(dist * dist) / 0.34) * focusActiveEnvelope;
          const highlightW = Math.max(rawFocus, finaleW * 0.85);

          // Smooth lateral neighbor yield: neighbors gently part away from active focus
          const signedDelta = idx - scanPos;
          const yieldShift = Math.tanh(signedDelta * 1.6) * (1 - rawFocus) * 44 * focusActiveEnvelope;
          const floatY = Math.sin(t * 1.55 + idx * 1.15) * 7;
          const fanTiltZ = (idx - (count - 1) / 2) * 2.8 * (1 - highlightW);
          const rotY = Math.max(-14, Math.min(14, -signedDelta * 9.5)) * (1 - rawFocus) * (1 - finaleW);
          const liftY = (1 - dealP) * 56 - 28 * rawFocus - 8 * finaleW + floatY;
          const cardScale = 0.90 + 0.20 * rawFocus + 0.10 * finaleW;
          const cardOp = dealP * (0.48 + 0.52 * highlightW);

          // Internal slow Ken-Burns push inside card image
          const imgScale = 1.04 + u * 0.08 + rawFocus * 0.04;
          // Specular sweep glides once across the card as focus passes through
          const sheenX = -130 + clamp01(1 - (idx - scanPos + 0.55) / 1.1) * 260;

          return (
            <div
              key={item.index}
              style={{
                width: 400,
                height: 576,
                borderRadius: 24,
                overflow: 'hidden',
                backgroundColor: skin.surfaceElevated,
                border: `1.5px solid ${highlightW > 0.45 ? skin.accent : skin.border}`,
                display: 'flex',
                flexDirection: 'column',
                opacity: cardOp,
                zIndex: Math.round(10 + rawFocus * 30),
                position: 'relative',
                transform: `perspective(1500px) translate3d(${yieldShift.toFixed(1)}px, ${liftY.toFixed(1)}px, ${(rawFocus * 64).toFixed(1)}px) rotate(${fanTiltZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${cardScale.toFixed(4)})`,
                boxShadow:
                  rawFocus > 0.45 || finaleW > 0.5
                    ? `0 32px 76px rgba(0,0,0,0.52), 0 0 36px ${skin.accentSoft}`
                    : '0 18px 42px rgba(0,0,0,0.34)',
              }}
            >
              {/* Upper Real Photography Media Window */}
              <div style={{ position: 'relative', height: '58%', overflow: 'hidden', backgroundColor: skin.bg }}>
                {item.image ? (
                  <Img
                    src={item.image}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transform: `scale(${imgScale.toFixed(4)})`,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      background: `linear-gradient(135deg, ${skin.surface}, ${skin.bg})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: skin.fontMono,
                      fontSize: 64,
                      fontWeight: 900,
                      color: skin.accent,
                    }}
                  >
                    {item.index}
                  </div>
                )}
                {/* Soft bottom vignette connecting photo into info panel */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(180deg, rgba(0,0,0,0.08) 0%, transparent 55%, ${skin.surfaceElevated} 100%)`,
                  }}
                />
                {/* Index pill */}
                <div
                  style={{
                    position: 'absolute',
                    top: 18,
                    left: 18,
                    padding: '6px 13px',
                    borderRadius: 999,
                    backgroundColor: 'rgba(10, 14, 22, 0.72)',
                    border: `1px solid ${highlightW > 0.45 ? skin.accent : 'rgba(255,255,255,0.2)'}`,
                    fontFamily: skin.fontMono,
                    fontSize: 13,
                    fontWeight: 900,
                    letterSpacing: '0.12em',
                    color: highlightW > 0.45 ? skin.accentBright : '#F8FAFC',
                  }}
                >
                  SECTOR {item.index}
                </div>
              </div>

              {/* Lower Editorial Spec Panel */}
              <div style={{ flex: 1, padding: '20px 26px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 800, letterSpacing: '0.16em', color: highlightW > 0.45 ? skin.accentBright : skin.textMuted }}>
                    {item.en}
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 900, marginTop: 6, lineHeight: 1.18, color: skin.textPrimary }}>
                    {item.zh}
                  </div>
                </div>
                <div style={{ fontSize: 17, color: skin.textSecondary, lineHeight: 1.45, borderTop: `1px solid ${skin.border}`, paddingTop: 14 }}>
                  {item.spec}
                </div>
              </div>

              {/* Specular Glass Glint Sweep */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(112deg, transparent 36%, rgba(255,255,255,0.22) 50%, transparent 64%)',
                  transform: `translateX(${sheenX.toFixed(1)}%)`,
                  opacity: rawFocus * 0.75,
                  pointerEvents: 'none',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Synced Cinema Bottom HUD Dock with 4-Segment Progress Rail */}
      <div
        style={{
          position: 'absolute',
          left: 84,
          right: 84,
          bottom: 58,
          height: 118,
          backgroundColor: skin.surfaceGlass,
          border: `1px solid ${skin.borderStrong}`,
          borderRadius: 18,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: easeOutCubic((u - 0.04) / 0.1),
        }}
      >
        {/* Top 4-Segment Progress Track */}
        <div style={{ display: 'flex', gap: 6, padding: '0 24px', height: 4, width: '100%' }}>
          {config.items.map((item, idx) => {
            const segFill = finaleW > 0.5 ? 1 : clamp01(scanPos - idx + 0.5);
            return (
              <div key={`seg-${item.index}`} style={{ flex: 1, height: 4, backgroundColor: skin.border, borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ width: `${(segFill * 100).toFixed(1)}%`, height: '100%', backgroundColor: skin.accent }} />
              </div>
            );
          })}
        </div>

        {/* Single-Row Clean Info Layout */}
        <div style={{ flex: 1, padding: '0 34px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, minWidth: 0 }}>
            <span
              style={{
                flexShrink: 0,
                fontFamily: skin.fontMono,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: '0.1em',
                color: skin.accentContrastText,
                backgroundColor: skin.accent,
                padding: '7px 16px',
                borderRadius: 8,
                whiteSpace: 'nowrap',
              }}
            >
              {current ? `SECTOR ${current.index}` : 'ALL SECTORS'}
            </span>
            <span style={{ fontSize: 28, fontWeight: 900, whiteSpace: 'nowrap', color: skin.textPrimary }}>
              {current ? `${current.en} · ${current.zh}` : config.finaleTitle}
            </span>
          </div>
          <span style={{ fontSize: 20, color: skin.textSecondary, whiteSpace: 'nowrap' }}>
            {current ? current.spec : config.finaleSpec}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
}
