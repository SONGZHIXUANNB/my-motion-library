import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'EDITORIAL FAN DECK · SPOTLIGHT',
  cards: [
    { tag: '01 · ARCHITECTURE', caption: '聚光 01 · 包豪斯几何光影建筑切面', image: '' },
    { tag: '02 · OPTICS LAB', caption: '聚光 02 · 电影级全画幅光学镀膜微距', image: '' },
    { tag: '03 · DIRECTOR STUDIO', caption: '聚光 03 · 未来极简导演数字工作空间', image: '' },
    { tag: '04 · LIGHT PRISM', caption: '聚光 04 · 水晶棱镜折射焦散光影静物', image: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 270,
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeInOutCubic = (x: number) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
const easeOutBack = (x: number) => {
  const t = clamp(x, 0, 1);
  const c1 = 1.35;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Normalized spotlight focus weight over u in 0..1 (auto-scales to any durationInFrames)
function cardFocusWeight(u: number, idx: number, total: number): number {
  const start = 0.12 + idx * 0.21;
  const inDur = 0.075;
  const outStart = start + 0.165;
  const outDur = 0.065;
  if (u <= start) return 0;
  if (u < start + inDur) return easeInOutCubic((u - start) / inDur);
  if (idx === total - 1) return 1;
  if (u < outStart) return 1;
  if (u < outStart + outDur) return 1 - easeInOutCubic((u - outStart) / outDur);
  return 0;
}

export default function EditorialFanSpotlight({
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
  const count = config.cards.length;

  const weights = config.cards.map((_, i) => cardFocusWeight(u, i, count));
  let maxW = 0;
  let activeIdx = 0;
  weights.forEach((w, i) => {
    if (w >= maxW) {
      maxW = w;
      activeIdx = i;
    }
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        perspective: 1800,
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: 44, left: 64, fontFamily: skin.fontMono, fontSize: 18, fontWeight: 900, letterSpacing: '0.16em', color: skin.accentBright }}>
        {config.eyebrow}
      </div>

      {config.cards.map((card, i) => {
        const offset = i - (count - 1) / 2;
        // Staggered spring deal-in
        const dealP = easeOutBack(clamp((u - i * 0.016) / 0.09, 0, 1));
        const dealOp = clamp((u - i * 0.016) / 0.045, 0, 1);

        const fanX = offset * 340 * dealP;
        const fanY = (Math.abs(offset) * 52 + 40) * dealP + (1 - dealP) * 180;
        const fanRot = offset * 10 * dealP;
        const fanSc = 0.76 * dealP + 0.1;
        const fanZ = -90 - Math.abs(offset) * 40;

        const w = weights[i];
        const breatheY = Math.sin(t * 2.1 + i) * 6 * w;

        const tx = lerp(fanX, 0, w);
        const ty = lerp(fanY, -34 + breatheY, w);
        const rot = lerp(fanRot, 0, w);
        const sc = lerp(fanSc, 1.16, w);
        const z = lerp(fanZ, 220, w);
        const bright = lerp(0.62, 1.0, w);
        const op = dealOp * lerp(0.76, 1.0, w);

        return (
          <div
            key={card.tag}
            style={{
              position: 'absolute',
              left: '50%',
              top: '54%',
              width: 880,
              height: 520,
              marginLeft: -440,
              marginTop: -260,
              borderRadius: 30,
              overflow: 'hidden',
              backgroundColor: skin.surfaceElevated,
              border: `3px solid ${w > 0.4 ? skin.accentBright : skin.border}`,
              boxShadow: `0 36px 90px rgba(0,0,0,${(0.45 + 0.2 * w).toFixed(2)}), 0 0 ${(48 * w).toFixed(1)}px ${skin.accentGlow}`,
              zIndex: Math.round(10 + w * 20 - Math.abs(offset)),
              opacity: op,
              filter: `brightness(${bright.toFixed(3)})`,
              transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${z.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`,
            }}
          >
            {card.image ? (
              <Img src={card.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${skin.surfaceElevated}, ${skin.bg})` }} />
            )}
            <div
              style={{
                position: 'absolute',
                top: 24,
                left: 24,
                padding: '8px 20px',
                borderRadius: 999,
                backgroundColor: skin.surfaceGlass,
                border: `1.5px solid ${skin.borderStrong}`,
                fontFamily: skin.fontMono,
                fontSize: 18,
                fontWeight: 900,
                color: skin.accentBright,
              }}
            >
              {card.tag}
            </div>
          </div>
        );
      })}

      <div
        style={{
          position: 'absolute',
          bottom: 52,
          left: '50%',
          transform: `translate(-50%, ${((1 - maxW) * 14).toFixed(1)}px)`,
          opacity: 0.35 + 0.65 * maxW,
          padding: '16px 40px',
          borderRadius: 999,
          backgroundColor: skin.surfaceGlass,
          border: `1.5px solid ${skin.borderStrong}`,
          fontSize: 26,
          fontWeight: 900,
          color: skin.textPrimary,
          zIndex: 40,
          whiteSpace: 'nowrap',
        }}
      >
        {config.cards[activeIdx]?.caption}
      </div>
    </AbsoluteFill>
  );
}
