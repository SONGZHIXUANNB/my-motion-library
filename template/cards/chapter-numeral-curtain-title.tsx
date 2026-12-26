import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  numeral: '01',
  eyebrow: 'CHAPTER ONE · 第一篇章',
  title: '重塑空间表达',
  subtitle: '当三维运镜与声音美学严丝合缝，每一帧都是电影。',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 120,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function ChapterNumeralCurtainTitle({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const skin = getSkin(skinId);

  const u = clamp01(frame / Math.max(1, durationInFrames - 1));
  const bgP = easeOutCubic(u / 0.24);
  const lineP = easeInOutQuart((u - 0.08) / 0.26);
  const titleP = easeOutCubic((u - 0.16) / 0.28);
  const subP = easeOutCubic((u - 0.34) / 0.24);

  // Opposite slow horizontal parallax + continuous breathing dolly
  const numeralX = -56 + u * 112;
  const fgX = 16 - u * 32;
  const camScale = 0.98 + u * 0.055;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 72px 72px, 72px 72px',
        fontFamily: skin.fontSans,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Radial Aura */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 960,
          height: 540,
          marginLeft: -480,
          marginTop: -270,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.accentGlow} 0%, transparent 66%)`,
          opacity: (skin.isLight ? 0.14 : 0.24) * bgP,
          pointerEvents: 'none',
        }}
      />

      {/* Giant Background Watermark Chapter Numeral (Counter-Parallax) */}
      <div
        style={{
          position: 'absolute',
          fontFamily: skin.fontMono,
          fontSize: 560,
          fontWeight: 900,
          lineHeight: 0.85,
          letterSpacing: '-0.04em',
          color: skin.isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.055)',
          opacity: bgP,
          transform: `translate3d(${numeralX.toFixed(1)}px, 0, 0) scale(${(1.0 + u * 0.04).toFixed(4)})`,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        {config.numeral}
      </div>

      {/* Centered Editorial Chapter Lockup */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translate3d(${fgX.toFixed(1)}px, 0, 0) scale(${camScale.toFixed(4)})`,
        }}
      >
        <div
          style={{
            fontFamily: skin.fontMono,
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: '0.32em',
            color: skin.accentBright,
            opacity: titleP,
            transform: `translateY(${((1 - titleP) * 20).toFixed(1)}px)`,
          }}
        >
          {config.eyebrow}
        </div>

        <div
          style={{
            fontSize: 112,
            fontWeight: 900,
            color: skin.textPrimary,
            lineHeight: 1.12,
            marginTop: 22,
            letterSpacing: `${(0.18 - titleP * 0.10).toFixed(3)}em`,
            opacity: titleP,
            transform: `translateY(${((1 - titleP) * 32).toFixed(1)}px)`,
          }}
        >
          {config.title}
        </div>

        {/* Expanding Golden Hairline Divider */}
        <div
          style={{
            marginTop: 30,
            width: `${(lineP * 420).toFixed(1)}px`,
            height: 3,
            borderRadius: 2,
            background: `linear-gradient(90deg, transparent, ${skin.accentBright}, transparent)`,
            boxShadow: `0 0 18px ${skin.accentGlow}`,
          }}
        />

        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            fontWeight: 600,
            color: skin.textSecondary,
            letterSpacing: '0.06em',
            opacity: subP,
            transform: `translateY(${((1 - subP) * 18).toFixed(1)}px)`,
          }}
        >
          {config.subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
}
