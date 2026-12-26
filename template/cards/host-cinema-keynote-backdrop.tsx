import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  stageTag: 'KEYNOTE LIVE · 旗舰发布会主舞台',
  hostCutoutImage: '',
  acts: [
    { index: '01', kicker: 'ACT I · 空间秩序', giantText: 'DESIGN', caption: '重构电影级视觉表达', image: '' },
    { index: '02', kicker: 'ACT II · 性能代差', giantText: '10×', caption: '全链路自动化制作提效', image: '' },
    { index: '03', kicker: 'ACT III · 旗舰新境', giantText: 'NEXT ERA', caption: '迈向商业大片新纪元', image: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 216,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function HostCinemaKeynoteBackdrop({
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
  const enterP = easeOutCubic(u / 0.12);

  // Smooth act progression across 3 giant LED keynote chapters
  const t1 = easeInOutQuart((u - 0.30) / 0.14);
  const t2 = easeInOutQuart((u - 0.64) / 0.14);
  const actPhase = t1 + t2; // 0 -> 1 -> 2
  const activeIdx = Math.min(config.acts.length - 1, Math.round(actPhase));
  const curAct = config.acts[activeIdx] || config.acts[0];

  // Real opposite 3D parallax between massive background LED wall and foreground presenter
  const wallParallaxX = 28 - u * 56;
  const wallScale = 1.02 + u * 0.05;
  const hostParallaxX = -18 + u * 36;
  const hostScale = 1.0 + u * 0.065;
  const hostFloatY = Math.sin(t * 1.15) * 4;
  const beamSwing = Math.sin(t * 0.9) * 4;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: '#05070C',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* GIANT CURVED CINEMA LED BACKDROP WALL */}
      <div
        style={{
          position: 'absolute',
          left: 56,
          right: 56,
          top: 44,
          bottom: 136,
          borderRadius: 24,
          overflow: 'hidden',
          border: `1.5px solid ${skin.borderStrong}`,
          boxShadow: `0 40px 100px rgba(0,0,0,0.85), 0 0 60px ${skin.accentSoft}`,
          transform: `perspective(1800px) translate3d(${wallParallaxX.toFixed(1)}px, 0, -60px) scale(${wallScale.toFixed(4)})`,
          backgroundColor: skin.bg,
        }}
      >
        {config.acts.map((act, idx) => {
          const dist = Math.abs(actPhase - idx);
          const w = Math.exp(-(dist * dist) / 0.18);
          const textRise = (1 - clamp01(w)) * 50;
          return (
            <AbsoluteFill key={act.index} style={{ opacity: clamp01(w) }}>
              {act.image ? (
                <Img
                  src={act.image}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'saturate(1.15) brightness(0.54) contrast(1.1)',
                    transform: `scale(${(1.04 + u * 0.06).toFixed(4)})`,
                  }}
                />
              ) : (
                <AbsoluteFill style={{ background: skin.bgRadial }} />
              )}
              <AbsoluteFill
                style={{
                  background: `radial-gradient(circle at 50% 44%, ${skin.accentSoft} 0%, transparent 58%), linear-gradient(180deg, rgba(6,9,16,0.34) 0%, rgba(6,9,16,0.72) 100%)`,
                }}
              />
              {/* Giant Architectural Keynote Typography Behind Presenter */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  paddingTop: 52,
                  transform: `translate3d(0, ${textRise.toFixed(1)}px, 0)`,
                }}
              >
                <div
                  style={{
                    fontFamily: skin.fontMono,
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: '0.32em',
                    color: skin.accentBright,
                  }}
                >
                  {act.kicker}
                </div>
                <div
                  style={{
                    fontSize: 230,
                    fontWeight: 900,
                    lineHeight: 0.92,
                    letterSpacing: '0.06em',
                    color: '#FFFFFF',
                    textShadow: `0 22px 64px rgba(0,0,0,0.68), 0 0 48px ${skin.accentGlow}`,
                    marginTop: 14,
                  }}
                >
                  {act.giantText}
                </div>
              </div>
            </AbsoluteFill>
          );
        })}

        {/* Subtle LED Scanline Grid Texture */}
        <AbsoluteFill
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 4px)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Volumetric Overhead Stage Spotlight Cones */}
      <div
        style={{
          position: 'absolute',
          left: '26%',
          top: -80,
          width: 440,
          height: 980,
          background: `linear-gradient(180deg, ${skin.accentGlow} 0%, transparent 78%)`,
          transformOrigin: '50% 0%',
          transform: `rotate(${(-14 + beamSwing).toFixed(2)}deg)`,
          opacity: 0.20 * enterP,
          clipPath: 'polygon(42% 0%, 58% 0%, 100% 100%, 0% 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: '26%',
          top: -80,
          width: 440,
          height: 980,
          background: `linear-gradient(180deg, ${skin.accentGlow} 0%, transparent 78%)`,
          transformOrigin: '50% 0%',
          transform: `rotate(${(14 - beamSwing).toFixed(2)}deg)`,
          opacity: 0.20 * enterP,
          clipPath: 'polygon(42% 0%, 58% 0%, 100% 100%, 0% 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Reflective Dark Keynote Stage Floor */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 152,
          background: `linear-gradient(180deg, rgba(6,9,16,0.92) 0%, #05070C 100%)`,
          borderTop: `1px solid ${skin.borderStrong}`,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '18%',
            right: '18%',
            top: 0,
            height: 68,
            background: `radial-gradient(ellipse at 50% 0%, ${skin.accentSoft} 0%, transparent 72%)`,
          }}
        />
      </div>

      {/* Dynamic Ambient Rim Light Halo Behind Presenter Shoulders */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 120,
          width: 680,
          height: 680,
          marginLeft: -340,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.accentGlow} 0%, transparent 66%)`,
          opacity: 0.30 * enterP,
          pointerEvents: 'none',
        }}
      />

      {/* FOREGROUND AI-MATTED PRESENTER (Opposite Parallax to Giant Wall) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -24,
          width: 660,
          height: 820,
          marginLeft: -330,
          zIndex: 20,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: enterP,
          transform: `translate3d(${hostParallaxX.toFixed(1)}px, ${hostFloatY.toFixed(1)}px, 0) scale(${hostScale.toFixed(4)})`,
          transformOrigin: '50% 100%',
        }}
      >
        {config.hostCutoutImage ? (
          <Img
            src={config.hostCutoutImage}
            style={{
              height: '100%',
              width: 'auto',
              objectFit: 'contain',
              filter: `drop-shadow(0 26px 56px rgba(0,0,0,0.85)) drop-shadow(0 0 26px ${skin.accentSoft})`,
            }}
          />
        ) : (
          <svg viewBox="0 0 420 560" style={{ height: '94%', width: 'auto' }}>
            <ellipse cx="210" cy="148" rx="64" ry="78" fill="#1E293B" stroke={skin.accent} strokeWidth="2.5" />
            <path d="M 54 560 C 60 360, 110 264, 210 264 C 310 264, 360 360, 366 560 Z" fill="#0F172A" stroke={skin.accent} strokeWidth="2.5" />
          </svg>
        )}
      </div>

      {/* Bottom Stage HUD & Live Act Progress */}
      <div
        style={{
          position: 'absolute',
          left: 84,
          right: 84,
          bottom: 42,
          zIndex: 30,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterP,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              backgroundColor: skin.accent,
              color: skin.accentContrastText,
              fontFamily: skin.fontMono,
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: '0.14em',
            }}
          >
            {config.stageTag}
          </span>
          <span style={{ fontSize: 22, fontWeight: 800, color: '#F8FAFC' }}>{curAct.caption}</span>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          {config.acts.map((a, idx) => (
            <div
              key={`ind-${a.index}`}
              style={{
                width: idx === activeIdx ? 48 : 16,
                height: 6,
                borderRadius: 99,
                backgroundColor: idx === activeIdx ? skin.accentBright : 'rgba(255,255,255,0.22)',
              }}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
}
