import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'ARCHITECTURAL ORIGAMI · 3D HINGE UNFOLD',
  badge: 'UNFOLD · 09 PANELS',
  title: '建筑级立体折艺展幕',
  subline: 'BAUHAUS GEOMETRY · SEAMLESS 3D UNFOLD',
  image: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 252,
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smoothstep = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const easeInOutCubic = (x: number) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

const FULL_W = 1536;
const FULL_H = 828;
const CELL_W = FULL_W / 3;
const CELL_H = FULL_H / 3;

export default function OrigamiFoldingStageReveal({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const u = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);
  const skin = getSkin(skinId);

  const intro = easeOutCubic(clamp(u / 0.10, 0, 1));
  // Stage 1: Left & Right wings unfold from behind (-132deg / +132deg -> 0deg)
  const wingLR = easeInOutCubic(clamp((u - 0.14) / 0.24, 0, 1));
  // Stage 2: Top & Bottom wings unfold (+132deg / -132deg -> 0deg)
  const wingTB = easeInOutCubic(clamp((u - 0.24) / 0.24, 0, 1));
  // Stage 3: Four corner wings attached to Left & Right unfold (+136deg / -136deg -> 0deg)
  const corners = easeInOutCubic(clamp((u - 0.42) / 0.24, 0, 1));
  // Stage 4: Subtle architectural triptych gallery stance (+8.5deg gentle embrace)
  const triptych = easeInOutCubic(clamp((u - 0.68) / 0.18, 0, 1));

  const angLeft = -132 * (1 - wingLR) + triptych * 10;
  const angRight = 132 * (1 - wingLR) - triptych * 10;
  const angTop = 132 * (1 - wingTB);
  const angBottom = -132 * (1 - wingTB);
  const angCornerTop = 136 * (1 - corners);
  const angCornerBot = -136 * (1 - corners);

  const seamFade = 1 - smoothstep((u - 0.62) / 0.14) * 0.78;
  const captionIn = smoothstep((u - 0.66) / 0.14);

  const unfoldBloom = wingLR * 0.55 + corners * 0.45;
  const camZ = 420 * (1 - unfoldBloom) + u * 72 + Math.sin(t * 1.0) * 14;
  const camRotY = (16 * (1 - wingLR) - 8 * (1 - corners)) + Math.sin(t * 0.68) * 3.0;
  const camRotX = (12 * (1 - wingTB) + 4) + Math.cos(t * 0.6) * 1.8;

  const renderPanelContent = (col: number, row: number, foldRatio: number) => (
    <>
      {/* Front Face (sliced 3x3 seamlessly from 16:9 image) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          backfaceVisibility: 'hidden',
          border: `1.5px solid rgba(255,255,255,${(0.24 * seamFade).toFixed(3)})`,
          backgroundColor: skin.surfaceElevated,
        }}
      >
        {config.image ? (
          <Img
            src={config.image}
            style={{
              position: 'absolute',
              left: -col * CELL_W,
              top: -row * CELL_H,
              width: FULL_W,
              height: FULL_H,
              objectFit: 'cover',
              maxWidth: 'none',
            }}
          />
        ) : (
          <div
            style={{
              position: 'absolute',
              left: -col * CELL_W,
              top: -row * CELL_H,
              width: FULL_W,
              height: FULL_H,
              background: `radial-gradient(circle at 46% 38%, ${skin.accentSoft}, ${skin.bg} 72%)`,
            }}
          />
        )}
        {/* Realistic Crease Shading Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#04060A',
            opacity: clamp(foldRatio * 0.56, 0, 0.56),
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Etched Metallic Backplate visible during fold */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          background: `linear-gradient(135deg, ${skin.surfaceElevated}, ${skin.surface})`,
          border: `2px solid ${skin.borderStrong}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: skin.fontMono,
          fontSize: 22,
          fontWeight: 900,
          color: skin.borderStrong,
        }}
      >
        {`P${row * 3 + col + 1}`}
      </div>
    </>
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
        perspective: 2200,
      }}
    >
      {/* Top HUD */}
      <div
        style={{
          position: 'absolute',
          top: 38,
          left: 72,
          right: 72,
          zIndex: 40,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: intro,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.borderStrong}`,
            fontFamily: skin.fontMono,
            fontSize: 17,
            fontWeight: 900,
            color: skin.accentBright,
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: skin.accentBright, boxShadow: `0 0 12px ${skin.accentGlow}` }} />
          {config.eyebrow}
        </div>
        <div
          style={{
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.border}`,
            fontFamily: skin.fontMono,
            fontSize: 16,
            fontWeight: 900,
            color: skin.textSecondary,
          }}
        >
          {config.badge}
        </div>
      </div>

      {/* 3D Origami Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformStyle: 'preserve-3d',
          opacity: 0.72 + 0.28 * intro,
        }}
      >
        {/* Center Root Panel (col=1, row=1) */}
        <div
          style={{
            position: 'relative',
            width: CELL_W,
            height: CELL_H,
            transformStyle: 'preserve-3d',
            transform: `translate3d(0, 12px, ${camZ.toFixed(1)}px) rotateY(${camRotY.toFixed(2)}deg) rotateX(${camRotX.toFixed(2)}deg)`,
          }}
        >
          {renderPanelContent(1, 1, 0)}

          {/* Top Wing (col=1, row=0) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              bottom: '100%',
              width: CELL_W,
              height: CELL_H,
              transformStyle: 'preserve-3d',
              transformOrigin: 'center bottom',
              transform: `rotateX(${angTop.toFixed(2)}deg)`,
            }}
          >
            {renderPanelContent(1, 0, 1 - wingTB)}
          </div>

          {/* Bottom Wing (col=1, row=2) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: '100%',
              width: CELL_W,
              height: CELL_H,
              transformStyle: 'preserve-3d',
              transformOrigin: 'center top',
              transform: `rotateX(${angBottom.toFixed(2)}deg)`,
            }}
          >
            {renderPanelContent(1, 2, 1 - wingTB)}
          </div>

          {/* Left Wing (col=0, row=1) + Top-Left & Bottom-Left Corner Hinges */}
          <div
            style={{
              position: 'absolute',
              right: '100%',
              top: 0,
              width: CELL_W,
              height: CELL_H,
              transformStyle: 'preserve-3d',
              transformOrigin: 'right center',
              transform: `rotateY(${angLeft.toFixed(2)}deg)`,
            }}
          >
            {renderPanelContent(0, 1, 1 - wingLR)}

            <div
              style={{
                position: 'absolute',
                left: 0,
                bottom: '100%',
                width: CELL_W,
                height: CELL_H,
                transformStyle: 'preserve-3d',
                transformOrigin: 'center bottom',
                transform: `rotateX(${angCornerTop.toFixed(2)}deg)`,
              }}
            >
              {renderPanelContent(0, 0, 1 - corners)}
            </div>

            <div
              style={{
                position: 'absolute',
                left: 0,
                top: '100%',
                width: CELL_W,
                height: CELL_H,
                transformStyle: 'preserve-3d',
                transformOrigin: 'center top',
                transform: `rotateX(${angCornerBot.toFixed(2)}deg)`,
              }}
            >
              {renderPanelContent(0, 2, 1 - corners)}
            </div>
          </div>

          {/* Right Wing (col=2, row=1) + Top-Right & Bottom-Right Corner Hinges */}
          <div
            style={{
              position: 'absolute',
              left: '100%',
              top: 0,
              width: CELL_W,
              height: CELL_H,
              transformStyle: 'preserve-3d',
              transformOrigin: 'left center',
              transform: `rotateY(${angRight.toFixed(2)}deg)`,
            }}
          >
            {renderPanelContent(2, 1, 1 - wingLR)}

            <div
              style={{
                position: 'absolute',
                left: 0,
                bottom: '100%',
                width: CELL_W,
                height: CELL_H,
                transformStyle: 'preserve-3d',
                transformOrigin: 'center bottom',
                transform: `rotateX(${angCornerTop.toFixed(2)}deg)`,
              }}
            >
              {renderPanelContent(2, 0, 1 - corners)}
            </div>

            <div
              style={{
                position: 'absolute',
                left: 0,
                top: '100%',
                width: CELL_W,
                height: CELL_H,
                transformStyle: 'preserve-3d',
                transformOrigin: 'center top',
                transform: `rotateX(${angCornerBot.toFixed(2)}deg)`,
              }}
            >
              {renderPanelContent(2, 2, 1 - corners)}
            </div>
          </div>
        </div>
      </div>

      {/* Architectural Caption Reveal */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          bottom: 72,
          zIndex: 45,
          padding: '20px 32px',
          borderRadius: 22,
          backgroundColor: 'rgba(9, 12, 18, 0.84)',
          border: `1.5px solid ${skin.borderStrong}`,
          opacity: captionIn,
          transform: `translate3d(0, ${((1 - captionIn) * 20).toFixed(1)}px, 0)`,
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 900, color: '#F8FAFC' }}>{config.title}</div>
        <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, color: skin.accentBright, marginTop: 6 }}>
          {config.subline}
        </div>
      </div>
    </AbsoluteFill>
  );
}
