import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  kicker: 'CINEMA CLIMAX · 视觉焦点时刻',
  headline: '让每一帧，都拥有大银幕的压迫感',
  hostCutoutImage: '',
  backdropImage: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 132,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function PopoutLetterboxCrush({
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
  const crushP = easeInOutQuart((u - 0.14) / 0.24);
  const textP = easeOutCubic((u - 0.34) / 0.20);

  const topBarH = crushP * 255;
  const botBarH = crushP * 265;
  const bgScale = 1.03 + u * 0.085;
  const hostScale = 1.0 + u * 0.065 + crushP * 0.04;
  const hostFloatY = Math.sin(t * 1.2) * 4;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: '#05070B', fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {/* Background Real Architectural Scene (zIndex 1) */}
      {config.backdropImage ? (
        <Img
          src={config.backdropImage}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.58) contrast(1.12) saturate(1.08)',
            transform: `scale(${bgScale.toFixed(4)})`,
          }}
        />
      ) : (
        <AbsoluteFill style={{ background: skin.bgRadial }} />
      )}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 45%, ${skin.accentSoft} 0%, rgba(4,6,10,0.68) 76%)`,
        }}
      />

      {/* TOP CINEMA LETTERBOX BAR (zIndex 12 — Behind Presenter Head for True 3D Pop-Out!) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: topBarH,
          backgroundColor: '#04060A',
          borderBottom: `2px solid ${skin.accent}`,
          boxShadow: `0 18px 46px rgba(0,0,0,0.75), 0 4px 24px ${skin.accentGlow}`,
          zIndex: 12,
        }}
      />

      {/* FOREGROUND AI-MATTED PRESENTER (zIndex 20 — Head Breaks OUT Over Top Black Bar!) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 120,
          width: 680,
          height: 860,
          marginLeft: -340,
          zIndex: 20,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          pointerEvents: 'none',
          transform: `translate3d(0, ${hostFloatY.toFixed(1)}px, 0) scale(${hostScale.toFixed(4)})`,
          transformOrigin: '50% 80%',
        }}
      >
        {config.hostCutoutImage ? (
          <Img
            src={config.hostCutoutImage}
            style={{
              height: '100%',
              width: 'auto',
              objectFit: 'contain',
              filter: `drop-shadow(0 24px 54px rgba(0,0,0,0.8)) drop-shadow(0 0 26px ${skin.accentSoft})`,
            }}
          />
        ) : (
          <svg viewBox="0 0 420 560" style={{ height: '94%', width: 'auto' }}>
            <ellipse cx="210" cy="148" rx="64" ry="78" fill="#1E293B" stroke={skin.accent} strokeWidth="2.5" />
            <path d="M 54 560 C 60 360, 110 264, 210 264 C 310 264, 360 360, 366 560 Z" fill="#0F172A" stroke={skin.accent} strokeWidth="2.5" />
          </svg>
        )}
      </div>

      {/* BOTTOM CINEMA LETTERBOX BAR (zIndex 26 — Masks Lower Torso Cleanly & Carries Climax Copy!) */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: botBarH,
          backgroundColor: '#04060A',
          borderTop: `2px solid ${skin.accent}`,
          boxShadow: `0 -18px 46px rgba(0,0,0,0.75), 0 -4px 24px ${skin.accentGlow}`,
          zIndex: 26,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 96px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            fontFamily: skin.fontMono,
            fontSize: 16,
            fontWeight: 900,
            letterSpacing: '0.26em',
            color: skin.accentBright,
            opacity: textP,
            transform: `translateY(${((1 - textP) * 18).toFixed(1)}px)`,
          }}
        >
          {config.kicker}
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '0.03em',
            marginTop: 12,
            opacity: textP,
            transform: `translateY(${((1 - textP) * 26).toFixed(1)}px) scale(${(0.95 + textP * 0.05).toFixed(4)})`,
            textShadow: `0 0 36px ${skin.accentGlow}`,
          }}
        >
          {config.headline}
        </div>
      </div>
    </AbsoluteFill>
  );
}
