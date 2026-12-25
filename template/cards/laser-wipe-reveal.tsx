import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  fromBadge: 'ACT I · 空间序幕',
  fromTitle: 'ARCHITECTURAL DEPTH',
  fromImage: '',
  toBadge: 'ACT II · 旗舰新境',
  toHeadline: '全感官视觉新篇章',
  toSubline: 'ANAMORPHIC OPTICAL PRISM TRANSITION',
  toImage: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 96,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function LaserWipeReveal({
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

  // Slanted -6° optical prism wipe sweep (-12% -> 112% to clear corners cleanly)
  const sweepRaw = clamp01((u - 0.18) / 0.48);
  const sweepP = easeInOutQuart(sweepRaw);
  const slantPct = 7.5; // creates crisp cinema diagonal cut
  const centerX = -10 + sweepP * 120;
  const topX = Math.max(0, Math.min(100, centerX + slantPct * 0.5));
  const botX = Math.max(0, Math.min(100, centerX - slantPct * 0.5));

  // Optical flare intensity surges smoothly with blade velocity
  const velSurge = Math.sin(sweepRaw * Math.PI);
  const beamOp = sweepRaw > 0 && sweepRaw < 1 ? Math.pow(velSurge, 0.72) : 0;
  const flareOp = sweepRaw > 0 && sweepRaw < 1 ? Math.pow(velSurge, 1.35) : 0;
  const flareY = 46 + Math.sin(sweepP * Math.PI * 1.4) * 6;

  // Living Ken-Burns breathing push on BOTH scenes (never dead-stops)
  const fromScale = 1.03 + u * 0.07;
  const fromShiftX = -sweepP * 28;
  const toSettle = easeOutCubic(sweepRaw);
  const toScale = 1.11 - toSettle * 0.08 + u * 0.06;
  const toShiftX = (1 - toSettle) * 42;

  // Scene B editorial title glides in smoothly behind the prism blade
  const titleP = easeOutCubic((u - 0.44) / 0.26);
  const titleFloatY = (1 - titleP) * 28 - (u - 0.44 > 0 ? (u - 0.44) * 8 : 0);

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* OUTGOING SCENE (ACT I) */}
      <AbsoluteFill>
        {config.fromImage ? (
          <Img
            src={config.fromImage}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: skin.isLight ? 'saturate(0.7) brightness(0.92)' : 'saturate(0.65) brightness(0.58) contrast(1.08)',
              transform: `translate3d(${fromShiftX.toFixed(1)}px, 0, 0) scale(${fromScale.toFixed(4)})`,
            }}
          />
        ) : (
          <AbsoluteFill
            style={{
              backgroundColor: skin.surface,
              backgroundImage: `linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
              backgroundSize: '64px 64px',
            }}
          />
        )}
        <AbsoluteFill
          style={{
            background: skin.isLight
              ? 'linear-gradient(180deg, rgba(244,247,251,0.16) 0%, rgba(15,23,42,0.52) 100%)'
              : 'linear-gradient(180deg, rgba(8,11,18,0.28) 0%, rgba(8,11,18,0.72) 100%)',
          }}
        />
        <div style={{ position: 'absolute', left: 92, bottom: 92 }}>
          <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 800, letterSpacing: '0.2em', color: '#CBD5E1' }}>
            {config.fromBadge}
          </div>
          <div style={{ fontSize: 46, fontWeight: 900, color: '#F8FAFC', letterSpacing: '0.04em', marginTop: 8 }}>
            {config.fromTitle}
          </div>
        </div>
      </AbsoluteFill>

      {/* INCOMING SCENE (ACT II) — Revealed via -6° Diagonal Optical Clip */}
      <AbsoluteFill
        style={{
          clipPath: `polygon(0% 0%, ${topX.toFixed(2)}% 0%, ${botX.toFixed(2)}% 100%, 0% 100%)`,
          backgroundColor: skin.bg,
        }}
      >
        {config.toImage ? (
          <Img
            src={config.toImage}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: skin.isLight ? 'saturate(1.12) contrast(1.05)' : 'saturate(1.15) brightness(0.76) contrast(1.1)',
              transform: `translate3d(${toShiftX.toFixed(1)}px, 0, 0) scale(${toScale.toFixed(4)})`,
            }}
          />
        ) : (
          <AbsoluteFill
            style={{
              backgroundColor: skin.bg,
              backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
              backgroundSize: '100% 100%, 64px 64px, 64px 64px',
            }}
          />
        )}

        {/* Cinematic Gradient Scrim & Subtle Accent Rim */}
        <AbsoluteFill
          style={{
            background: skin.isLight
              ? 'linear-gradient(90deg, rgba(15,23,42,0.72) 0%, rgba(15,23,42,0.28) 52%, rgba(15,23,42,0.12) 100%)'
              : 'linear-gradient(90deg, rgba(6,9,15,0.82) 0%, rgba(6,9,15,0.34) 55%, rgba(6,9,15,0.14) 100%)',
          }}
        />

        {/* Editorial Reveal Copy */}
        <div
          style={{
            position: 'absolute',
            left: 104,
            top: '50%',
            transform: `translate3d(0, calc(-50% + ${titleFloatY.toFixed(1)}px), 0)`,
            opacity: titleP,
            maxWidth: 920,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: skin.fontMono,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.22em',
              color: skin.accentBright,
              backgroundColor: 'rgba(10, 14, 22, 0.72)',
              border: `1px solid ${skin.borderStrong}`,
              padding: '8px 20px',
              borderRadius: 999,
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: skin.accent }} />
            {config.toBadge}
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.08,
              letterSpacing: '-0.01em',
              marginTop: 22,
              textShadow: '0 12px 36px rgba(0,0,0,0.5)',
            }}
          >
            {config.toHeadline}
          </div>
          <div
            style={{
              marginTop: 20,
              width: `${(88 + titleP * 180).toFixed(0)}px`,
              height: 3,
              borderRadius: 2,
              background: `linear-gradient(90deg, ${skin.accentBright}, transparent)`,
            }}
          />
          <div
            style={{
              fontFamily: skin.fontMono,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: '0.22em',
              color: '#CBD5E1',
              marginTop: 18,
            }}
          >
            {config.toSubline}
          </div>
        </div>
      </AbsoluteFill>

      {/* 5-LAYER ANAMORPHIC OPTICAL PRISM BLADE */}
      <div
        style={{
          position: 'absolute',
          left: `${centerX.toFixed(2)}%`,
          top: '-10%',
          bottom: '-10%',
          width: 340,
          marginLeft: -170,
          transform: 'rotate(7.4deg)',
          opacity: beamOp,
          pointerEvents: 'none',
        }}
      >
        {/* Layer 1: Wide Volumetric Ambient Wash */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(90deg, transparent 0%, ${skin.accentSoft} 35%, ${skin.accentGlow} 50%, ${skin.accentSoft} 65%, transparent 100%)`,
          }}
        />
        {/* Layer 2: Chromatic Prism Refraction Split (Cool Cyan Leading / Warm Accent Trailing) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: 36,
            marginLeft: -6,
            background: 'linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.55), transparent)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: 44,
            marginLeft: -36,
            background: `linear-gradient(90deg, transparent, ${skin.accentGlow}, transparent)`,
          }}
        />
        {/* Layer 3: Razor-Sharp Incandescent Optical Core */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: 6,
            marginLeft: -3,
            background: `linear-gradient(180deg, ${skin.accent}, #FFFFFF 28%, #FFFFFF 72%, ${skin.accent})`,
            boxShadow: `0 0 36px 8px ${skin.accentGlow}, 0 0 14px 3px #FFFFFF`,
          }}
        />
      </div>

      {/* Layer 4: Horizontal Anamorphic Cinema Lens Flare Streak */}
      <div
        style={{
          position: 'absolute',
          left: `${centerX.toFixed(2)}%`,
          top: `${flareY.toFixed(1)}%`,
          width: 1280,
          height: 18,
          marginLeft: -640,
          marginTop: -9,
          opacity: flareOp * 0.92,
          background: `radial-gradient(ellipse at center, #FFFFFF 0%, ${skin.accentBright} 24%, ${skin.accentGlow} 48%, transparent 74%)`,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${centerX.toFixed(2)}%`,
          top: `${flareY.toFixed(1)}%`,
          width: 1620,
          height: 3,
          marginLeft: -810,
          marginTop: -1.5,
          opacity: flareOp,
          background: `linear-gradient(90deg, transparent 0%, ${skin.accentBright} 34%, #FFFFFF 50%, ${skin.accentBright} 66%, transparent 100%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Corner Cinema Viewfinder Reticles */}
      <div style={{ position: 'absolute', top: 36, left: 48, right: 48, display: 'flex', justifyContent: 'space-between', fontFamily: skin.fontMono, fontSize: 13, fontWeight: 700, letterSpacing: '0.18em', color: 'rgba(248,250,252,0.68)', pointerEvents: 'none' }}>
        <span>OPTICAL WIPE // -6.0°</span>
        <span>REC · 4K 2.39:1</span>
      </div>
    </AbsoluteFill>
  );
}
