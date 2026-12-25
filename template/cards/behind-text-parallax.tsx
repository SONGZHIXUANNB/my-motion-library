import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  giantTitle: 'A6P',
  eyebrow: '02 · NEXT-GEN ARCHITECTURE',
  subtitle: 'SPATIAL VISION ARCHITECTURE',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 96,
};

export default function BehindTextParallax({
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

  const rise = interpolate(t, [0.1, 0.85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const exit = interpolate(t, [2.7, 3.2], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const syncZoom = 1 + interpolate(t, [0, 3.2], [0, 0.028], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const parallaxX = interpolate(t, [0.4, 3.2], [0, -28], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: skin.bg, fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {/* Layer 1: Base studio background (pixel-locked to syncZoom) */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 40%, ${skin.surfaceElevated} 0%, ${skin.bg} 78%)`,
          transform: `scale(${syncZoom.toFixed(4)})`,
        }}
      />

      {/* Layer 2 (BEHIND PRESENTER): Monumental Architectural Typography */}
      <div
        style={{
          position: 'absolute',
          top: 174,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          overflow: 'hidden',
          opacity: rise * exit,
        }}
      >
        <div
          style={{
            fontSize: 352,
            fontWeight: 900,
            lineHeight: 0.86,
            letterSpacing: `${interpolate(rise, [0, 1], [0.18, 0.08]).toFixed(3)}em`,
            color: skin.textPrimary,
            textShadow: '0 24px 68px rgba(0,0,0,0.68)',
            transform: `translateY(${interpolate(rise, [0, 1], [220, 0]).toFixed(1)}px) translateX(${parallaxX.toFixed(1)}px)`,
          }}
        >
          {config.giantTitle}
        </div>
      </div>

      {/* Layer 3 (TOP FOREGROUND): Presenter Cutout Silhouette placeholder (1:1 pixel-locked to syncZoom!) */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        fill="none"
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${syncZoom.toFixed(4)})`,
          filter: 'drop-shadow(0 14px 28px rgba(0,0,0,0.62))',
        }}
      >
        <defs>
          <linearGradient id="hostSil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>
        <ellipse cx="960" cy="445" rx="92" ry="112" fill="url(#hostSil)" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
        <path
          d="M 740 1080 C 748 790, 815 620, 960 620 C 1105 620, 1172 790, 1180 1080 Z"
          fill="url(#hostSil)"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="2"
        />
      </svg>

      {/* Layer 4: Clean Editorial Chapter Eyebrow clear of presenter */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 96,
          opacity: rise * exit,
          transform: `translateY(${interpolate(rise, [0, 1], [16, 0])}px)`,
        }}
      >
        <div style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 700, letterSpacing: '0.26em', color: skin.accent }}>
          {config.eyebrow}
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '0.08em', color: skin.textPrimary, marginTop: 6 }}>
          {config.subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
}
