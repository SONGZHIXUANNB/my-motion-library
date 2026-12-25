import React from 'react';
import {
  AbsoluteFill,
  Easing,
  OffthreadVideo,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  hostName: 'KEYNOTE HOST · LIVE',
  panelEyebrow: 'SYSTEM TELEMETRY · REAL-TIME OUTPUT',
  panelTitle: '全流程产能与精度实测',
  panelSubtitle: '人物停泊角落继续讲解，核心数据与产品视图占据 72% 主视觉舞台',
  metrics: [
    { label: '整机加速响应', value: '+165%', pct: 92 },
    { label: '全链路交付良率', value: '99.8%', pct: 98 },
    { label: '单班综合效率', value: '2.4×', pct: 84 },
  ],
  chipSide: 'left' as 'left' | 'right',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 126,
};

export default function HostShrinkPip({
  config = CONFIG,
  skin: skinId = 'deep-orange',
  hostSrc,
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
  hostSrc?: string;
}) {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const skin = getSkin(skinId);

  // Unified shrink progress t: 0 = full-screen host, 1 = locked bottom corner chip (0.75s -> 1.17s)
  const shrinkT = interpolate(frame, [22, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  // Opposite-side showcase panel starts +0.15s (5f) after shrink begins -> f27..f41
  const panelIn = interpolate(frame, [27, 41], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Chip geometry strictly proportional to canvas (diameter = 18% width, bottom safe margin 8.9% height)
  const chipDia = width * 0.18; // 345.6px
  const chipR = chipDia / 2;
  const insetX = width * 0.042; // 80.6px
  const insetBottom = height * 0.089; // 96.1px

  const isLeft = config.chipSide !== 'right';
  const chipLeft = isLeft ? insetX : width - insetX - chipDia;
  const chipRight = width - (chipLeft + chipDia);
  const chipTop = height - insetBottom - chipDia;
  const chipCx = chipLeft + chipR;
  const chipCy = chipTop + chipR;

  // Clip-path inset interpolates smoothly from full frame (0,0,0,0 round 0) to exact circle
  const cTop = interpolate(shrinkT, [0, 1], [0, chipTop]);
  const cRight = interpolate(shrinkT, [0, 1], [0, chipRight]);
  const cBottom = interpolate(shrinkT, [0, 1], [0, insetBottom]);
  const cLeft = interpolate(shrinkT, [0, 1], [0, chipLeft]);
  const cRound = interpolate(shrinkT, [0, 1], [0, chipR]);

  // Framing anchor on presenter head & shoulders (50% W, 34% H)
  const anchorX = width * 0.5;
  const anchorY = height * 0.34;
  const hostScale = interpolate(shrinkT, [0, 1], [1, 0.7]);
  const hostTx = interpolate(shrinkT, [0, 1], [0, chipCx - anchorX]);
  const hostTy = interpolate(shrinkT, [0, 1], [0, chipCy - anchorY]);

  // Chip border fades in cleanly past 55% shrink
  const ringOp = interpolate(shrinkT, [0.55, 0.95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Lively speaking pulse so demo visibly proves presenter stays alive inside chip
  const speakWave = (idx: number) =>
    0.35 + 0.65 * Math.abs(Math.sin(frame * 0.28 + idx * 1.15));

  const panelSlide = (isLeft ? 1 : -1) * interpolate(panelIn, [0, 1], [96, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Layer z2: Opposite-side Main Data / Product Showcase Panel */}
      <div
        style={{
          position: 'absolute',
          top: 76,
          bottom: 84,
          left: isLeft ? 484 : 84,
          right: isLeft ? 84 : 484,
          borderRadius: 28,
          backgroundColor: skin.surface,
          border: `1.5px solid ${skin.borderStrong}`,
          boxShadow: '0 28px 72px rgba(0,0,0,0.34)',
          padding: '54px 60px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: panelIn,
          transform: `translateX(${panelSlide.toFixed(1)}px)`,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: skin.fontMono,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: '0.14em',
              color: skin.accentBright,
              marginBottom: 12,
            }}
          >
            {config.panelEyebrow}
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.02em' }}>
            {config.panelTitle}
          </div>
          <div style={{ fontSize: 22, color: skin.textSecondary, marginTop: 14, lineHeight: 1.5 }}>
            {config.panelSubtitle}
          </div>
        </div>

        {/* Staggered live metric bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {config.metrics.map((m, i) => {
            const barP = interpolate(frame, [34 + i * 6, 54 + i * 6], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            return (
              <div
                key={m.label}
                style={{
                  padding: '22px 28px',
                  borderRadius: 18,
                  backgroundColor: skin.surfaceElevated,
                  border: `1px solid ${skin.border}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
                  <span style={{ fontSize: 24, fontWeight: 700, color: skin.textPrimary }}>{m.label}</span>
                  <span
                    style={{
                      fontFamily: skin.fontMono,
                      fontSize: 38,
                      fontWeight: 900,
                      color: skin.accentBright,
                    }}
                  >
                    {m.value}
                  </span>
                </div>
                <div
                  style={{
                    height: 12,
                    borderRadius: 999,
                    backgroundColor: 'rgba(148,163,184,0.16)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${(m.pct * barP).toFixed(1)}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${skin.accent}, ${skin.accentBright})`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Layer z3: Unified Host Clip-Path Container (full-screen -> locked corner circular chip) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: `inset(${cTop.toFixed(1)}px ${cRight.toFixed(1)}px ${cBottom.toFixed(1)}px ${cLeft.toFixed(1)}px round ${cRound.toFixed(1)}px)`,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: `${anchorX}px ${anchorY}px`,
            transform: `translate(${hostTx.toFixed(1)}px, ${hostTy.toFixed(1)}px) scale(${hostScale.toFixed(4)})`,
          }}
        >
          {hostSrc ? (
            <OffthreadVideo
              src={hostSrc}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                background: skin.isLight
                  ? 'radial-gradient(circle at 50% 28%, #E2E8F0 0%, #CBD5E1 68%, #94A3B8 100%)'
                  : 'radial-gradient(circle at 50% 28%, #243047 0%, #121826 62%, #080B12 100%)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Subtle studio rim light behind presenter */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '34%',
                  width: 560,
                  height: 560,
                  transform: 'translate(-50%, -50%)',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${skin.accentSoft} 0%, transparent 70%)`,
                }}
              />
              {/* Studio Presenter Silhouette + Lively Speaking Gesture */}
              <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
                {/* Shoulders / Suit */}
                <path
                  d="M 650 1080 C 675 730 780 615 960 615 C 1140 615 1245 730 1270 1080 Z"
                  fill={skin.isLight ? '#1E293B' : '#1E293B'}
                />
                {/* Shirt collar */}
                <polygon points="900,625 960,745 1020,625" fill="#F8FAFC" opacity="0.92" />
                {/* Neck */}
                <rect x="915" y="510" width="90" height="125" rx="34" fill="#D9B496" />
                {/* Head */}
                <ellipse
                  cx="960"
                  cy="380"
                  rx="116"
                  ry="142"
                  fill="#E4C1A3"
                  transform={`rotate(${(Math.sin(frame * 0.14) * 2.2).toFixed(2)} 960 440)`}
                />
                {/* Hair */}
                <path
                  d="M 844 358 C 844 252 908 220 966 222 C 1036 224 1076 266 1076 356 C 1044 300 906 296 844 358 Z"
                  fill="#18202C"
                />
                {/* Live speaking mouth pulse */}
                <ellipse
                  cx="960"
                  cy="444"
                  rx="22"
                  ry={(6 + speakWave(0) * 10).toFixed(1)}
                  fill="#8A4A3E"
                />
              </svg>
              {/* Live voice badge anchored at presenter chest */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '56%',
                  transform: 'translateX(-50%)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 18px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(11,14,20,0.72)',
                  border: `1px solid ${skin.borderStrong}`,
                }}
              >
                {[0, 1, 2, 3, 4].map((b) => (
                  <span
                    key={b}
                    style={{
                      width: 5,
                      height: Math.round(10 + speakWave(b) * 20),
                      borderRadius: 99,
                      backgroundColor: skin.accentBright,
                    }}
                  />
                ))}
                <span
                  style={{
                    marginLeft: 8,
                    fontFamily: skin.fontMono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: '#F8FAFC',
                    letterSpacing: '0.08em',
                  }}
                >
                  {config.hostName}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Layer z4: Crisp Locked Chip Rim Ring (fades in once chip takes shape) */}
      <div
        style={{
          position: 'absolute',
          left: chipLeft,
          top: chipTop,
          width: chipDia,
          height: chipDia,
          borderRadius: '50%',
          border: `3px solid ${skin.accentBright}`,
          boxShadow: `0 18px 46px rgba(0,0,0,0.42), 0 0 0 6px ${skin.accentSoft}`,
          opacity: ringOp,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: -14,
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '5px 14px',
            borderRadius: 999,
            backgroundColor: skin.surface,
            border: `1.5px solid ${skin.borderStrong}`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: skin.success }} />
          <span style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 800, color: skin.textPrimary }}>
            LIVE SPEAKER
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
}
