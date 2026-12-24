import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  chapterCode: 'CHAPTER 01',
  prefix: '01 /',
  title: 'Precision',
  period: '.',
  lead: '把核心主题钉在左上角，下方空间直接展开论据与产品证据',
  cards: [
    { tag: 'SPEED', metric: '230 r/min', desc: '双卡盘高频同步加速' },
    { tag: 'QUALITY', metric: '±0.02 mm', desc: '镜面无毛刺一次成型' },
    { tag: 'UPTIME', metric: '24/7', desc: '连续重载稳定交付' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 126,
};

export default function TitleDemoteLabel({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  // 1. Entrance rise (f0..16) + stand-firm hold (f16..38)
  const rise = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const periodPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 12, stiffness: 220 },
  });
  const holdPush = interpolate(frame, [16, 38], [1, 1.018], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Single continuous asymmetric demote tween (f38..64)
  const demote = interpolate(frame, [38, 64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.6, 0, 0.18, 1),
  });
  const eyebrowOp = interpolate(frame, [0, 12, 38, 45], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eyebrowTrack = interpolate(frame, [0, 18], [0.34, 0.18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const titleX = interpolate(demote, [0, 1], [960, 224]);
  const titleY = interpolate(demote, [0, 1], [540, 134]);
  const titleScale = interpolate(demote, [0, 1], [holdPush, 0.24]);
  const centerShiftX = -(1 - demote) * 50; // smoothly zeroes out so left-aligned at destination

  const prefixWipe = interpolate(frame, [52, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 3. Content grows mid-flight (starts at f50 = demote start + 12f)
  const ruleW = interpolate(frame, [56, 76], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const leadP = interpolate(frame, [50, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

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
      {/* Center eyebrow that fades out on takeoff */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 392,
          transform: 'translateX(-50%)',
          fontFamily: skin.fontMono,
          fontSize: 20,
          fontWeight: 800,
          letterSpacing: `${eyebrowTrack.toFixed(3)}em`,
          color: skin.accentBright,
          opacity: eyebrowOp,
        }}
      >
        {config.chapterCode}
      </div>

      {/* Left prefix "01 /" wiping in right before title lands */}
      <div
        style={{
          position: 'absolute',
          left: 112,
          top: 134,
          transform: 'translateY(-50%)',
          fontFamily: skin.fontMono,
          fontSize: 42,
          fontWeight: 900,
          color: skin.accentBright,
          clipPath: `inset(0 ${((1 - prefixWipe) * 100).toFixed(1)}% 0 0)`,
          opacity: prefixWipe,
        }}
      >
        {config.prefix}
      </div>

      {/* Hero Title -> Continuous Demote to Section Label */}
      <div
        style={{
          position: 'absolute',
          left: titleX,
          top: titleY,
          transformOrigin: 'left center',
          transform: `translate(${centerShiftX.toFixed(2)}%, -50%) scale(${titleScale.toFixed(4)})`,
          overflow: 'hidden',
          padding: '8px 6px',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'baseline',
            fontSize: 210,
            fontWeight: 900,
            letterSpacing: '-0.035em',
            lineHeight: 1.0,
            color: skin.textPrimary,
            transform: `translateY(${((1 - rise) * 115).toFixed(1)}%)`,
            opacity: rise,
            whiteSpace: 'nowrap',
          }}
        >
          <span>{config.title}</span>
          <span
            style={{
              display: 'inline-block',
              color: skin.accent,
              transform: `scale(${periodPop.toFixed(3)})`,
              transformOrigin: 'center bottom',
            }}
          >
            {config.period}
          </span>
        </div>
      </div>

      {/* Full-width architectural rule below landed label */}
      <div
        style={{
          position: 'absolute',
          left: 112,
          top: 196,
          width: 1696,
          height: 2,
          backgroundColor: skin.border,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${ruleW.toFixed(1)}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${skin.accent}, ${skin.borderStrong})`,
          }}
        />
      </div>

      {/* Editorial lead sentence */}
      <div
        style={{
          position: 'absolute',
          left: 112,
          right: 112,
          top: 256,
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.32,
          color: skin.textPrimary,
          opacity: leadP,
          transform: `translateY(${((1 - leadP) * 28).toFixed(1)}px)`,
        }}
      >
        {config.lead}
      </div>

      {/* 3 Staggered Proof Cards growing cleanly underneath */}
      <div
        style={{
          position: 'absolute',
          left: 112,
          right: 112,
          top: 430,
          bottom: 104,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 32,
        }}
      >
        {config.cards.map((card, idx) => {
          const startF = 56 + idx * 7;
          const cp = interpolate(frame, [startF, startF + 20], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          return (
            <div
              key={card.tag}
              style={{
                borderRadius: 24,
                backgroundColor: skin.surface,
                border: `1.5px solid ${idx === 0 ? skin.borderStrong : skin.border}`,
                padding: '44px 40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: cp,
                transform: `translateY(${((1 - cp) * 34).toFixed(1)}px)`,
                clipPath: `inset(0 ${((1 - cp) * 35).toFixed(1)}% 0 0 round 24px)`,
                boxShadow: '0 22px 54px rgba(0,0,0,0.22)',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignSelf: 'flex-start',
                  padding: '7px 16px',
                  borderRadius: 999,
                  backgroundColor: skin.accentSoft,
                  border: `1px solid ${skin.borderStrong}`,
                  color: skin.accentBright,
                  fontFamily: skin.fontMono,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                }}
              >
                0{idx + 1} · {card.tag}
              </div>
              <div
                style={{
                  fontFamily: skin.fontMono,
                  fontSize: 72,
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  color: skin.textPrimary,
                }}
              >
                {card.metric}
              </div>
              <div style={{ fontSize: 24, color: skin.textSecondary, lineHeight: 1.45, fontWeight: 600 }}>
                {card.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
