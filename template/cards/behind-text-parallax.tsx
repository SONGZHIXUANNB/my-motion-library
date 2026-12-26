import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: '02 · NEXT-GEN ARCHITECTURE',
  subtitle: 'SPATIAL PARALLAX SYSTEM',
  giantWord: 'APEX PRO',
  hostCutoutImage: '',
  backdropImage: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 126,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

export default function BehindTextParallax({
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
  const rise = easeOutCubic((u - 0.04) / 0.26);

  // Opposite 3D depth parallax between background giant text and foreground presenter
  const bgScale = 1.04 + u * 0.06;
  const textDriftX = 24 - u * 64;
  const hostScale = 1.0 + u * 0.065;
  const hostDriftX = -12 + u * 28;
  const hostFloatY = Math.sin(t * 1.2) * 4;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: skin.bg, fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {/* Layer 1: Moody Studio Bokeh Backdrop */}
      {config.backdropImage ? (
        <Img
          src={config.backdropImage}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: skin.isLight ? 'blur(12px) brightness(1.06)' : 'blur(12px) brightness(0.36) saturate(1.1)',
            opacity: skin.isLight ? 0.28 : 0.92,
            transform: `scale(${bgScale.toFixed(4)})`,
          }}
        />
      ) : (
        <AbsoluteFill style={{ background: skin.bgRadial }} />
      )}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 44%, ${skin.accentSoft} 0%, transparent 62%)`,
        }}
      />

      {/* Layer 2: Monumental Architectural Typography Behind Presenter's Shoulders */}
      <div
        style={{
          position: 'absolute',
          top: 148,
          left: 0,
          right: 0,
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          overflow: 'hidden',
          opacity: rise,
        }}
      >
        <div
          style={{
            fontFamily: skin.fontMono,
            fontSize: 300,
            fontWeight: 900,
            lineHeight: 0.9,
            whiteSpace: 'nowrap',
            letterSpacing: `${(0.16 - 0.12 * rise).toFixed(3)}em`,
            color: skin.textPrimary,
            textShadow: skin.isLight ? '0 16px 40px rgba(15,23,42,0.14)' : `0 22px 64px rgba(0,0,0,0.72), 0 0 42px ${skin.accentSoft}`,
            transform: `translate3d(${textDriftX.toFixed(1)}px, ${((1 - rise) * 160).toFixed(1)}px, 0)`,
          }}
        >
          {config.giantWord}
        </div>
      </div>

      {/* Layer 3: Foreground AI-Matted Presenter Cutout (Crisp Depth Separation) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -18,
          width: 720,
          height: 890,
          marginLeft: -360,
          zIndex: 20,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          pointerEvents: 'none',
          transform: `translate3d(${hostDriftX.toFixed(1)}px, ${hostFloatY.toFixed(1)}px, 0) scale(${hostScale.toFixed(4)})`,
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
              filter: `drop-shadow(0 24px 52px rgba(0,0,0,0.72)) drop-shadow(0 0 28px ${skin.accentSoft})`,
            }}
          />
        ) : (
          <svg viewBox="0 0 420 560" style={{ height: '94%', width: 'auto' }}>
            <ellipse cx="210" cy="148" rx="64" ry="78" fill="#334155" stroke={skin.accent} strokeWidth="2.5" />
            <path d="M 54 560 C 60 360, 110 264, 210 264 C 310 264, 360 360, 366 560 Z" fill="#1E293B" stroke={skin.accent} strokeWidth="2.5" />
          </svg>
        )}
      </div>

      {/* Top Left Editorial Chapter Caption */}
      <div
        style={{
          position: 'absolute',
          top: 52,
          left: 76,
          zIndex: 25,
          opacity: rise,
          transform: `translateY(${((1 - rise) * 18).toFixed(1)}px)`,
        }}
      >
        <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 900, letterSpacing: '0.24em', color: skin.accentBright }}>
          {config.eyebrow}
        </div>
        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '0.08em', color: skin.textPrimary, marginTop: 6 }}>
          {config.subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
}
