import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'A6P // PROCESS BREAKTHROUGH',
  leftTag: '02 // A6P SCANNING',
  headlineTop: 'REAL',
  headlineMid: 'COMPETITIVE',
  accentWord: 'EDGE',
  slitTopPct: 46.8,
  slitBottomPct: 37.5,
  cutoutSrc: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 90,
};

export default function PopoutLetterboxCrush({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const crushIn = interpolate(frame, [4, 20], [0, 1], {
    easing: Easing.bezier(0.76, 0, 0.24, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const crushOut = interpolate(frame, [80, 90], [1, 0], {
    easing: Easing.bezier(0.4, 0, 0.2, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const mix = crushIn * crushOut;
  const syncedScale = 1 + mix * 0.035;

  const textPop =
    frame >= 18
      ? spring({ frame: frame - 18, fps, config: { damping: 18, stiffness: 220, mass: 0.8 } })
      : 0;
  const edgePop =
    frame >= 23
      ? spring({ frame: frame - 23, fps, config: { damping: 18, stiffness: 220, mass: 0.8 } })
      : 0;

  const voidColor = skin.isLight ? '#0F172A' : '#05070B';

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: voidColor, fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {/* Layer 1: Underlying live-action stage (1:1 pixel-locked scale with top matte!) */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 42% 52%, #293448 0%, #151B27 56%, ${voidColor} 100%)`,
          transform: `scale(${syncedScale.toFixed(4)})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            opacity: 0.55,
          }}
        />
      </AbsoluteFill>

      {/* Layer 2 (Middle): Crushing Pitch-Black Cinema Bars + Explosive Typography */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: `${(mix * config.slitTopPct).toFixed(2)}%`,
          backgroundColor: voidColor,
          borderBottom: `3px solid ${skin.accent}`,
          boxShadow: `0 8px 30px ${skin.accentGlow}`,
          overflow: 'hidden',
          zIndex: 10,
        }}
      >
        {/* Subtle studio backlight behind popping-out head */}
        <div
          style={{
            position: 'absolute',
            left: 390,
            top: 170,
            width: 640,
            height: 420,
            borderRadius: '50%',
            background: `radial-gradient(ellipse at center, rgba(148,163,184,0.22) 0%, ${skin.accentSoft} 45%, transparent 75%)`,
            filter: 'blur(36px)',
          }}
        />

        {/* Left architectural datum */}
        <div style={{ position: 'absolute', left: 96, bottom: 26, opacity: textPop * crushOut }}>
          <div
            style={{
              fontFamily: skin.fontMono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: '#94A3B8',
              marginBottom: 10,
            }}
          >
            {config.leftTag}
          </div>
          <div
            style={{
              width: 340,
              height: 2,
              background: `linear-gradient(90deg, ${skin.accent}, transparent)`,
            }}
          />
        </div>

        {/* Right Top-Void Headline */}
        <div
          style={{
            position: 'absolute',
            left: 970,
            bottom: 24,
            opacity: textPop * crushOut,
            transform: `translateY(${interpolate(textPop, [0, 1], [34, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: skin.fontMono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: '0.24em',
              color: skin.secondary,
              marginBottom: 8,
            }}
          >
            {config.eyebrow}
          </div>
          <div
            style={{
              fontSize: 146,
              fontWeight: 900,
              lineHeight: 0.88,
              letterSpacing: '0.03em',
              color: '#FFFFFF',
            }}
          >
            {config.headlineTop}
          </div>
          <div
            style={{
              fontSize: 80,
              fontWeight: 900,
              lineHeight: 0.96,
              letterSpacing: '0.04em',
              color: '#CBD5E1',
              marginTop: 6,
            }}
          >
            {config.headlineMid}
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: `${(mix * config.slitBottomPct).toFixed(2)}%`,
          backgroundColor: voidColor,
          borderTop: `3px solid ${skin.secondary}`,
          boxShadow: `0 -8px 28px ${skin.accentSoft}`,
          overflow: 'hidden',
          zIndex: 10,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 966,
            top: 26,
            opacity: edgePop * crushOut,
            transform: `translateY(${interpolate(edgePop, [0, 1], [-28, 0])}px) scale(${interpolate(edgePop, [0, 1], [0.92, 1])})`,
            transformOrigin: 'left top',
          }}
        >
          <div
            style={{
              fontSize: 152,
              fontWeight: 900,
              lineHeight: 0.88,
              letterSpacing: '0.05em',
              color: skin.accent,
              textShadow: `0 0 42px ${skin.accentGlow}`,
            }}
          >
            {config.accentWord}
          </div>
        </div>
      </div>

      {/* Layer 3 (Top Foreground): AI-Matted Presenter Popping Out in 3D */}
      <AbsoluteFill
        style={{
          zIndex: 20,
          transform: `scale(${syncedScale.toFixed(4)})`,
          filter: 'drop-shadow(0 16px 28px rgba(0,0,0,0.85))',
        }}
      >
        {config.cutoutSrc ? (
          <Img
            src={config.cutoutSrc}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          /* Built-in stylized presenter silhouette demonstrating 3D pop-out over black bars */
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <defs>
              <linearGradient id="suitGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="55%" stopColor="#1E293B" />
                <stop offset="100%" stopColor={voidColor} stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle cx="725" cy="400" r="68" fill="#E2C4A8" />
            <path
              d="M658 386 C666 332, 784 332, 792 386 C770 364, 680 364, 658 386 Z"
              fill="#1E2430"
            />
            <rect x="698" y="458" width="54" height="48" rx="14" fill="#D5B293" />
            <path
              d="M555 920 L578 552 C584 504, 636 484, 725 484 C814 484, 866 504, 872 552 L895 920 Z"
              fill="url(#suitGrad)"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2"
            />
            <rect x="676" y="566" width="98" height="22" rx="4" fill={skin.accent} opacity="0.85" />
          </svg>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
