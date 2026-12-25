import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  deckEyebrow: 'MODULAR SERIES // FLAGSHIP EDITION',
  slabs: [
    { code: 'STATION 01', title: 'TITANIUM CORE', spec: 'PRECISION UNIBODY CRAFT' },
    { code: 'STATION 02', title: 'STAINLESS STEEL', spec: 'MIRROR EDGE FINISH' },
    { code: 'STATION 03', title: 'ALUMINUM ALLOY', spec: 'HIGH-SPEED BATCH' },
  ],
  finaleEyebrow: 'ALL WITH',
  finalePrefix: 'ONE',
  finaleAccent: 'MACHINE',
  lineup: [
    { name: 'S SERIES', role: 'DUAL-CHUCK TUBE' },
    { name: 'A6P', role: 'SPATIAL ENGINE' },
    { name: 'L SERIES', role: 'PRO STUDIO EDITION' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 144,
};

export default function ZAxisMetalDeck({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const skin = getSkin(skinId);

  const deckImplode = interpolate(t, [2.56, 2.9], [0, 1], {
    easing: Easing.bezier(0.55, 0, 1, 0.45),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const burst = interpolate(t, [2.72, 2.9, 3.22], [0, 0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const finalePop =
    t >= 2.84
      ? spring({ frame: frame - Math.round(2.84 * fps), fps, config: { damping: 20, stiffness: 120, mass: 1.05 } })
      : 0;
  const finaleBeam = interpolate(t, [2.84, 3.32], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const slabTimes = [
    [0.08, 0.92],
    [0.88, 1.74],
    [1.68, 2.95],
  ];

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
      {/* Phase 1: 3D Z-Axis Angled Metal Sheet Deck */}
      {deckImplode < 0.99 && (
        <AbsoluteFill
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            perspective: 1500,
            opacity: 1 - deckImplode,
          }}
        >
          <div
            style={{
              fontFamily: skin.fontMono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.28em',
              color: skin.secondary,
              marginBottom: 28,
            }}
          >
            {config.deckEyebrow}
          </div>

          <div
            style={{
              position: 'relative',
              width: 960,
              height: 400,
              transformStyle: 'preserve-3d',
              transform: `scale(${interpolate(deckImplode, [0, 1], [1, 0.26])})`,
            }}
          >
            {config.slabs.map((slab, idx) => {
              const [atSec, endSec] = slabTimes[idx] ?? [0.1, 2.9];
              const deal =
                t >= atSec
                  ? spring({
                      frame: frame - Math.round(atSec * fps),
                      fps,
                      config: { damping: 18, stiffness: 220, mass: 0.8 },
                    })
                  : 0;
              const isCurrent = t >= atSec && t < endSec;
              const accent = idx === 0 ? skin.accent : idx === 1 ? skin.secondary : skin.accentBright;
              const baseX = (idx - 1) * 185;
              const baseY = (idx - 1) * 62;
              const baseZ = (idx - 1) * 90 + (isCurrent ? 65 : 0);
              const sheenX = interpolate(t, [atSec, atSec + 0.85], [-40, 140], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });

              return (
                <div
                  key={slab.code}
                  style={{
                    position: 'absolute',
                    left: 190,
                    top: 62,
                    width: 580,
                    height: 260,
                    borderRadius: 20,
                    padding: '30px 36px',
                    overflow: 'hidden',
                    background: skin.surfaceElevated,
                    border: `2px solid ${isCurrent ? accent : skin.border}`,
                    boxShadow: isCurrent
                      ? `0 32px 72px rgba(0,0,0,0.65), 0 0 42px ${skin.accentGlow}`
                      : '0 22px 48px rgba(0,0,0,0.5)',
                    opacity: deal * (isCurrent ? 1 : 0.72),
                    transform: `translate3d(${(baseX * (1 - deckImplode)).toFixed(1)}px, ${(baseY * (1 - deckImplode) + interpolate(deal, [0, 1], [120, 0])).toFixed(1)}px, ${baseZ}px) rotateY(-14deg) rotateX(8deg)`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: -40,
                      bottom: -40,
                      left: `${sheenX.toFixed(1)}%`,
                      width: 90,
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)',
                      transform: 'skewX(-20deg)',
                    }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 700, letterSpacing: '0.18em', color: accent }}>
                      {slab.code}
                    </span>
                    <span style={{ fontFamily: skin.fontMono, fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: skin.textMuted }}>
                      {slab.spec}
                    </span>
                  </div>
                  <div>
                    <div style={{ fontSize: 48, fontWeight: 900, color: skin.textPrimary, lineHeight: 1.0 }}>
                      {slab.title}
                    </div>
                    <div style={{ height: 4, width: 110, borderRadius: 4, background: accent, marginTop: 14 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* Implosion light burst */}
      {burst > 0.01 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, rgba(255,255,255,${burst * 0.9}) 0%, ${skin.accentGlow} 34%, transparent 76%)`,
            opacity: burst,
            zIndex: 25,
          }}
        />
      )}

      {/* Phase 2: Brand Finale + 3-Card Family Lineup */}
      {finalePop > 0.01 && (
        <AbsoluteFill
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            opacity: finalePop,
          }}
        >
          <div style={{ fontFamily: skin.fontMono, fontSize: 22, fontWeight: 700, letterSpacing: '0.36em', color: skin.secondary, marginBottom: 12 }}>
            {config.finaleEyebrow}
          </div>
          <div
            style={{
              fontSize: 112,
              fontWeight: 900,
              lineHeight: 0.96,
              letterSpacing: '0.04em',
              color: skin.textPrimary,
              transform: `scale(${interpolate(finalePop, [0, 1], [0.9, 1])})`,
            }}
          >
            {config.finalePrefix} <span style={{ color: skin.accent }}>{config.finaleAccent}</span>
          </div>
          <div
            style={{
              width: `${(finaleBeam * 580).toFixed(1)}px`,
              height: 4,
              borderRadius: 4,
              marginTop: 24,
              marginBottom: 42,
              background: `linear-gradient(90deg, transparent, ${skin.accent}, ${skin.secondary}, transparent)`,
              boxShadow: `0 0 22px ${skin.accentGlow}`,
            }}
          />

          <div style={{ display: 'flex', gap: 28 }}>
            {config.lineup.map((item, idx) => {
              const st = 3.05 + idx * 0.14;
              const cIn =
                t >= st
                  ? spring({ frame: frame - Math.round(st * fps), fps, config: { damping: 18, stiffness: 220, mass: 0.8 } })
                  : 0;
              const accent = idx === 0 ? skin.accent : skin.secondary;
              return (
                <div
                  key={item.name}
                  style={{
                    width: 340,
                    borderRadius: 16,
                    padding: '24px 26px',
                    background: skin.surface,
                    border: `1.5px solid ${accent}`,
                    boxShadow: '0 20px 44px rgba(0,0,0,0.45)',
                    opacity: cIn,
                    transform: `translateY(${interpolate(cIn, [0, 1], [28, 0])}px)`,
                  }}
                >
                  <div style={{ fontFamily: skin.fontMono, fontSize: 12, fontWeight: 700, letterSpacing: '0.16em', color: accent }}>
                    0{idx + 1} // FLAGSHIP
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: skin.textPrimary, marginTop: 8 }}>{item.name}</div>
                  <div style={{ fontFamily: skin.fontMono, fontSize: 12, color: skin.textMuted, marginTop: 6, letterSpacing: '0.12em' }}>
                    {item.role}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
}
