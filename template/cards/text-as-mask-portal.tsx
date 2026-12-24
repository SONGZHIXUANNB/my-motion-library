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
  letter: 'S',
  eyebrow: 'INSIDE THE ARCHITECTURE',
  subline: 'DUAL-CHUCK PASS · PRECISION CUTTING',
  revealTitle: 'FULL-SCREEN 3D WORLD',
  revealTag: 'SEAMLESS PORTAL ENTRY',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 84,
};

export default function TextAsMaskPortal({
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

  const maskSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">` +
      `<text x="960" y="756" text-anchor="middle" font-family="Arial Black, Impact, Segoe UI Black, sans-serif" ` +
      `font-weight="900" font-size="760" fill="#ffffff">${config.letter}</text></svg>`
  );
  const maskUrl = `url("data:image/svg+xml,${maskSvg}")`;

  const stageIn = interpolate(t, [0.0, 0.28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const driftX = interpolate(t, [0.1, 1.2], [70, -70], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.3, 0, 0.7, 1),
  });
  const inhale = interpolate(t, [1.1, 1.25], [1.0, 0.955], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const zoomU = interpolate(t, [1.25, 1.78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const portalScale =
    t < 1.25
      ? interpolate(stageIn, [0, 1], [1.06, 1.0]) * inhale
      : 0.955 * Math.pow(44 / 0.955, Math.pow(zoomU, 1.8));

  const metaOp =
    stageIn *
    interpolate(t, [1.04, 1.22], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  const fullTakeoverOp = interpolate(zoomU, [0.72, 0.94], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const labelPop =
    t >= 1.82
      ? spring({ frame: frame - Math.round(1.82 * fps), fps, config: { damping: 18, stiffness: 210, mass: 0.8 } })
      : 0;

  const renderWorldContent = (shift: number, scale: number) => (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(ellipse at 52% 48%, ${skin.accent}55 0%, ${skin.secondary}28 45%, ${skin.surface} 85%)`,
        transform: `translateX(${shift.toFixed(1)}px) scale(${scale.toFixed(4)})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 1120,
          height: 540,
          borderRadius: 28,
          border: `2px solid ${skin.borderStrong}`,
          background: `linear-gradient(135deg, ${skin.surfaceElevated} 0%, ${skin.bg} 100%)`,
          boxShadow: `0 40px 100px rgba(0,0,0,0.65), 0 0 80px ${skin.accentGlow}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: skin.fontMono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '0.28em',
            color: skin.accent,
            opacity: labelPop > 0 ? labelPop : 0.9,
          }}
        >
          {config.revealTag}
        </div>
        <div
          style={{
            fontSize: 74,
            fontWeight: 900,
            letterSpacing: '0.04em',
            color: skin.textPrimary,
            opacity: labelPop > 0 ? labelPop : 0.9,
          }}
        >
          {config.revealTitle}
        </div>
      </div>
    </div>
  );

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: skin.bg, fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {/* Stage 1 stays opaque until Stage 2 reaches 1.0 (zero alpha-bleed flash!) */}
      {fullTakeoverOp < 0.999 && (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 48%, ${skin.surfaceElevated} 0%, ${skin.bg} 78%)` }}>
          <div
            style={{
              position: 'absolute',
              top: 86,
              left: 0,
              right: 0,
              textAlign: 'center',
              fontFamily: skin.fontMono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.32em',
              color: skin.accent,
              opacity: metaOp,
            }}
          >
            {config.eyebrow}
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 112,
              left: 0,
              right: 0,
              textAlign: 'center',
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: skin.textSecondary,
              opacity: metaOp,
            }}
          >
            {config.subline}
          </div>

          <div
            style={{
              position: 'absolute',
              inset: 0,
              WebkitMaskImage: maskUrl,
              maskImage: maskUrl,
              WebkitMaskSize: '1920px 1080px',
              maskSize: '1920px 1080px',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              transform: `scale(${portalScale.toFixed(4)})`,
              transformOrigin: '960px 540px',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: `scale(${(1 / portalScale).toFixed(5)})`,
                transformOrigin: '960px 540px',
              }}
            >
              {renderWorldContent(driftX * (1 - zoomU), interpolate(zoomU, [0, 1], [1.14, 1.0]))}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Stage 2 overlays cleanly ON TOP of Stage 1 */}
      {fullTakeoverOp > 0.005 && (
        <AbsoluteFill style={{ opacity: fullTakeoverOp, backgroundColor: skin.bg }}>
          {renderWorldContent(0, 1.0 + Math.max(0, t - 1.78) * 0.02)}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
}
