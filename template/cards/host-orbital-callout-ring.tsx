import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'SPATIAL KEYNOTE · 3D ORBITAL CALLOUT',
  speakerName: '主讲人 · 旗舰视角',
  hostCutoutImage: '',
  cards: [
    { index: '01', tag: 'ARCHITECTURE', title: '空间级视效架构', metric: '4K 60fps', detail: '纯 GPU 合成管线 · 丝滑零顿挫' },
    { index: '02', tag: 'INTELLIGENCE', title: '全链路语义驱动', metric: '10× 提效', detail: '字级时间戳精准踩拍 · 零返工' },
    { index: '03', tag: 'ACOUSTICS', title: '影院级声场母带', metric: '-15.4 LUFS', detail: '人声智能闪避 · 立体声像联动' },
    { index: '04', tag: 'DELIVERY', title: '全平台一键直出', metric: '16:9 / 9:16', detail: '横竖屏安全区校准 · 商业即发' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 216,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function HostOrbitalCalloutRing({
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
  const enterP = easeOutCubic(u / 0.14);

  // Smooth stepped 90° orbital turns + continuous slow drift (never stops dead)
  const step1 = easeInOutQuart((u - 0.18) / 0.18);
  const step2 = easeInOutQuart((u - 0.42) / 0.18);
  const step3 = easeInOutQuart((u - 0.66) / 0.18);
  const orbitDeg = -(step1 + step2 + step3) * 90 - u * 18;
  // Base spotlight angle places active card cleanly beside presenter's right shoulder (never covers face)
  const baseSpotlightRad = 0.82; // ~47° front-right clear of face & shoulder

  const hostScale = 1.0 + u * 0.045;
  const hostFloatY = Math.sin(t * 1.2) * 5;
  const count = Math.max(1, config.cards.length);

  // Compute front-most card for live anchor beam
  let bestFocus = 0;
  let bestX = 520;
  let bestY = 60;
  const cardStates = config.cards.map((card, i) => {
    const theta = baseSpotlightRad + (i * Math.PI * 2) / count + (orbitDeg * Math.PI) / 180;
    const x = Math.sin(theta) * 700;
    const z = Math.cos(theta) * 420; // +420 in front of host, -420 behind host
    // Keep front-passing cards at lower-chest level so presenter's face stays 100% unobstructed
    const y = Math.cos(theta) * 78 + 38 + Math.sin(t * 1.6 + i * 1.4) * 9;
    const depthNorm = (z + 420) / 840; // 0 (far back) -> 1 (front foreground)
    const focusW = Math.pow(clamp01(depthNorm), 2.4);
    if (focusW > bestFocus) {
      bestFocus = focusW;
      bestX = x;
      bestY = y;
    }
    return { card, i, x, y, z, depthNorm, focusW, theta };
  });

  // Anchor line connects presenter shoulder (center) to front-most card inner edge
  const anchorStartX = 960 + (bestX >= 0 ? 110 : -110);
  const anchorStartY = 530;
  const anchorEndX = 960 + bestX + (bestX >= 0 ? -210 : 210);
  const anchorEndY = 540 + bestY;
  const ctrlX = (anchorStartX + anchorEndX) * 0.5;
  const ctrlY = Math.min(anchorStartY, anchorEndY) - 65;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Back Halo Glow Behind Presenter */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '54%',
          width: 760,
          height: 760,
          marginLeft: -380,
          marginTop: -380,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.accentGlow} 0%, transparent 66%)`,
          opacity: skin.isLight ? 0.22 : 0.34,
          transform: `scale(${(0.95 + Math.sin(t * 1.4) * 0.05).toFixed(3)})`,
          pointerEvents: 'none',
        }}
      />

      {/* 3D Orbital Track Rings (Behind Presenter Plane) */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none', opacity: enterP * 0.72 }}
      >
        <ellipse cx="960" cy="540" rx="690" ry="165" fill="none" stroke={skin.borderStrong} strokeWidth="2" strokeDasharray="8 10" />
        <ellipse cx="960" cy="540" rx="510" ry="118" fill="none" stroke={skin.border} strokeWidth="1.5" />
      </svg>

      {/* Top Left Eyebrow */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 72,
          right: 72,
          zIndex: 35,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterP,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1px solid ${skin.borderStrong}`,
            fontFamily: skin.fontMono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '0.16em',
            color: skin.accentBright,
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: skin.accent }} />
          {config.eyebrow}
        </div>
        <div
          style={{
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1px solid ${skin.border}`,
            fontSize: 15,
            fontWeight: 800,
            color: skin.textSecondary,
          }}
        >
          {config.speakerName}
        </div>
      </div>

      {/* FOREGROUND PRESENTER LAYER (zIndex 15 — Cards Orbit Behind z=5 & In Front z=25!) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -16,
          width: 700,
          height: 920,
          marginLeft: -350,
          zIndex: 15,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: enterP,
          transform: `translate3d(0, ${hostFloatY.toFixed(1)}px, 0) scale(${hostScale.toFixed(4)})`,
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
              filter: `drop-shadow(0 20px 44px rgba(0,0,0,0.62)) drop-shadow(0 0 28px ${skin.accentSoft})`,
            }}
          />
        ) : (
          <svg viewBox="0 0 420 560" style={{ height: '94%', width: 'auto', filter: 'drop-shadow(0 18px 38px rgba(0,0,0,0.58))' }}>
            <defs>
              <linearGradient id="hostSil" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
            </defs>
            <ellipse cx="210" cy="148" rx="64" ry="78" fill="url(#hostSil)" stroke={skin.accent} strokeWidth="2.5" strokeOpacity="0.55" />
            <path d="M 54 560 C 60 360, 110 264, 210 264 C 310 264, 360 360, 366 560 Z" fill="url(#hostSil)" stroke={skin.accent} strokeWidth="2.5" strokeOpacity="0.45" />
          </svg>
        )}
      </div>

      {/* Dynamic Luminous Bezier Tether Connecting Presenter to Front-Focused Card */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none', opacity: enterP * bestFocus }}
      >
        <path
          d={`M ${anchorStartX.toFixed(1)} ${anchorStartY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${anchorEndX.toFixed(1)} ${anchorEndY.toFixed(1)}`}
          fill="none"
          stroke={skin.accentBright}
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeOpacity="0.85"
        />
        <circle cx={anchorStartX} cy={anchorStartY} r="7" fill={skin.accentBright} />
        <circle cx={anchorStartX} cy={anchorStartY} r="16" fill="none" stroke={skin.accentGlow} strokeWidth="2" />
        <circle cx={anchorEndX} cy={anchorEndY} r="6" fill="#FFFFFF" />
      </svg>

      {/* 4 ORBITING 3D GLASS CALLOUT CARDS (True Behind/Front Z-Interleaving) */}
      {cardStates.map(({ card, i, x, y, z, depthNorm, focusW }) => {
        const isFront = z >= 0;
        const zIdx = isFront ? 22 + Math.round(focusW * 10) : 4 + Math.round(depthNorm * 8);
        const sc = 0.68 + depthNorm * 0.42;
        const op = enterP * (0.28 + depthNorm * 0.72);
        const rotY = (-x / 680) * 20;

        return (
          <div
            key={card.index}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 420,
              minHeight: 248,
              marginLeft: -210,
              marginTop: -124,
              zIndex: zIdx,
              borderRadius: 22,
              padding: '26px 28px',
              backgroundColor: isFront ? skin.surfaceElevated : skin.surfaceGlass,
              border: `1.5px solid ${focusW > 0.65 ? skin.accent : skin.border}`,
              boxShadow:
                focusW > 0.65
                  ? `0 28px 68px rgba(0,0,0,0.52), 0 0 36px ${skin.accentSoft}`
                  : '0 14px 36px rgba(0,0,0,0.34)',
              opacity: op,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14,
              transform: `perspective(1500px) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${rotY.toFixed(2)}deg) scale(${sc.toFixed(4)})`,
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: skin.fontMono,
                  fontSize: 13,
                  fontWeight: 900,
                  letterSpacing: '0.14em',
                  color: focusW > 0.65 ? skin.accentContrastText : skin.accentBright,
                  backgroundColor: focusW > 0.65 ? skin.accent : skin.accentSoft,
                  padding: '5px 12px',
                  borderRadius: 999,
                }}
              >
                {card.index} · {card.tag}
              </span>
              <span style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 900, color: skin.accentBright }}>
                {card.metric}
              </span>
            </div>

            <div>
              <div style={{ fontSize: 32, fontWeight: 900, color: skin.textPrimary, lineHeight: 1.15 }}>
                {card.title}
              </div>
              <div style={{ fontSize: 17, color: skin.textSecondary, marginTop: 8, lineHeight: 1.45 }}>
                {card.detail}
              </div>
            </div>

            <div
              style={{
                height: 3,
                borderRadius: 2,
                background: `linear-gradient(90deg, ${skin.accent}, transparent)`,
                opacity: 0.35 + focusW * 0.65,
              }}
            />
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
