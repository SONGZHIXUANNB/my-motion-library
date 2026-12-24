import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId, ThemeSkin } from '../skins';

export interface FanPhotoCard {
  tag: string;
  title: string;
  caption: string;
  imageSrc?: string;
}

export const CONFIG: {
  eyebrow: string;
  headline: string;
  focusIndex: number;
  cards: FanPhotoCard[];
} = {
  eyebrow: 'PHOTO DECK · DEAL & SPOTLIGHT',
  headline: '五大实拍应用场景精选',
  focusIndex: 2,
  cards: [
    { tag: 'AUTO', title: '汽车结构件', caption: '高频批量无毛刺切割', imageSrc: '' },
    { tag: 'STEEL', title: '重工钢构', caption: '厚板坡口一次成型', imageSrc: '' },
    { tag: 'PRECISION', title: '高反紫铜精密件', caption: '±0.02mm 镜面直出 · 主推方案', imageSrc: '' },
    { tag: 'TUBE', title: '型材管件', caption: '双卡盘全自动零尾料', imageSrc: '' },
    { tag: 'ENERGY', title: '新能源托盘', caption: '大台面连续满产交付', imageSrc: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 144,
};

function PhotoMockSurface({ idx, skin }: { idx: number; skin: ThemeSkin }) {
  const grads = [
    ['#273449', '#0E141F'],
    ['#362419', '#140E0A'],
    ['#1A2E38', '#0A1318'],
    ['#2E1E36', '#110B15'],
    ['#1B3127', '#0B1510'],
  ];
  const [a, b] = grads[idx % grads.length];
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: `radial-gradient(circle at 30% 28%, ${a} 0%, ${b} 80%)`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg viewBox="0 0 360 440" style={{ width: '100%', height: '100%' }}>
        <circle cx="180" cy="170" r="105" fill="none" stroke={skin.accent} strokeWidth="1.5" opacity="0.28" />
        <rect x="44" y="112" width="272" height="148" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
        <path
          d={
            idx % 2 === 0
              ? 'M 72 222 L 154 148 L 216 196 L 288 134'
              : 'M 72 185 Q 180 112 288 192'
          }
          fill="none"
          stroke={skin.accentBright}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="288" cy={idx % 2 === 0 ? 134 : 192} r="9" fill={skin.accentBright} />
        <line x1="44" y1="296" x2="316" y2="296" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export default function PhotoDeckFan({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const cards = config.cards.slice(0, 5);
  const focusIdx = Math.max(0, Math.min(cards.length - 1, config.focusIndex));

  // Deck-level anticipation press before deal begins (f6..f16)
  const pressDown = interpolate(frame, [6, 13, 18], [0, 34, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // Spotlight spring starting at f68
  const focusSpring = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const fanTargets = [
    { x: -560, y: 58, rot: -13 },
    { x: -285, y: 14, rot: -6.5 },
    { x: 0, y: -4, rot: 0 },
    { x: 285, y: 14, rot: 6.5 },
    { x: 560, y: 58, rot: 13 },
  ];
  // Hard-accelerating deal start frames
  const dealCues = [16, 22, 27, 31, 34];

  const captionOp = interpolate(frame, [78, 92], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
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
      {/* Header */}
      <div style={{ position: 'absolute', top: 54, left: 96, right: 96, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 17, fontWeight: 800, letterSpacing: '0.14em', color: skin.accentBright, marginBottom: 8 }}>
            {config.eyebrow}
          </div>
          <div style={{ fontSize: 48, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.02em' }}>
            {config.headline}
          </div>
        </div>
        <div
          style={{
            fontFamily: skin.fontMono,
            fontSize: 18,
            fontWeight: 800,
            color: skin.accentBright,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: skin.accentSoft,
            border: `1px solid ${skin.borderStrong}`,
          }}
        >
          FOCUS 0{focusIdx + 1} / 0{cards.length}
        </div>
      </div>

      {/* 5-Card Fan Stage */}
      <div style={{ position: 'absolute', inset: 0, perspective: 1400 }}>
        {cards.map((card, i) => {
          const cue = dealCues[i];
          const dealP = interpolate(frame, [cue, cue + 14], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.22, 1.08, 0.36, 1),
          });
          const target = fanTargets[i];

          // Initial stacked deck coordinates (bottom center with crisp physical layer offset)
          const stackX = (i - 2) * 5;
          const stackY = 230 - i * 8 + pressDown;
          const stackRot = (i - 2) * 1.4;

          // Parabolic arc lift mid-flight
          const arcLift = Math.sin(Math.min(1, Math.max(0, dealP)) * Math.PI) * -95;

          // Spotlight parting offset + lift
          const isFocus = i === focusIdx;
          const sideSign = i < focusIdx ? -1 : i > focusIdx ? 1 : 0;
          const partX = sideSign * 78 * focusSpring;
          const partY = isFocus ? -38 * focusSpring : 28 * focusSpring;

          const curX = interpolate(dealP, [0, 1], [stackX, target.x]) + partX;
          const curY = interpolate(dealP, [0, 1], [stackY, target.y]) + arcLift + partY;
          const curRot = interpolate(dealP, [0, 1], [stackRot, target.rot]) * (isFocus ? 1 - focusSpring : 1);
          const curScale = isFocus
            ? 1 + 0.26 * focusSpring
            : 1 - 0.08 * focusSpring;
          const dimBrightness = isFocus ? 1 : 1 - 0.44 * focusSpring;
          const blurPx = isFocus ? 0 : 2.2 * focusSpring;
          const zIdx = isFocus ? 30 : 10 + i;

          return (
            <div
              key={card.title}
              style={{
                position: 'absolute',
                left: '50%',
                top: '55%',
                width: 344,
                height: 454,
                marginLeft: -172,
                marginTop: -227,
                zIndex: zIdx,
                transform: `translate(${curX.toFixed(1)}px, ${curY.toFixed(1)}px) rotate(${curRot.toFixed(2)}deg) scale(${curScale.toFixed(3)})`,
                filter: `brightness(${dimBrightness.toFixed(2)})${blurPx > 0.15 ? ` blur(${blurPx.toFixed(1)}px)` : ''}`,
                borderRadius: 22,
                overflow: 'hidden',
                backgroundColor: skin.surface,
                border: `2.5px solid ${isFocus && focusSpring > 0.35 ? skin.accentBright : skin.border}`,
                boxShadow:
                  isFocus && focusSpring > 0.35
                    ? `0 34px 86px rgba(0,0,0,0.58), 0 0 36px ${skin.accentGlow}`
                    : '0 22px 48px rgba(0,0,0,0.4)',
              }}
            >
              {card.imageSrc ? (
                <Img src={card.imageSrc} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <PhotoMockSurface idx={i} skin={skin} />
              )}

              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: '44px 24px 22px',
                  background: 'linear-gradient(to top, rgba(8,11,18,0.94) 0%, rgba(8,11,18,0.52) 60%, transparent 100%)',
                }}
              >
                <div style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 800, letterSpacing: '0.12em', color: skin.accentBright, marginBottom: 6 }}>
                  0{i + 1} · {card.tag}
                </div>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#F8FAFC' }}>{card.title}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom focused caption pill */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 46,
          transform: `translate(-50%, ${((1 - captionOp) * 14).toFixed(1)}px)`,
          opacity: captionOp,
          padding: '14px 32px',
          borderRadius: 999,
          backgroundColor: skin.surface,
          border: `1.5px solid ${skin.borderStrong}`,
          boxShadow: '0 14px 36px rgba(0,0,0,0.34)',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: skin.accent }} />
        <span style={{ fontSize: 22, fontWeight: 800, color: skin.textPrimary }}>
          {cards[focusIdx].title} — {cards[focusIdx].caption}
        </span>
      </div>
    </AbsoluteFill>
  );
}
