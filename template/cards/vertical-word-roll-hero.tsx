import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'NEXT-GEN CREATIVE WORKFLOW',
  prefix: '让每一次表达自带',
  words: ['清晰度', '节奏感', '辨识度', '电影感'],
  subline: '从品牌发布会到深度科普 · 一句话锁死观众注意力',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 126,
};

function solveRollIndex(frame: number, totalWords: number): number {
  const maxIdx = Math.max(0, totalWords - 1);
  if (frame < 18) return 0;
  // Decelerating multi-step roll: fast 0->1, medium 1->2, emphatic overshoot settle 2->3
  const s1 = interpolate(frame, [18, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.55, 0, 0.25, 1),
  });
  const s2 = interpolate(frame, [38, 53], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.45, 0, 0.2, 1),
  });
  const s3 = interpolate(frame, [62, 84], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1.14, 0.36, 1),
  });
  return Math.min(maxIdx + 0.14, s1 + s2 + s3);
}

export default function VerticalWordRollHero({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const skin = getSkin(skinId);
  const words = config.words.length >= 4 ? config.words.slice(0, 4) : [...config.words, '电影感'];

  const enter = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const rollPos = solveRollIndex(frame, words.length);
  const prevPos = solveRollIndex(Math.max(0, frame - 1), words.length);
  const velocity = Math.abs(rollPos - prevPos);
  const motionBlur = Math.min(8, velocity * 42);
  const stretchY = 1 + Math.min(0.18, velocity * 0.9);

  const lockMix = interpolate(frame, [78, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const subOp = interpolate(frame, [84, 98], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const slotH = 148;
  const currentStep = Math.min(words.length - 1, Math.round(rollPos));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 44,
        overflow: 'hidden',
      }}
    >
      {/* Top Eyebrow */}
      <div
        style={{
          fontFamily: skin.fontMono,
          fontSize: 20,
          fontWeight: 800,
          letterSpacing: '0.18em',
          color: skin.accentBright,
          opacity: enter,
          transform: `translateY(${((1 - enter) * 16).toFixed(1)}px)`,
        }}
      >
        {config.eyebrow}
      </div>

      {/* Main Headline Row: Locked Prefix + Rolling Slot Capsule */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 32,
          opacity: enter,
          transform: `translateY(${((1 - enter) * 24).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            letterSpacing: '-0.025em',
            color: skin.textPrimary,
            whiteSpace: 'nowrap',
          }}
        >
          {config.prefix}
        </div>

        {/* Rolling Capsule Slot */}
        <div
          style={{
            position: 'relative',
            height: slotH,
            minWidth: 380,
            padding: '0 44px',
            borderRadius: 28,
            overflow: 'hidden',
            backgroundColor: lockMix > 0.5 ? skin.accent : skin.surface,
            border: `3px solid ${lockMix > 0.2 ? skin.accentBright : skin.borderStrong}`,
            boxShadow:
              lockMix > 0.35
                ? `0 22px 66px rgba(0,0,0,0.42), 0 0 48px ${skin.accentGlow}`
                : '0 20px 54px rgba(0,0,0,0.32)',
            transform: `scale(${(1 + 0.04 * Math.sin(lockMix * Math.PI)).toFixed(3)})`,
          }}
        >
          {/* Vertical Moving Ribbon */}
          <div
            style={{
              transform: `translateY(${(-rollPos * slotH).toFixed(1)}px) scaleY(${stretchY.toFixed(3)})`,
              filter: motionBlur > 0.2 ? `blur(${motionBlur.toFixed(1)}px)` : 'none',
            }}
          >
            {words.map((w, idx) => (
              <div
                key={`${w}-${idx}`}
                style={{
                  height: slotH,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 92,
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  color:
                    idx === words.length - 1 && lockMix > 0.5
                      ? skin.accentContrastText
                      : skin.accentBright,
                  whiteSpace: 'nowrap',
                }}
              >
                {w}
              </div>
            ))}
          </div>

          {/* Subtle top/bottom cylindrical roll mask shadows */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to bottom, rgba(0,0,0,0.22) 0%, transparent 24%, transparent 76%, rgba(0,0,0,0.22) 100%)',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>

      {/* Step Counter Dots */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: enter }}>
        {words.map((w, idx) => (
          <div
            key={w}
            style={{
              width: idx === currentStep ? 44 : 12,
              height: 10,
              borderRadius: 99,
              backgroundColor: idx === currentStep ? skin.accent : skin.border,
            }}
          />
        ))}
      </div>

      {/* Subline Reveal on Final Lock */}
      <div
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: skin.textSecondary,
          opacity: subOp,
          transform: `translateY(${((1 - subOp) * 16).toFixed(1)}px)`,
          letterSpacing: '0.02em',
        }}
      >
        {config.subline}
      </div>
    </AbsoluteFill>
  );
}
