import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { getSkin, SkinId, ThemeSkin } from '../skins';

export interface WallMediaItem {
  tag: string;
  title: string;
  mediaSrc?: string;
}

export const CONFIG: {
  eyebrow: string;
  items: [WallMediaItem, WallMediaItem, WallMediaItem];
} = {
  eyebrow: '3D GALLERY WALL · DOLLY TOUR',
  items: [
    { tag: 'CASE 01 · S SERIES', title: '高速双卡盘切管', mediaSrc: '' },
    { tag: 'CASE 02 · A6P', title: '高反紫铜零毛刺', mediaSrc: '' },
    { tag: 'CASE 03 · L SERIES', title: '超大台面双工位', mediaSrc: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 180,
};

const isVideoPath = (src?: string) => Boolean(src && /\.(mp4|webm|mov)(\?.*)?$/i.test(src));

// Wall geometry (1920x1080 space): 3 cards of 860x580 at left=280/1280/2280 -> centers 710/1710/2710
const WALL_ORIGIN_X = 1700;
const WALL_ANGLE_RAD = (12 * Math.PI) / 180;
const CARD_LEFTS = [280, 1280, 2280];
const CARD_CENTERS = [710, 1710, 2710];
const wallX = (cx: number) => WALL_ORIGIN_X + (cx - WALL_ORIGIN_X) * Math.cos(WALL_ANGLE_RAD);

function WallArtwork({ idx, skin }: { idx: number; skin: ThemeSkin }) {
  const grads = [
    ['#213047', '#0C121D'],
    ['#362116', '#130C08'],
    ['#152D2B', '#091413'],
  ];
  const [a, b] = grads[idx % 3];
  return (
    <div style={{ width: '100%', height: '100%', background: `radial-gradient(circle at 36% 32%, ${a}, ${b} 80%)` }}>
      <svg viewBox="0 0 860 580" style={{ width: '100%', height: '100%' }}>
        <line x1="0" y1="430" x2="860" y2="430" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
        <rect x="110" y="160" width="640" height="270" rx="18" fill="rgba(15,23,42,0.62)" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
        <circle cx={290 + idx * 140} cy="295" r="88" fill="none" stroke={skin.accentBright} strokeWidth="5" opacity="0.88" />
        <circle cx={290 + idx * 140} cy="295" r="24" fill={skin.accent} />
        <line x1="150" y1="295" x2="710" y2="295" stroke={skin.accentBright} strokeWidth="3" strokeDasharray="14 10" opacity="0.55" />
      </svg>
    </div>
  );
}

function solveCamera(frame: number): { z: number; px: number; py: number; activeIdx: number } {
  const wide = { z: 0.56, px: 1850, py: 540 };
  const s0 = { z: 1.15, px: wallX(CARD_CENTERS[0]), py: 540 };
  const s1 = { z: 1.15, px: wallX(CARD_CENTERS[1]), py: 540 };
  const s2 = { z: 1.15, px: wallX(CARD_CENTERS[2]), py: 540 };

  const lerpCam = (a: typeof wide, b: typeof wide, f0: number, f1: number) => {
    const u = interpolate(frame, [f0, f1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
    return {
      z: a.z + (b.z - a.z) * u,
      px: a.px + (b.px - a.px) * u,
      py: a.py + (b.py - a.py) * u,
    };
  };

  if (frame < 20) return { ...wide, activeIdx: -1 };
  if (frame < 44) return { ...lerpCam(wide, s0, 20, 44), activeIdx: frame > 32 ? 0 : -1 };
  if (frame < 66) return { ...s0, activeIdx: 0 };
  if (frame < 90) return { ...lerpCam(s0, s1, 66, 90), activeIdx: frame > 78 ? 1 : 0 };
  if (frame < 112) return { ...s1, activeIdx: 1 };
  if (frame < 134) return { ...lerpCam(s1, s2, 112, 134), activeIdx: frame > 123 ? 2 : 1 };
  if (frame < 152) return { ...s2, activeIdx: 2 };
  return { ...lerpCam(s2, wide, 152, 180), activeIdx: frame > 164 ? -1 : 2 };
}

export default function GalleryWallDolly({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const skin = getSkin(skinId);
  const { z, px, py, activeIdx } = solveCamera(frame);

  // Camera transform with transform-origin: 0 0 -> zooms strictly around (px, py)
  const camTx = 960 - z * px;
  const camTy = 540 - z * py;

  // Per-card subtle internal push during its stop window
  const stopRanges: [number, number][] = [
    [36, 66],
    [82, 112],
    [126, 152],
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse at 50% 40%, #1F2430 0%, #0B0E14 78%)',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Top minimal eyebrow */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 64,
          zIndex: 30,
          fontFamily: skin.fontMono,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: '0.14em',
          color: skin.accentBright,
        }}
      >
        {config.eyebrow}
      </div>

      {/* 3D World Container */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: 2400,
          perspectiveOrigin: '50% 50%',
        }}
      >
        {/* Single Camera Layer (origin 0 0) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: '0 0',
            transform: `translate(${camTx.toFixed(1)}px, ${camTy.toFixed(1)}px) scale(${z.toFixed(4)})`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* -12deg Angled Gallery Wall */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 3400,
              height: 1080,
              transformOrigin: `${WALL_ORIGIN_X}px 540px`,
              transform: 'rotateY(-12deg)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Subtle Floor Reflection Band */}
            <div
              style={{
                position: 'absolute',
                left: 120,
                top: 865,
                width: 3160,
                height: 220,
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.06) 0%, transparent 90%)',
                transform: 'rotateX(76deg)',
                transformOrigin: 'top center',
                borderTop: '1px solid rgba(255,255,255,0.09)',
              }}
            />

            {/* 3 Framed Gallery Displays */}
            {config.items.map((item, i) => {
              const [sStart, sEnd] = stopRanges[i];
              const innerCreep = interpolate(frame, [sStart, sEnd], [1, 1.036], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const isFocus = activeIdx === i;
              const isDimmed = activeIdx !== -1 && !isFocus;

              return (
                <div
                  key={item.tag}
                  style={{
                    position: 'absolute',
                    left: CARD_LEFTS[i],
                    top: 250,
                    width: 860,
                    height: 580,
                    padding: 16,
                    borderRadius: 22,
                    backgroundColor: '#161B26',
                    border: `2px solid ${isFocus ? skin.accentBright : 'rgba(255,255,255,0.16)'}`,
                    boxShadow: isFocus
                      ? `0 28px 86px rgba(0,0,0,0.58), 0 0 36px ${skin.accentGlow}`
                      : '0 22px 64px rgba(0,0,0,0.44)',
                    filter: isDimmed ? 'brightness(0.48) blur(3px)' : 'none',
                  }}
                >
                  <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 14, overflow: 'hidden' }}>
                    <div style={{ width: '100%', height: '100%', transform: `scale(${innerCreep.toFixed(4)})` }}>
                      {item.mediaSrc ? (
                        isVideoPath(item.mediaSrc) ? (
                          <OffthreadVideo src={item.mediaSrc} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <Img src={item.mediaSrc} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        )
                      ) : (
                        <WallArtwork idx={i} skin={skin} />
                      )}
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        padding: '38px 28px 24px',
                        background: 'linear-gradient(to top, rgba(8,11,18,0.92) 0%, transparent 100%)',
                      }}
                    >
                      <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 800, color: skin.accentBright, letterSpacing: '0.12em', marginBottom: 6 }}>
                        {item.tag}
                      </div>
                      <div style={{ fontSize: 38, fontWeight: 900, color: '#F8FAFC' }}>{item.title}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
