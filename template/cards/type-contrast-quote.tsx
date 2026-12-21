import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  tag: 'THE CORE RULE',
  leadLine: '模型一直在换，',
  heroLinePrefix: '你攒下的模板却是',
  heroHighlight: '永远属于自己的',
  footer: '只做一次 · 长期资产复用',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 90,
};

export default function TypeContrastQuote({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const cardEnter = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });
  const line1 = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 170 } });
  const line2 = spring({ frame: Math.max(0, frame - 16), fps, config: { damping: 16, stiffness: 160 } });
  const pill = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 14, stiffness: 200 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 1320,
          padding: '64px 76px',
          borderRadius: 30,
          backgroundColor: skin.surface,
          border: `2px solid ${skin.borderStrong}`,
          boxShadow: `0 30px 80px rgba(0,0,0,0.48), 0 0 40px ${skin.accentSoft}`,
          transform: `scale(${interpolate(cardEnter, [0, 1], [0.92, 1])})`,
          opacity: cardEnter,
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 34,
          }}
        >
          <span
            style={{
              padding: '6px 16px',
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
            {config.tag}
          </span>
          <span style={{ fontSize: 64, lineHeight: 0.6, fontWeight: 900, color: skin.accent }}>“</span>
        </div>

        <div
          style={{
            fontSize: 44,
            fontWeight: 500,
            color: skin.textSecondary,
            marginBottom: 18,
            transform: `translateY(${interpolate(line1, [0, 1], [16, 0])}px)`,
            opacity: line1,
          }}
        >
          {config.leadLine}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 18,
            fontSize: 66,
            fontWeight: 900,
            color: skin.textPrimary,
            lineHeight: 1.25,
            transform: `translateY(${interpolate(line2, [0, 1], [20, 0])}px)`,
            opacity: line2,
          }}
        >
          <span>{config.heroLinePrefix}</span>
          <span
            style={{
              padding: '8px 26px',
              borderRadius: 18,
              backgroundColor: skin.accent,
              color: skin.accentContrastText,
              boxShadow: `0 12px 32px ${skin.accentGlow}`,
              transform: `scale(${interpolate(pill, [0, 1], [0.85, 1])})`,
              opacity: pill,
            }}
          >
            {config.heroHighlight}
          </span>
        </div>

        <div
          style={{
            marginTop: 44,
            paddingTop: 22,
            borderTop: `1px solid ${skin.border}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 20,
            color: skin.textMuted,
            fontFamily: skin.fontMono,
          }}
        >
          <span>{config.footer}</span>
          <span style={{ color: skin.accentBright }}>● ASSET LOCKED</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}
