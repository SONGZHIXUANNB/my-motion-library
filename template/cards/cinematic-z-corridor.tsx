import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: '3D Z-CORRIDOR · CINEMATIC FLYTHROUGH',
  shots: [
    { label: '01 · 建筑结构纵深', image: '' },
    { label: '02 · 精密光学微距', image: '' },
    { label: '03 · 沉浸创作空间', image: '' },
    { label: '04 · 棱镜光影收束', image: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 252,
};

const Z_POS = [-440, -1520, -2600, -3640];
const X_SIDE = [-460, 460, -440, 0];

export default function CinematicZCorridor({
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
  const u = Math.max(0, Math.min(1, frame / Math.max(1, durationInFrames - 1)));
  const easeInOutQuart = (x: number) => {
    const v = Math.max(0, Math.min(1, x));
    return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
  };
  const camZ =
    easeInOutQuart((u - 0.06) / 0.21) * 1120 +
    easeInOutQuart((u - 0.29) / 0.21) * 1120 +
    easeInOutQuart((u - 0.52) / 0.26) * 1420 +
    u * 260; // continuous breathing forward dolly (auto-scales to any duration)

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        perspective: 1240,
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: 44, left: 64, fontFamily: skin.fontMono, fontSize: 18, fontWeight: 900, letterSpacing: '0.16em', color: skin.accentBright, zIndex: 20 }}>
        {config.eyebrow}
      </div>

      {config.shots.map((shot, i) => {
        const isLast = i === config.shots.length - 1;
        const relZ = (Z_POS[i] ?? -440 - i * 1080) + camZ;
        // Never dead-clamp: smooth transition into slow Ken-Burns breathing push
        const finalZ = isLast ? (relZ < 40 ? relZ : 40 + (relZ - 40) * 0.28) : relZ;
        const heroW = isLast ? Math.max(0, Math.min(1, (finalZ + 560) / 600)) : 0;
        const swayY = Math.sin(t * 1.45 + i * 1.1) * 10;
        const swayRot = Math.sin(t * 1.2 + i) * 2.2;
        const x = X_SIDE[i] ?? (i % 2 === 0 ? -440 : 440);
        const rotY = isLast ? (1 - heroW) * 14 + swayRot * heroW : (x < 0 ? 20 : -20) + swayRot * 0.4;
        let op = 1;
        if (!isLast && finalZ > 360) op = Math.max(0, Math.min(1, 1 - (finalZ - 360) / 280));
        if (finalZ < -2800) op = Math.max(0, Math.min(1, 1 + (finalZ + 2800) / 800));

        return (
          <div
            key={shot.label}
            style={{
              position: 'absolute',
              left: '50%',
              top: '52%',
              width: 960,
              height: 560,
              marginLeft: -480,
              marginTop: -280,
              borderRadius: 30,
              overflow: 'hidden',
              backgroundColor: skin.surfaceElevated,
              border: `3px solid ${isLast && heroW > 0.5 ? skin.accentBright : skin.borderStrong}`,
              boxShadow: isLast && heroW > 0.5
                ? `0 40px 96px rgba(0,0,0,0.65), 0 0 ${(48 * heroW).toFixed(1)}px ${skin.accentGlow}`
                : '0 32px 80px rgba(0,0,0,0.55)',
              opacity: op,
              transform: `translate3d(${x}px, ${(isLast ? swayY : (i % 2 === 0 ? -36 : 36) + swayY).toFixed(1)}px, ${finalZ.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg)`,
            }}
          >
            {shot.image ? (
              <Img src={shot.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${skin.surfaceElevated}, ${skin.bg})` }} />
            )}
            <div
              style={{
                position: 'absolute',
                left: 28,
                bottom: 28,
                padding: '12px 24px',
                borderRadius: 14,
                backgroundColor: skin.surfaceGlass,
                border: `1.5px solid ${skin.borderStrong}`,
                fontSize: 26,
                fontWeight: 900,
                color: skin.textPrimary,
              }}
            >
              {shot.label}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
