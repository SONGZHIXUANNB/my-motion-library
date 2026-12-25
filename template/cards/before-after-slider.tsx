import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'VISUAL UPGRADE · REAL COMPARISON',
  headline: '升级前后一镜直出对比',
  beforeTag: 'BEFORE · 原始直出灰片',
  afterTag: 'AFTER · 旗舰影院级精修',
  beforeSub: 'RAW LOG · 对比度与暗部层次受限',
  afterSub: 'HDR 10-BIT · 动态范围 +260% 直出',
  beforeImage: '',
  afterImage: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 156,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutCubic = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
};

function sliderPctAt(u: number): number {
  if (u <= 0.08) return 12;
  if (u <= 0.13) {
    const p = easeOutCubic((u - 0.08) / 0.05);
    return 12 + (8.5 - 12) * p;
  }
  if (u <= 0.25) {
    const p = easeOutCubic((u - 0.13) / 0.12);
    return 8.5 + (84 - 8.5) * p;
  }
  if (u <= 0.33) {
    const p = easeOutCubic((u - 0.25) / 0.08);
    return 84 + (76 - 84) * p;
  }
  if (u <= 0.44) {
    // Gentle living anticipation drift during reading hold
    return 76 - ((u - 0.33) / 0.11) * 1.2;
  }
  if (u <= 0.78) {
    const p = easeInOutCubic((u - 0.44) / 0.34);
    return 74.8 + (43.5 - 74.8) * p;
  }
  // Never dead-clamp: smooth living micro-breathing drift through end of shot
  return 43.5 - ((u - 0.78) / 0.22) * 3.5;
}

export default function BeforeAfterSlider({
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
  const prevU = clamp01((frame - 1) / Math.max(1, durationInFrames - 1));
  const sliderPct = sliderPctAt(u);
  const vel = Math.abs(sliderPct - sliderPctAt(prevU));
  const handleStretch = 1 + Math.min(0.22, vel * 0.025);
  const trailOp = Math.min(0.85, vel * 0.08);

  const enterP = easeOutCubic(u / 0.12);
  // Identical living Ken-Burns slow push on BOTH layers -> 100% pixel-locked
  const imgScale = 1.03 + u * 0.068;
  const beforeImgSrc = config.beforeImage || config.afterImage;
  const afterImgSrc = config.afterImage || config.beforeImage;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        padding: '48px 72px 52px',
        display: 'flex',
        flexDirection: 'column',
        gap: 22,
        opacity: enterP,
      }}
    >
      {/* Top Cinema Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 800, letterSpacing: '0.16em', color: skin.accentBright }}>
            {config.eyebrow}
          </div>
          <div style={{ fontSize: 46, fontWeight: 900, color: skin.textPrimary, marginTop: 4, letterSpacing: '-0.01em' }}>
            {config.headline}
          </div>
        </div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: skin.fontMono,
            fontSize: 18,
            fontWeight: 800,
            color: skin.accentBright,
            backgroundColor: skin.surfaceGlass,
            border: `1px solid ${skin.borderStrong}`,
            padding: '10px 20px',
            borderRadius: 999,
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: skin.accent }} />
          SPLIT {Math.round(sliderPct)}%
        </div>
      </div>

      {/* Main Cinema Split-Frame Stage */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          borderRadius: 26,
          overflow: 'hidden',
          border: `1.5px solid ${skin.borderStrong}`,
          boxShadow: '0 28px 80px rgba(0,0,0,0.48)',
          backgroundColor: '#0A0D14',
        }}
      >
        {/* LAYER 1: BEFORE (Flat Raw Log Look) */}
        <div style={{ position: 'absolute', inset: 0 }}>
          {beforeImgSrc ? (
            <Img
              src={beforeImgSrc}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'saturate(0.18) contrast(0.76) brightness(0.72) blur(1.6px)',
                transform: `scale(${imgScale.toFixed(4)})`,
              }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #1b1f27, #0e1117)' }} />
          )}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,12,18,0.34) 0%, transparent 45%, rgba(10,12,18,0.78) 100%)' }} />

          {/* BEFORE Top-Right Badge */}
          <div
            style={{
              position: 'absolute',
              top: 28,
              right: 32,
              padding: '9px 18px',
              borderRadius: 999,
              backgroundColor: 'rgba(15, 20, 30, 0.78)',
              border: '1px solid rgba(255,255,255,0.18)',
              fontFamily: skin.fontMono,
              fontSize: 15,
              fontWeight: 800,
              color: '#CBD5E1',
              letterSpacing: '0.08em',
            }}
          >
            {config.beforeTag}
          </div>

          {/* BEFORE Bottom-Right Baseline Card */}
          <div
            style={{
              position: 'absolute',
              right: 32,
              bottom: 28,
              padding: '16px 24px',
              borderRadius: 16,
              backgroundColor: 'rgba(15, 20, 30, 0.78)',
              border: '1px solid rgba(255,255,255,0.14)',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <svg width="110" height="36" viewBox="0 0 110 36">
              <path d="M 4 28 Q 30 24, 56 26 T 106 23" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#94A3B8' }}>{config.beforeSub}</div>
          </div>
        </div>

        {/* LAYER 2: AFTER (Cinema Master HDR Grade, Clipped Dynamically) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            clipPath: `inset(0 ${(100 - sliderPct).toFixed(3)}% 0 0)`,
          }}
        >
          {afterImgSrc ? (
            <Img
              src={afterImgSrc}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'saturate(1.26) contrast(1.14) brightness(1.04)',
                transform: `scale(${imgScale.toFixed(4)})`,
              }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', background: `radial-gradient(circle at 35% 40%, ${skin.accentSoft}, ${skin.bg})` }} />
          )}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at 28% 25%, ${skin.accentSoft}, transparent 55%), linear-gradient(180deg, rgba(8,12,20,0.22) 0%, transparent 45%, rgba(8,12,20,0.74) 100%)`,
            }}
          />

          {/* AFTER Top-Left Badge */}
          <div
            style={{
              position: 'absolute',
              top: 28,
              left: 32,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              padding: '9px 18px',
              borderRadius: 999,
              backgroundColor: 'rgba(10, 14, 22, 0.80)',
              border: `1.5px solid ${skin.accent}`,
              fontFamily: skin.fontMono,
              fontSize: 15,
              fontWeight: 900,
              color: skin.accentBright,
              letterSpacing: '0.08em',
              boxShadow: `0 8px 24px ${skin.accentSoft}`,
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: skin.accent }} />
            {config.afterTag}
          </div>

          {/* AFTER Bottom-Left Cinema Luma Curve Card */}
          <div
            style={{
              position: 'absolute',
              left: 32,
              bottom: 28,
              padding: '16px 24px',
              borderRadius: 16,
              backgroundColor: 'rgba(10, 14, 22, 0.82)',
              border: `1px solid ${skin.borderStrong}`,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <svg width="110" height="36" viewBox="0 0 110 36">
              <path d="M 4 32 C 28 30, 42 8, 72 7 C 88 6, 98 4, 106 4" fill="none" stroke={skin.accentBright} strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#FFFFFF' }}>{config.afterSub}</div>
          </div>
        </div>

        {/* Precision Optical Divider + Velocity Light Trail + Milled Glass Handle */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sliderPct.toFixed(3)}%`,
            width: 3,
            marginLeft: -1.5,
            backgroundColor: '#FFFFFF',
            boxShadow: `0 0 24px 4px ${skin.accentGlow}, 12px 0 32px rgba(0,0,0,0.55)`,
            pointerEvents: 'none',
          }}
        >
          {/* Motion Velocity Glow Ribbon */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: -46,
              width: 92,
              background: `linear-gradient(90deg, transparent, ${skin.accentGlow}, transparent)`,
              opacity: trailOp,
            }}
          />
          {/* Milled Optical Glass Dial Knob */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 74,
              height: 74,
              borderRadius: '50%',
              background: `radial-gradient(circle at 32% 28%, ${skin.accentBright}, ${skin.accent})`,
              color: skin.accentContrastText,
              border: '3.5px solid #FFFFFF',
              boxShadow: `0 14px 36px rgba(0,0,0,0.55), 0 0 28px ${skin.accentGlow}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: skin.fontMono,
              fontSize: 22,
              fontWeight: 900,
              transform: `translate(-50%, -50%) scaleX(${handleStretch.toFixed(3)})`,
            }}
          >
            ◀▶
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
