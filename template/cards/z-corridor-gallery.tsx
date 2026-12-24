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

export interface CorridorMediaItem {
  code: string;
  title: string;
  tag: string;
  mediaSrc?: string;
}

export const CONFIG: { eyebrow: string; items: CorridorMediaItem[] } = {
  eyebrow: '3D CORRIDOR · MULTI-SHOT FLYTHROUGH',
  items: [
    { code: '01', title: '双卡盘高速进给', tag: 'WORKSHOP · 01', mediaSrc: '' },
    { code: '02', title: '零毛刺镜面断面', tag: 'MACRO · 02', mediaSrc: '' },
    { code: '03', title: '重载管材自动夹持', tag: 'TUBE · 03', mediaSrc: '' },
    { code: '04', title: '高反材料稳定加工', tag: 'COPPER · 04', mediaSrc: '' },
    { code: '05', title: '双工位同步流水线', tag: 'FACTORY · 05', mediaSrc: '' },
    { code: '06', title: '旗舰一体化整机', tag: 'FLAGSHIP · HERO', mediaSrc: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 150,
};

const isVideoPath = (src?: string) => Boolean(src && /\.(mp4|webm|mov)(\?.*)?$/i.test(src));

function StudioPlaceholderScene({
  index,
  skin,
  frame,
}: {
  index: number;
  skin: ThemeSkin;
  frame: number;
}) {
  const palettes = [
    ['#1C2538', '#0D121D', skin.accent],
    ['#2A1E17', '#110D0A', skin.accentBright],
    ['#15252C', '#0A1216', skin.secondary],
    ['#291B26', '#100B12', skin.accent],
    ['#182722', '#0B1310', skin.success],
    ['#1F2433', '#0B0E16', skin.accentBright],
  ];
  const [c1, c2, glow] = palettes[index % palettes.length];
  const sweep = (frame * 3.2 + index * 48) % 360;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: `radial-gradient(circle at ${32 + (index % 3) * 18}% 32%, ${c1} 0%, ${c2} 78%)`,
        overflow: 'hidden',
      }}
    >
      {/* Volumetric studio beam */}
      <div
        style={{
          position: 'absolute',
          inset: '-30%',
          background: `conic-gradient(from ${sweep}deg at 52% 46%, transparent 0deg, ${glow}26 38deg, transparent 84deg)`,
        }}
      />
      {/* Stylized industrial photography silhouettes */}
      <svg viewBox="0 0 640 360" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <line x1="0" y1="278" x2="640" y2="278" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
        <rect x="74" y="132" width="492" height="146" rx="14" fill="rgba(15,23,42,0.72)" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
        <rect x="108" y="160" width="260" height="84" rx="8" fill="rgba(255,255,255,0.06)" />
        <circle cx={460 + Math.sin(frame * 0.08 + index) * 18} cy="202" r="46" fill="none" stroke={glow} strokeWidth="4" opacity="0.88" />
        <circle cx={460 + Math.sin(frame * 0.08 + index) * 18} cy="202" r="14" fill={glow} />
        <line x1="128" y1="202" x2="348" y2="202" stroke={glow} strokeWidth="3" strokeDasharray="10 8" opacity="0.7" />
        {/* Camera viewfinder framing corners */}
        <path d="M 28 52 L 28 28 L 52 28 M 588 28 L 612 28 L 612 52 M 28 308 L 28 332 L 52 332 M 588 332 L 612 332 L 612 308" fill="none" stroke="rgba(255,255,255,0.34)" strokeWidth="2" />
      </svg>
    </div>
  );
}

export default function ZCorridorGallery({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const skin = getSkin(skinId);

  // Smooth camera Z journey from z=320 through 5 alternating cards to Hero #6 at z=-2600
  const travel = interpolate(frame, [0, 122], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.32, 0.04, 0.22, 1),
  });
  const endCreep = interpolate(frame, [122, 150], [0, 48], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camZ = interpolate(travel, [0, 1], [340, -2520]) - endCreep;

  const spacing = 520;
  const slots = config.items.slice(0, 6).map((item, i) => {
    const isHero = i === config.items.slice(0, 6).length - 1;
    return {
      item,
      i,
      isHero,
      x: isHero ? 0 : i % 2 === 0 ? -390 : 390,
      y: isHero ? -10 : i % 2 === 0 ? -24 : 26,
      z: -i * spacing,
      rotY: isHero ? 0 : i % 2 === 0 ? 15 : -15,
    };
  });

  // Gentle camera horizontal sway tracking alternating left/right cards, centering smoothly on Hero
  const swayAmp = interpolate(travel, [0.78, 1], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camX = Math.sin(travel * Math.PI * 3.2) * 110 * swayAmp;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}`,
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Subtle 3D perspective floor grid */}
      <div
        style={{
          position: 'absolute',
          left: '-30%',
          right: '-30%',
          bottom: -140,
          height: 520,
          transform: 'perspective(900px) rotateX(74deg)',
          backgroundImage: `linear-gradient(to right, ${skin.gridLine} 1.5px, transparent 1.5px), linear-gradient(to bottom, ${skin.gridLine} 1.5px, transparent 1.5px)`,
          backgroundSize: '88px 88px',
          backgroundPosition: `${(-camX * 0.4).toFixed(1)}px ${((-camZ) * 0.5).toFixed(1)}px`,
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 92%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 92%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top HUD eyebrow */}
      <div
        style={{
          position: 'absolute',
          top: 46,
          left: 72,
          right: 72,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 40,
        }}
      >
        <span
          style={{
            fontFamily: skin.fontMono,
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: '0.14em',
            color: skin.accentBright,
          }}
        >
          {config.eyebrow}
        </span>
        <span
          style={{
            fontFamily: skin.fontMono,
            fontSize: 16,
            fontWeight: 700,
            color: skin.textMuted,
          }}
        >
          CAM Z {Math.round(camZ)} · 6 SHOTS
        </span>
      </div>

      {/* 3D Perspective Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: 1150,
          perspectiveOrigin: '50% 48%',
          transformStyle: 'preserve-3d',
        }}
      >
        {slots
          .slice()
          .sort((a, b) => a.z - b.z)
          .map(({ item, i, isHero, x, y, z, rotY }) => {
            const relZ = z - camZ; // negative = in front of camera; near -480..-120 is sweet spot
            // Frustum cull behind camera or too far
            if (relZ > 220 || relZ < -2900) return null;

            const idealZ = isHero ? -240 : -360;
            const distFromFocus = Math.abs(relZ - idealZ);
            const blurPx = interpolate(distFromFocus, [110, 950], [0, 7.5], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const passFade = interpolate(relZ, [-40, 170], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const farFade = interpolate(relZ, [-2800, -1800], [0.15, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const opacity = passFade * farFade;
            const isSharp = distFromFocus < 240;

            const cardW = isHero ? 1040 : 820;
            const cardH = isHero ? 585 : 462;

            return (
              <div
                key={item.code}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: cardW,
                  height: cardH,
                  marginLeft: -cardW / 2,
                  marginTop: -cardH / 2,
                  transform: `translate3d(${(x - camX).toFixed(1)}px, ${y}px, ${relZ.toFixed(1)}px) rotateY(${rotY}deg)`,
                  opacity,
                  filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
                  borderRadius: 22,
                  overflow: 'hidden',
                  border: `2px solid ${isSharp ? skin.accentBright : skin.border}`,
                  backgroundColor: skin.surface,
                  boxShadow: isSharp
                    ? `0 28px 80px rgba(0,0,0,0.55), 0 0 36px ${skin.accentGlow}`
                    : '0 22px 54px rgba(0,0,0,0.42)',
                }}
              >
                {item.mediaSrc ? (
                  isVideoPath(item.mediaSrc) ? (
                    <OffthreadVideo
                      src={item.mediaSrc}
                      muted
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <Img
                      src={item.mediaSrc}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  )
                ) : (
                  <StudioPlaceholderScene index={i} skin={skin} frame={frame} />
                )}

                {/* Bottom cinematic caption scrim */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    padding: '34px 30px 24px',
                    background: 'linear-gradient(to top, rgba(7,10,16,0.92) 0%, rgba(7,10,16,0.45) 60%, transparent 100%)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: skin.fontMono,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: '0.12em',
                        color: skin.accentBright,
                        marginBottom: 6,
                      }}
                    >
                      {item.tag}
                    </div>
                    <div style={{ fontSize: isHero ? 38 : 30, fontWeight: 900, color: '#F8FAFC' }}>
                      {item.title}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: skin.fontMono,
                      fontSize: 22,
                      fontWeight: 900,
                      color: 'rgba(248,250,252,0.45)',
                    }}
                  >
                    {item.code}
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </AbsoluteFill>
  );
}
