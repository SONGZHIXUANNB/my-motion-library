import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'BREAKING PARADIGM · 破局宣言',
  topLine: '不止于快，',
  bottomLine: '重新定义电影级标准',
  subline: 'NEXT-GEN CINEMATIC COMMERCIAL ENGINE',
  image: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 108,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function LaserSlashHeadline({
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
  const slashRaw = clamp01((u - 0.16) / 0.24);
  const slashP = easeInOutQuart(slashRaw);
  const flarePeak = slashRaw > 0 && slashRaw < 1 ? Math.pow(Math.sin(slashRaw * Math.PI), 0.8) : 0;
  const textP = easeOutCubic((u - 0.24) / 0.24);
  const subP = easeOutCubic((u - 0.42) / 0.22);

  const imgScale = 1.04 + u * 0.085;
  const fgScale = 0.97 + u * 0.06;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: '#05070C', fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {/* Full-Bleed Dramatic Commercial Photo */}
      {config.image ? (
        <Img
          src={config.image}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.42) contrast(1.14) saturate(1.1)',
            transform: `scale(${imgScale.toFixed(4)})`,
          }}
        />
      ) : (
        <AbsoluteFill style={{ background: skin.bgRadial }} />
      )}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, ${skin.accentSoft} 0%, rgba(5,7,12,0.82) 72%)`,
        }}
      />

      {/* Centered Split-Slash Typographic Climax */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          transform: `scale(${fgScale.toFixed(4)})`,
        }}
      >
        <div
          style={{
            fontFamily: skin.fontMono,
            fontSize: 18,
            fontWeight: 900,
            letterSpacing: '0.28em',
            color: skin.accentBright,
            opacity: easeOutCubic(u / 0.16),
            marginBottom: 26,
          }}
        >
          {config.eyebrow}
        </div>

        {/* Top Headline Gliding Upward From Slash Seam */}
        <div style={{ overflow: 'hidden', padding: '4px 20px' }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.12,
              letterSpacing: '0.04em',
              opacity: textP,
              transform: `translate3d(${((1 - textP) * -44).toFixed(1)}px, ${((1 - textP) * 52).toFixed(1)}px, 0)`,
              textShadow: '0 14px 40px rgba(0,0,0,0.68)',
            }}
          >
            {config.topLine}
          </div>
        </div>

        {/* Slanted -3.5° Dawn Optical Slash Rule */}
        <div
          style={{
            position: 'relative',
            width: `${(slashP * 1240).toFixed(0)}px`,
            height: 4,
            margin: '18px 0',
            transform: 'rotate(-2.2deg)',
            background: `linear-gradient(90deg, transparent, ${skin.accentBright} 20%, #FFFFFF 50%, ${skin.accentBright} 80%, transparent)`,
            boxShadow: `0 0 ${(22 + flarePeak * 44).toFixed(0)}px ${skin.accentGlow}`,
          }}
        >
          {/* Traveling Hot Flare Head */}
          <div
            style={{
              position: 'absolute',
              left: `${(slashP * 100).toFixed(1)}%`,
              top: '50%',
              width: 340,
              height: 36,
              marginLeft: -170,
              marginTop: -18,
              background: `radial-gradient(ellipse at center, #FFFFFF 0%, ${skin.accentBright} 28%, transparent 70%)`,
              opacity: flarePeak,
            }}
          />
        </div>

        {/* Bottom Accent Headline Gliding Downward From Slash Seam */}
        <div style={{ overflow: 'hidden', padding: '4px 20px' }}>
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              color: skin.accentBright,
              lineHeight: 1.12,
              letterSpacing: '0.02em',
              opacity: textP,
              transform: `translate3d(${((1 - textP) * 44).toFixed(1)}px, ${((1 - textP) * -52).toFixed(1)}px, 0)`,
              textShadow: `0 16px 46px rgba(0,0,0,0.7), 0 0 38px ${skin.accentGlow}`,
            }}
          >
            {config.bottomLine}
          </div>
        </div>

        <div
          style={{
            marginTop: 32,
            fontFamily: skin.fontMono,
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: '0.26em',
            color: '#CBD5E1',
            opacity: subP,
            transform: `translateY(${((1 - subP) * 16).toFixed(1)}px)`,
          }}
        >
          {config.subline}
        </div>
      </div>
    </AbsoluteFill>
  );
}
