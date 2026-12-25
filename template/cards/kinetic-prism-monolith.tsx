import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'MONOLITH SERIES · 3D SPATIAL SHOWCASE',
  faces: [
    { index: '01', title: '空气动力学曲面', subtitle: 'AERO SCULPTURE · FORM', metric: '0.19 Cd', image: '' },
    { index: '02', title: '航空钛金精雕', subtitle: 'TITANIUM · SAPPHIRE', metric: '5-AXIS CNC', image: '' },
    { index: '03', title: '包豪斯空间秩序', subtitle: 'ARCHITECTURAL · LIGHT', metric: '16:9 RATIO', image: '' },
    { index: '04', title: '光学棱镜焦散场', subtitle: 'OPTICAL · CAUSTICS', metric: '99.4% T%', image: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 264,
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

// Normalized 4-face rotation schedule (u in 0..1 -> turnIndex 0..3)
function getTurnProgress(u: number): number {
  const segs: [number, number][] = [
    [0.18, 0.34],
    [0.44, 0.60],
    [0.70, 0.86],
  ];
  let pos = 0;
  for (const [s, e] of segs) {
    if (u >= e) pos += 1;
    else if (u > s) pos += easeInOutCubic((u - s) / (e - s));
  }
  return pos;
}

export default function KineticPrismMonolith({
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

  const intro = easeOutCubic(clamp(u / 0.085, 0, 1));
  const introVis = 0.25 + 0.75 * intro;
  const turn = getTurnProgress(u);
  const introSpin = (1 - intro) * 18;
  const rotY = introSpin - turn * 90 + Math.sin(t * 0.9) * 2.4;

  // Dynamic camera pull-back during each 90deg turn for sculptural breathing room
  const frac = turn - Math.floor(turn);
  const turnPulse = Math.sin(frac * Math.PI);
  const camZ = -150 * (1 - intro) - turnPulse * 176 + u * 56 + Math.sin(t * 1.15) * 16;
  const camRotX = -9.5 - (1 - intro) * 4 - turnPulse * 4.2 + Math.sin(t * 0.75) * 1.5;
  const floatY = -6 + Math.sin(t * 1.35) * 11;

  const nearestIdx = clamp(Math.round(turn), 0, 3);
  const FACE_W = 800;
  const FACE_H = 536;
  const HALF = FACE_W / 2;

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
          top: 42,
          left: 68,
          right: 68,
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
            padding: '10px 24px',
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
              boxShadow: `0 0 16px ${skin.accentGlow}`,
            }}
          />
          {config.eyebrow}
        </div>
        <div
          style={{
            display: 'flex',
            gap: 10,
            padding: '8px 16px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.border}`,
          }}
        >
          {config.faces.map((f, idx) => (
            <span
              key={f.index}
              style={{
                fontFamily: skin.fontMono,
                fontSize: 16,
                fontWeight: 900,
                padding: '4px 14px',
                borderRadius: 999,
                backgroundColor: idx === nearestIdx ? skin.accent : 'transparent',
                color: idx === nearestIdx ? skin.accentContrastText : skin.textMuted,
              }}
            >
              {f.index}
            </span>
          ))}
        </div>
      </div>

      {/* 3D Sculptural Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformStyle: 'preserve-3d',
          opacity: introVis,
          transform: `translate3d(0, ${(36 + floatY).toFixed(1)}px, ${camZ.toFixed(1)}px) rotateX(${camRotX.toFixed(2)}deg)`,
        }}
      >
        {/* Outer Differential Orbital Rings */}
        <div
          style={{
            position: 'absolute',
            width: 1440,
            height: 1440,
            borderRadius: '50%',
            border: `2px dashed ${skin.borderStrong}`,
            opacity: 0.42,
            transform: `translateY(110px) rotateX(82deg) rotateZ(${(turn * 42 + t * 8).toFixed(2)}deg)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 1180,
            height: 1180,
            borderRadius: '50%',
            border: `2px solid ${skin.border}`,
            boxShadow: `0 0 80px ${skin.accentSoft}`,
            opacity: 0.65,
            transform: `translateY(290px) rotateX(86deg) rotateZ(${(-turn * 68 - t * 12).toFixed(2)}deg)`,
          }}
        />

        {/* Floor Volumetric Glow Reflection */}
        <div
          style={{
            position: 'absolute',
            width: 980,
            height: 980,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${skin.accentGlow} 0%, ${skin.accentSoft} 38%, transparent 70%)`,
            opacity: skin.isLight ? 0.34 : 0.48,
            transform: `translateY(${HALF - 60}px) rotateX(90deg) scale(${(1 + turnPulse * 0.14).toFixed(3)})`,
          }}
        />

        {/* True 4-Face 3D Prism Monolith */}
        <div
          style={{
            position: 'relative',
            width: FACE_W,
            height: FACE_H,
            transformStyle: 'preserve-3d',
            transform: `rotateY(${rotY.toFixed(2)}deg)`,
          }}
        >
          {/* Top Machined Cap */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: (FACE_H - FACE_W) / 2,
              width: FACE_W,
              height: FACE_W,
              background: `radial-gradient(circle at 50% 50%, ${skin.surfaceElevated}, ${skin.surface} 72%)`,
              border: `2px solid ${skin.borderStrong}`,
              boxShadow: `inset 0 0 60px ${skin.accentSoft}`,
              transform: `translateY(${-FACE_H / 2}px) rotateX(90deg)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 440,
                height: 440,
                borderRadius: '50%',
                border: `2px solid ${skin.borderStrong}`,
                opacity: 0.55,
              }}
            />
          </div>

          {config.faces.map((face, idx) => {
            const faceDeg = idx * 90 + rotY;
            const rad = (faceDeg * Math.PI) / 180;
            const frontness = Math.cos(rad); // 1 when facing camera, 0 at 90deg
            const w = smoothstep(clamp((frontness - 0.12) / 0.88, 0, 1));
            const sheenX = clamp((Math.sin(rad) + 0.65) / 1.3, 0, 1);

            return (
              <div
                key={face.index}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 28,
                  overflow: 'hidden',
                  backgroundColor: skin.surfaceElevated,
                  border: `3px solid ${w > 0.5 ? skin.accentBright : skin.border}`,
                  boxShadow: `0 36px 90px rgba(0,0,0,${skin.isLight ? '0.22' : '0.62'}), 0 0 ${(52 * w).toFixed(1)}px ${skin.accentGlow}`,
                  backfaceVisibility: 'hidden',
                  transform: `rotateY(${idx * 90}deg) translateZ(${HALF}px)`,
                }}
              >
                {face.image ? (
                  <Img
                    src={face.image}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transform: `scale(${(1.03 + 0.05 * w + u * 0.05).toFixed(4)})`,
                      filter: `brightness(${(0.55 + 0.45 * w).toFixed(3)})`,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      background: `radial-gradient(circle at 28% 22%, ${skin.accentSoft}, transparent 58%), linear-gradient(145deg, ${skin.surfaceElevated}, ${skin.bg})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: skin.fontMono,
                      fontSize: 160,
                      fontWeight: 900,
                      color: skin.borderStrong,
                    }}
                  >
                    {face.index}
                  </div>
                )}

                {/* Dynamic Specular Sheen Sweeping Across Face During Rotation */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(112deg, transparent ${(sheenX * 100 - 24).toFixed(1)}%, rgba(255,255,255,${(0.24 * (1 - w * 0.45)).toFixed(3)}) ${(sheenX * 100).toFixed(1)}%, transparent ${(sheenX * 100 + 24).toFixed(1)}%)`,
                    pointerEvents: 'none',
                  }}
                />

                {/* Top Metric Chip */}
                <div
                  style={{
                    position: 'absolute',
                    top: 26,
                    right: 28,
                    padding: '8px 20px',
                    borderRadius: 999,
                    backgroundColor: 'rgba(9, 12, 18, 0.72)',
                    border: `1.5px solid ${skin.borderStrong}`,
                    fontFamily: skin.fontMono,
                    fontSize: 20,
                    fontWeight: 900,
                    color: skin.accentBright,
                    opacity: 0.35 + 0.65 * w,
                  }}
                >
                  {face.metric}
                </div>

                {/* Bottom Glass Caption */}
                <div
                  style={{
                    position: 'absolute',
                    left: 28,
                    right: 28,
                    bottom: 26,
                    padding: '20px 26px',
                    borderRadius: 20,
                    backgroundColor: 'rgba(9, 12, 18, 0.78)',
                    border: '1.5px solid rgba(255,255,255,0.16)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    opacity: 0.35 + 0.65 * w,
                    transform: `translateY(${((1 - w) * 18).toFixed(1)}px)`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                    <span
                      style={{
                        padding: '6px 16px',
                        borderRadius: 999,
                        backgroundColor: skin.accent,
                        color: skin.accentContrastText,
                        fontFamily: skin.fontMono,
                        fontSize: 22,
                        fontWeight: 900,
                      }}
                    >
                      {face.index}
                    </span>
                    <span style={{ fontSize: 36, fontWeight: 900, color: '#F8FAFC' }}>{face.title}</span>
                  </div>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, color: '#CBD5E1' }}>
                    {face.subtitle}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}
