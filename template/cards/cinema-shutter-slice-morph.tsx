import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'ANAMORPHIC SHUTTER · 3D SLICE MORPH',
  slices: 12,
  scenes: [
    { index: 'ACT 01', title: '空气动力学雕塑', tag: 'CONCEPT GT · GALLERY', image: '' },
    { index: 'ACT 02', title: '几何光影建筑', tag: 'BAUHAUS · CONCRETE', image: '' },
    { index: 'ACT 03', title: '精密钛金美学', tag: 'TITANIUM · OPTICS', image: '' },
  ],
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
const easeInOutQuart = (x: number) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
};

export default function CinemaShutterSliceMorph({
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

  const N = config.slices || 12;
  const intro = easeInOutQuart(clamp(u / 0.10, 0, 1));

  // Two wave-staggered 180deg transitions across 3 scenes
  const t1Center = easeInOutQuart(clamp((u - 0.22) / 0.24, 0, 1));
  const t2Center = easeInOutQuart(clamp((u - 0.58) / 0.24, 0, 1));
  const waveActivity = Math.sin(t1Center * Math.PI) + Math.sin(t2Center * Math.PI);

  const stageW = 1620;
  const stageH = 820;
  const sliceW = stageW / N;

  const camZ = -180 * (1 - intro) - waveActivity * 150 + u * 64 + Math.sin(t * 1.1) * 14;
  const camRotY = Math.sin(t * 0.72) * 2.6 + (Math.sin(t1Center * Math.PI) - Math.sin(t2Center * Math.PI)) * 6.5;
  const camRotX = Math.sin(t * 0.55) * 1.6 - waveActivity * 2.5;

  // Non-overlapping smooth fade-out -> fade-in caption transitions (zero ghosting)
  const w0 = 1 - smoothstep((u - 0.22) / 0.08);
  const w1 = smoothstep((u - 0.31) / 0.08) * (1 - smoothstep((u - 0.58) / 0.08));
  const w2 = smoothstep((u - 0.67) / 0.08);
  const weights = [w0, w1, w2];

  const renderArtwork = (sceneIdx: number, sliceIdx: number) => {
    const sc = config.scenes[sceneIdx] || config.scenes[0];
    if (sc.image) {
      return (
        <Img
          src={sc.image}
          style={{
            position: 'absolute',
            top: 0,
            left: -sliceIdx * sliceW,
            width: stageW,
            height: stageH,
            objectFit: 'cover',
            maxWidth: 'none',
          }}
        />
      );
    }
    const hues = [skin.accent, skin.secondary, skin.accentBright];
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: -sliceIdx * sliceW,
          width: stageW,
          height: stageH,
          background: `radial-gradient(circle at ${30 + sceneIdx * 22}% 36%, ${hues[sceneIdx % 3]}55, transparent 58%), linear-gradient(135deg, ${skin.surfaceElevated}, ${skin.bg})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: skin.fontMono,
          fontSize: 180,
          fontWeight: 900,
          color: skin.borderStrong,
        }}
      >
        {sc.index}
      </div>
    );
  };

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
      {/* Top Cinema Bar */}
      <div
        style={{
          position: 'absolute',
          top: 38,
          left: 72,
          right: 72,
          zIndex: 30,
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
            gap: 14,
            padding: '10px 22px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.borderStrong}`,
            fontFamily: skin.fontMono,
            fontSize: 18,
            fontWeight: 900,
            color: skin.accentBright,
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: 999,
              backgroundColor: skin.accentBright,
              boxShadow: `0 0 14px ${skin.accentGlow}`,
            }}
          />
          {config.eyebrow}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {config.scenes.map((sc, idx) => (
            <span
              key={sc.index}
              style={{
                padding: '6px 16px',
                borderRadius: 999,
                fontFamily: skin.fontMono,
                fontSize: 16,
                fontWeight: 900,
                backgroundColor: weights[idx] > 0.5 ? skin.accent : skin.surfaceGlass,
                color: weights[idx] > 0.5 ? skin.accentContrastText : skin.textMuted,
                border: `1.5px solid ${weights[idx] > 0.5 ? skin.accentBright : skin.border}`,
              }}
            >
              {sc.index}
            </span>
          ))}
        </div>
      </div>

      {/* 3D Sliced Screen Container */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformStyle: 'preserve-3d',
          opacity: intro,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: stageW,
            height: stageH,
            transformStyle: 'preserve-3d',
            transform: `translate3d(0, 14px, ${camZ.toFixed(1)}px) rotateY(${camRotY.toFixed(2)}deg) rotateX(${camRotX.toFixed(2)}deg)`,
          }}
        >
          {Array.from({ length: N }).map((_, i) => {
            const delay1 = (i / (N - 1)) * 0.11;
            const delay2 = ((N - 1 - i) / (N - 1)) * 0.11;
            const p1 = easeInOutQuart(clamp((u - (0.20 + delay1)) / 0.16, 0, 1));
            const p2 = easeInOutQuart(clamp((u - (0.56 + delay2)) / 0.16, 0, 1));
            const angle = p1 * 180 + p2 * 180;
            const zSurge = (Math.sin(p1 * Math.PI) + Math.sin(p2 * Math.PI)) * 125;
            const edgeFlash = Math.abs(Math.sin((angle * Math.PI) / 180));
            const frontScene = angle > 175 ? 2 : 0;

            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: i * sliceW,
                  top: 0,
                  width: sliceW + 1,
                  height: stageH,
                  transformStyle: 'preserve-3d',
                  transform: `translateZ(${zSurge.toFixed(1)}px) rotateY(${angle.toFixed(2)}deg)`,
                }}
              >
                {/* Front Face (Scene 0 -> silently swapped to Scene 2 while hidden at 180deg) */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    overflow: 'hidden',
                    backfaceVisibility: 'hidden',
                    borderRadius: i === 0 ? '26px 0 0 26px' : i === N - 1 ? '0 26px 26px 0' : '0',
                    boxShadow: edgeFlash > 0.12 ? `inset 0 0 24px ${skin.accentGlow}` : 'none',
                  }}
                >
                  {renderArtwork(frontScene, i)}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `linear-gradient(90deg, rgba(255,255,255,${(edgeFlash * 0.34).toFixed(3)}), transparent 42%, rgba(0,0,0,${(edgeFlash * 0.25).toFixed(3)}))`,
                    }}
                  />
                </div>

                {/* Back Face (Scene 1) */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    overflow: 'hidden',
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    borderRadius: i === 0 ? '0 26px 26px 0' : i === N - 1 ? '26px 0 0 26px' : '0',
                    boxShadow: edgeFlash > 0.12 ? `inset 0 0 24px ${skin.accentGlow}` : 'none',
                  }}
                >
                  {renderArtwork(1, i)}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `linear-gradient(90deg, rgba(0,0,0,${(edgeFlash * 0.25).toFixed(3)}), transparent 58%, rgba(255,255,255,${(edgeFlash * 0.34).toFixed(3)}))`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Smooth Crossfading Cinema Caption */}
      {config.scenes.map((sc, idx) => {
        const w = weights[idx];
        if (w <= 0.01) return null;
        return (
          <div
            key={sc.index}
            style={{
              position: 'absolute',
              left: 112,
              bottom: 76,
              zIndex: 35,
              padding: '22px 32px',
              borderRadius: 22,
              backgroundColor: 'rgba(9, 12, 18, 0.78)',
              border: `1.5px solid ${skin.borderStrong}`,
              opacity: w * intro,
              transform: `translateY(${((1 - w) * 20).toFixed(1)}px)`,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
            }}
          >
            <span
              style={{
                padding: '7px 18px',
                borderRadius: 999,
                backgroundColor: skin.accent,
                color: skin.accentContrastText,
                fontFamily: skin.fontMono,
                fontSize: 20,
                fontWeight: 900,
              }}
            >
              {sc.index}
            </span>
            <div>
              <div style={{ fontSize: 40, fontWeight: 900, color: '#F8FAFC' }}>{sc.title}</div>
              <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, color: '#CBD5E1', marginTop: 4 }}>
                {sc.tag}
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
