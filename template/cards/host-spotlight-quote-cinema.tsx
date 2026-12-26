import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  chapterTag: 'EDITORIAL MONOLOGUE · 深度观点',
  line1: '所有让人过目不忘的作品，',
  line2Prefix: '从来不是堆砌特效，而是',
  line2Highlight: '克制与呼吸',
  line3: '让画面替你的观点说话。',
  author: '苏晚晴',
  authorTitle: '视觉导演 · 2026 年度对谈',
  hostImage: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 180,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

const DUST_SEEDS = [
  { x: 18, y: 24, r: 4, s: 0.7 },
  { x: 32, y: 42, r: 3, s: 1.1 },
  { x: 46, y: 18, r: 5, s: 0.6 },
  { x: 54, y: 66, r: 3.5, s: 0.9 },
  { x: 26, y: 74, r: 4, s: 0.8 },
  { x: 64, y: 34, r: 3, s: 1.2 },
  { x: 74, y: 58, r: 4.5, s: 0.65 },
  { x: 84, y: 26, r: 3, s: 1.0 },
  { x: 38, y: 54, r: 3.5, s: 0.75 },
  { x: 68, y: 78, r: 4, s: 0.85 },
];

export default function HostSpotlightQuoteCinema({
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
  const enterP = easeOutCubic(u / 0.18);

  const hostScale = 1.03 + u * 0.068;
  const hostShiftX = -u * 18;
  const spotSwing = Math.sin(t * 0.65) * 2.5;

  const barP = easeOutCubic((u - 0.14) / 0.26);
  const l1P = easeOutCubic((u - 0.18) / 0.22);
  const l2P = easeOutCubic((u - 0.30) / 0.24);
  const l3P = easeOutCubic((u - 0.44) / 0.22);
  const authP = easeOutCubic((u - 0.58) / 0.20);
  const quoteBreathY = Math.sin(t * 0.9) * 3.5;

  const noirBg = skin.isLight ? '#F4F7FB' : '#06080E';
  const fadeRgb = skin.isLight ? '244,247,251' : '6,8,14';

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: noirBg,
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* LEFT 64% FEATHERED CHIAROSCURO PRESENTER PORTRAIT (Alpha-Masked Zero Seam!) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '64%',
          overflow: 'hidden',
          opacity: enterP,
          WebkitMaskImage:
            'linear-gradient(90deg, #000 0%, #000 32%, rgba(0,0,0,0.52) 54%, rgba(0,0,0,0) 82%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(90deg, #000 0%, #000 32%, rgba(0,0,0,0.52) 54%, rgba(0,0,0,0) 82%, rgba(0,0,0,0) 100%)',
        }}
      >
        {config.hostImage ? (
          <Img
            src={config.hostImage}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '36% 20%',
              filter: skin.isLight ? 'contrast(1.06) saturate(0.95)' : 'contrast(1.12) brightness(0.84) saturate(0.92)',
              transform: `translate3d(${hostShiftX.toFixed(1)}px, 0, 0) scale(${hostScale.toFixed(4)})`,
            }}
          />
        ) : (
          <AbsoluteFill style={{ background: `radial-gradient(circle at 42% 38%, ${skin.surfaceElevated}, ${noirBg})` }} />
        )}

        {/* Seamless Wide Multi-Stop Feather Reaching 100% Solid Before Container Edge */}
        <AbsoluteFill
          style={{
            background: `linear-gradient(90deg, rgba(${fadeRgb}, 0.12) 0%, rgba(${fadeRgb}, 0.03) 34%, rgba(${fadeRgb}, 0.54) 58%, rgba(${fadeRgb}, 0.95) 78%, rgba(${fadeRgb}, 1) 90%, rgba(${fadeRgb}, 1) 100%)`,
          }}
        />
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, rgba(${fadeRgb}, 0.45) 0%, transparent 24%, transparent 72%, rgba(${fadeRgb}, 0.92) 100%)`,
          }}
        />
      </div>

      {/* Overhead Soft Feathered Volumetric Spotlight Glow (Zero Hard Polygon Edge) */}
      <div
        style={{
          position: 'absolute',
          left: '-6%',
          top: '-18%',
          width: 1320,
          height: 1360,
          background: `radial-gradient(ellipse 38% 72% at 44% 18%, ${skin.accentGlow} 0%, ${skin.accentSoft} 38%, transparent 74%)`,
          transformOrigin: '40% 10%',
          transform: `rotate(${(-14 + spotSwing).toFixed(2)}deg)`,
          opacity: (skin.isLight ? 0.22 : 0.34) * enterP,
          pointerEvents: 'none',
        }}
      />

      {/* Slowly Drifting Volumetric Dust Motes in Spotlight */}
      {DUST_SEEDS.map((d, idx) => {
        const dx = Math.sin(t * 0.55 * d.s + idx) * 18;
        const dy = -t * 14 * d.s;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${d.x}%`,
              top: `${d.y}%`,
              width: d.r * 2,
              height: d.r * 2,
              borderRadius: '50%',
              backgroundColor: skin.accentBright,
              opacity: (0.16 + Math.abs(Math.sin(t * 0.8 + idx)) * 0.34) * enterP,
              transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`,
              pointerEvents: 'none',
            }}
          />
        );
      })}

      {/* RIGHT EDITORIAL NEGATIVE SPACE — CINEMATIC QUOTE STAGE */}
      <div
        style={{
          position: 'absolute',
          left: '43%',
          right: 84,
          top: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 32,
          transform: `translate3d(0, ${quoteBreathY.toFixed(1)}px, 0)`,
        }}
      >
        {/* Top Chapter Eyebrow */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: skin.fontMono,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: '0.24em',
            color: skin.accentBright,
            opacity: enterP,
          }}
        >
          <span style={{ width: 28, height: 2, backgroundColor: skin.accent }} />
          {config.chapterTag}
        </div>

        {/* Quote Block with Animated Vertical Glowing Bookmark Rule */}
        <div style={{ position: 'relative', paddingLeft: 42 }}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 10,
              width: 5,
              height: `${(barP * 92).toFixed(1)}%`,
              borderRadius: 4,
              background: `linear-gradient(180deg, ${skin.accentBright}, ${skin.accent}, transparent)`,
              boxShadow: `0 0 22px ${skin.accentGlow}`,
            }}
          />

          <div
            style={{
              fontSize: 47,
              fontWeight: 900,
              color: skin.textPrimary,
              lineHeight: 1.42,
              whiteSpace: 'nowrap',
              opacity: l1P,
              transform: `translateY(${((1 - l1P) * 28).toFixed(1)}px)`,
            }}
          >
            {config.line1}
          </div>

          <div
            style={{
              fontSize: 47,
              fontWeight: 900,
              color: skin.textPrimary,
              lineHeight: 1.42,
              whiteSpace: 'nowrap',
              marginTop: 8,
              opacity: l2P,
              transform: `translateY(${((1 - l2P) * 28).toFixed(1)}px)`,
            }}
          >
            {config.line2Prefix}
            <span
              style={{
                color: skin.accentBright,
                textShadow: skin.isLight ? 'none' : `0 0 32px ${skin.accentGlow}`,
              }}
            >
              {config.line2Highlight}
            </span>
            ，
          </div>

          <div
            style={{
              fontSize: 47,
              fontWeight: 900,
              color: skin.textPrimary,
              lineHeight: 1.42,
              whiteSpace: 'nowrap',
              marginTop: 8,
              opacity: l3P,
              transform: `translateY(${((1 - l3P) * 28).toFixed(1)}px)`,
            }}
          >
            {config.line3}
          </div>
        </div>

        {/* Author Attribution Signature */}
        <div
          style={{
            paddingLeft: 42,
            marginTop: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            opacity: authP,
            transform: `translateY(${((1 - authP) * 18).toFixed(1)}px)`,
          }}
        >
          <span style={{ fontSize: 28, fontWeight: 900, color: skin.textPrimary }}>{config.author}</span>
          <span style={{ width: 1.5, height: 22, backgroundColor: skin.borderStrong }} />
          <span style={{ fontSize: 19, fontWeight: 600, color: skin.textSecondary }}>{config.authorTitle}</span>
        </div>
      </div>

      {/* Subtle Cinema Letterbox Watermark Bottom-Left */}
      <div
        style={{
          position: 'absolute',
          left: 64,
          bottom: 42,
          fontFamily: skin.fontMono,
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: '0.2em',
          color: skin.textMuted,
          opacity: enterP * 0.72,
        }}
      >
        CHIAROSCURO // 2.39:1 MONOLOGUE
      </div>
    </AbsoluteFill>
  );
}
