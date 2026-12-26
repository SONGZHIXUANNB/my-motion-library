import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'OVER-THE-SHOULDER · 3D HOLOGRAM DECK',
  hostName: '主讲人视角',
  hostCutoutImage: '',
  deck: [
    { index: '01', tag: 'INSIGHT 01', title: '打破扁平 PPT 视觉疲劳', metric: '3D DEPTH', desc: '让核心画面直接悬浮于讲者肩侧空间', image: '' },
    { index: '02', tag: 'INSIGHT 02', title: '双层实拍 × 数据同频', metric: 'LIVE SYNC', desc: '真实影像承载情绪，精炼指标锁住论点', image: '' },
    { index: '03', tag: 'INSIGHT 03', title: '丝滑抛牌零硬切连贯感', metric: '60 FPS', desc: '纯 GPU 合成 3D 翻涌，全程呼吸不僵死', image: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 204,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function HostShoulderHologramDeck({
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

  // Two smooth card-toss transitions cycling deck 0 -> 1 -> 2
  const toss1 = easeInOutQuart((u - 0.28) / 0.20);
  const toss2 = easeInOutQuart((u - 0.60) / 0.20);
  const deckPhase = toss1 + toss2; // 0 -> 1 -> 2

  const hostScale = 1.0 + u * 0.048;
  const hostFloatY = Math.sin(t * 1.15) * 5;
  const count = Math.max(1, config.deck.length);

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
      {/* Left Ambient Studio Glow Behind Host */}
      <div
        style={{
          position: 'absolute',
          left: '22%',
          top: '56%',
          width: 720,
          height: 720,
          marginLeft: -360,
          marginTop: -360,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.accentSoft} 0%, transparent 68%)`,
          opacity: skin.isLight ? 0.45 : 0.72,
          pointerEvents: 'none',
        }}
      />

      {/* Right Hologram Floor Glow Beneath Floating Deck */}
      <div
        style={{
          position: 'absolute',
          left: '64%',
          bottom: 72,
          width: 760,
          height: 110,
          marginLeft: -380,
          borderRadius: '50%',
          background: `radial-gradient(ellipse at center, ${skin.accentGlow} 0%, transparent 72%)`,
          opacity: skin.isLight ? 0.18 : 0.34,
          pointerEvents: 'none',
        }}
      />

      {/* Top Bar */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 72,
          right: 72,
          zIndex: 35,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterP,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1px solid ${skin.borderStrong}`,
            fontFamily: skin.fontMono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '0.16em',
            color: skin.accentBright,
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: skin.accent }} />
          {config.eyebrow}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {config.deck.map((d, idx) => {
            const active = Math.round(deckPhase) === idx;
            return (
              <div
                key={`dot-${d.index}`}
                style={{
                  width: active ? 42 : 12,
                  height: 8,
                  borderRadius: 99,
                  backgroundColor: active ? skin.accent : skin.border,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* LEFT-THIRD PRESENTER (Looking Right Toward Floating Deck) */}
      <div
        style={{
          position: 'absolute',
          left: 24,
          bottom: -14,
          width: 720,
          height: 920,
          zIndex: 18,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: enterP,
          transform: `translate3d(0, ${hostFloatY.toFixed(1)}px, 0) scale(${hostScale.toFixed(4)})`,
          transformOrigin: '45% 100%',
        }}
      >
        {config.hostCutoutImage ? (
          <Img
            src={config.hostCutoutImage}
            style={{
              height: '100%',
              width: 'auto',
              objectFit: 'contain',
              transform: 'scaleX(-1)',
              filter: `drop-shadow(0 24px 52px rgba(0,0,0,0.62)) drop-shadow(0 0 24px ${skin.accentSoft})`,
            }}
          />
        ) : (
          <svg viewBox="0 0 420 560" style={{ height: '92%', width: 'auto' }}>
            <ellipse cx="210" cy="148" rx="64" ry="78" fill={skin.surfaceElevated} stroke={skin.accent} strokeWidth="2.5" />
            <path d="M 54 560 C 60 360, 110 264, 210 264 C 310 264, 360 360, 366 560 Z" fill={skin.surfaceElevated} stroke={skin.accent} strokeWidth="2.5" />
          </svg>
        )}
      </div>

      {/* Host Live Voice Indicator Badge (Bottom Left) */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          bottom: 52,
          zIndex: 30,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 20px',
          borderRadius: 999,
          backgroundColor: 'rgba(10, 14, 22, 0.82)',
          border: `1px solid ${skin.borderStrong}`,
          opacity: enterP,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, height: 20 }}>
          {[0, 1, 2, 3].map((b) => (
            <span
              key={b}
              style={{
                width: 4,
                height: 6 + Math.abs(Math.sin(t * 7.2 + b * 1.3)) * 14,
                borderRadius: 99,
                backgroundColor: skin.accentBright,
              }}
            />
          ))}
        </div>
        <span style={{ fontSize: 16, fontWeight: 800, color: '#F8FAFC' }}>{config.hostName}</span>
      </div>

      {/* RIGHT 58% OVER-THE-SHOULDER 3D FLOATING GLASS CARD DECK */}
      <div
        style={{
          position: 'absolute',
          left: '41%',
          right: 76,
          top: 138,
          bottom: 118,
          zIndex: 20,
        }}
      >
        {config.deck.map((item, idx) => {
          // Relative slot in circular deck: 0 = front active, 1 = mid behind, 2 = deep behind
          // As card leaves slot 0 (rel < 0 -> -1), it executes a smooth upward-right arc toss & tucks behind!
          const rawRel = idx - deckPhase;
          let slotX = 0;
          let slotY = 0;
          let slotZ = 0;
          let rotY = -12;
          let rotZ = 0;
          let scale = 1;
          let op = 1;
          let zIdx = 20;

          if (rawRel >= 0) {
            // Waiting in stack behind front card (0 -> 1 -> 2)
            slotX = rawRel * 62;
            slotY = rawRel * -26;
            slotZ = -rawRel * 110;
            rotY = -11 - rawRel * 3.5;
            scale = 1 - rawRel * 0.085;
            op = 1 - rawRel * 0.28;
            zIdx = 25 - Math.round(rawRel * 6);
          } else {
            // Tossed card arcs smoothly outward then tucks cleanly into the back of the stack
            const tossP = clamp01(-rawRel);
            const arc = Math.sin(tossP * Math.PI);
            const backDepth = count - 1;
            slotX = -arc * 165 + tossP * (backDepth * 62);
            slotY = -arc * 115 + tossP * (backDepth * -26);
            slotZ = -tossP * (backDepth * 110);
            rotY = -11 + arc * 14 - tossP * (backDepth * 3.5);
            rotZ = -arc * 7;
            scale = 1 - tossP * (backDepth * 0.085);
            op = 1 - tossP * 0.56;
            zIdx = tossP < 0.42 ? 28 : 10 - idx;
          }

          const isFront = Math.abs(rawRel) < 0.35;
          const floatY = Math.sin(t * 1.55 + idx * 1.2) * 8;
          const imgScale = 1.04 + u * 0.08;

          return (
            <div
              key={item.index}
              style={{
                position: 'absolute',
                left: 60,
                top: 44,
                width: 820,
                height: 680,
                borderRadius: 28,
                overflow: 'hidden',
                backgroundColor: skin.surfaceElevated,
                border: `2px solid ${isFront ? skin.accent : skin.border}`,
                boxShadow: isFront
                  ? `0 36px 88px rgba(0,0,0,0.56), 0 0 42px ${skin.accentSoft}`
                  : '0 20px 48px rgba(0,0,0,0.36)',
                zIndex: zIdx,
                opacity: enterP * clamp01(op),
                display: 'flex',
                flexDirection: 'column',
                transform: `perspective(1600px) translate3d(${slotX.toFixed(1)}px, ${(slotY + floatY + (1 - enterP) * 44).toFixed(1)}px, ${slotZ.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
              }}
            >
              {/* Card Real Photography Hero (Upper 58%) */}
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
                  <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${skin.surface}, ${skin.bg})` }} />
                )}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(180deg, rgba(0,0,0,0.12) 0%, transparent 52%, ${skin.surfaceElevated} 100%)`,
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 24,
                    left: 26,
                    right: 26,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      padding: '6px 14px',
                      borderRadius: 999,
                      backgroundColor: 'rgba(10, 14, 22, 0.78)',
                      border: `1px solid ${skin.accent}`,
                      fontFamily: skin.fontMono,
                      fontSize: 14,
                      fontWeight: 900,
                      color: skin.accentBright,
                      letterSpacing: '0.14em',
                    }}
                  >
                    {item.tag}
                  </span>
                  <span
                    style={{
                      padding: '6px 14px',
                      borderRadius: 999,
                      backgroundColor: skin.accent,
                      fontFamily: skin.fontMono,
                      fontSize: 14,
                      fontWeight: 900,
                      color: skin.accentContrastText,
                    }}
                  >
                    {item.metric}
                  </span>
                </div>
              </div>

              {/* Card Editorial Bottom Panel */}
              <div style={{ flex: 1, padding: '24px 36px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 40, fontWeight: 900, color: skin.textPrimary, lineHeight: 1.15 }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 21, color: skin.textSecondary, marginTop: 12, lineHeight: 1.45 }}>
                    {item.desc}
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${skin.border}`, paddingTop: 16 }}>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 800, color: skin.textMuted, letterSpacing: '0.14em' }}>
                    CARD {item.index} / 0{count}
                  </span>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 900, color: skin.accentBright }}>
                    HOLOGRAM DECK ▸
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
