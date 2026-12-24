import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame } from 'remotion';
import { getSkin, SkinId, ThemeSkin } from '../skins';

export interface ShowcaseProduct {
  badge: string;
  name: string;
  spec: string;
  price: string;
  imageSrc?: string;
}

export const CONFIG: {
  eyebrow: string;
  headline: string;
  items: ShowcaseProduct[];
} = {
  eyebrow: 'FLAGSHIP LINEUP · 3D SHOWCASE',
  headline: '新一代全场景消费硬件矩阵',
  items: [
    { badge: 'AUDIO', name: 'Studio Air Pro', spec: '空间音频 · 42h 续航', price: '$349', imageSrc: '' },
    { badge: 'WEARABLE', name: 'Chrono Watch X', spec: '蓝宝石镜面 · 双频定位', price: '$499', imageSrc: '' },
    { badge: 'CAMERA', name: 'Optic Compact M1', spec: '全画幅传感器 · 4K120', price: '$1,899', imageSrc: '' },
    { badge: 'COMPUTE', name: 'Feather Book 14', spec: 'CNC 阳极铝 · 1.18 kg', price: '$1,299', imageSrc: '' },
    { badge: 'MOBILE', name: 'Horizon Fold', spec: '超薄铰链 · 6.9 英寸屏', price: '$1,099', imageSrc: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 156,
};

function ProductIllustration({ idx, skin }: { idx: number; skin: ThemeSkin }) {
  const studioBgs = [
    ['#1F2430', '#11141C'],
    ['#231F2D', '#12101A'],
    ['#1B272B', '#0D1418'],
    ['#29231E', '#14110E'],
    ['#1E2634', '#0F131C'],
  ];
  const [g1, g2] = studioBgs[idx % studioBgs.length];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: `radial-gradient(circle at 50% 34%, ${g1} 0%, ${g2} 80%)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      {/* Soft top studio softbox highlight */}
      <div
        style={{
          position: 'absolute',
          top: -30,
          left: '20%',
          right: '20%',
          height: 90,
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.16), transparent 72%)',
        }}
      />
      <svg viewBox="0 0 280 220" style={{ width: '74%', height: '74%' }}>
        {idx === 0 && (
          <>
            {/* Studio Headphones */}
            <path d="M 66 132 A 74 74 0 0 1 214 132" fill="none" stroke="#E2E8F0" strokeWidth="14" strokeLinecap="round" />
            <rect x="46" y="116" width="38" height="72" rx="18" fill="#1E293B" stroke={skin.accentBright} strokeWidth="3" />
            <rect x="196" y="116" width="38" height="72" rx="18" fill="#1E293B" stroke={skin.accentBright} strokeWidth="3" />
          </>
        )}
        {idx === 1 && (
          <>
            {/* Smartwatch */}
            <rect x="112" y="14" width="56" height="192" rx="14" fill="#334155" />
            <rect x="86" y="54" width="108" height="112" rx="28" fill="#0F172A" stroke="#E2E8F0" strokeWidth="4" />
            <circle cx="140" cy="110" r="34" fill="none" stroke={skin.accentBright} strokeWidth="5" strokeDasharray="165 55" />
            <line x1="140" y1="110" x2="140" y2="86" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
            <line x1="140" y1="110" x2="160" y2="118" stroke={skin.accent} strokeWidth="3.5" strokeLinecap="round" />
          </>
        )}
        {idx === 2 && (
          <>
            {/* Compact Rangefinder Camera */}
            <rect x="44" y="62" width="192" height="114" rx="18" fill="#1E293B" stroke="#CBD5E1" strokeWidth="3" />
            <rect x="66" y="46" width="44" height="18" rx="5" fill="#94A3B8" />
            <circle cx="146" cy="119" r="44" fill="#0B0F19" stroke="#E2E8F0" strokeWidth="4" />
            <circle cx="146" cy="119" r="26" fill="none" stroke={skin.accentBright} strokeWidth="3.5" />
            <circle cx="136" cy="109" r="6" fill="rgba(255,255,255,0.5)" />
            <circle cx="208" cy="86" r="6" fill={skin.accent} />
          </>
        )}
        {idx === 3 && (
          <>
            {/* Ultrabook */}
            <rect x="50" y="42" width="180" height="116" rx="12" fill="#0F172A" stroke="#CBD5E1" strokeWidth="3.5" />
            <rect x="64" y="56" width="152" height="88" rx="6" fill={skin.accentSoft} />
            <path d="M 28 164 L 252 164 L 238 178 L 42 178 Z" fill="#CBD5E1" />
          </>
        )}
        {idx === 4 && (
          <>
            {/* Foldable Phone */}
            <rect x="66" y="34" width="72" height="152" rx="14" fill="#1E293B" stroke="#E2E8F0" strokeWidth="3" />
            <rect x="142" y="34" width="72" height="152" rx="14" fill="#0F172A" stroke={skin.accentBright} strokeWidth="3" />
            <line x1="140" y1="42" x2="140" y2="178" stroke="#94A3B8" strokeWidth="2" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function Carousel3DShowcase({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const skin = getSkin(skinId);
  const items = config.items.slice(0, 5);

  // Smooth stepped active index: 0 (f0..33) -> 1 (f57..87) -> 2 (f113..156)
  const step1 = interpolate(frame, [33, 57], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const step2 = interpolate(frame, [87, 113], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const activeFloat = step1 + step2; // 0 -> 1 -> 2
  const activeRounded = Math.round(activeFloat);
  const activeItem = items[activeRounded] || items[0];

  const radius = 840;
  const angleStep = 34; // degrees between cards

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}`,
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Top Header */}
      <div style={{ position: 'absolute', top: 50, left: 96, right: 96, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', zIndex: 40 }}>
        <div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 17, fontWeight: 800, letterSpacing: '0.14em', color: skin.accentBright, marginBottom: 8 }}>
            {config.eyebrow}
          </div>
          <div style={{ fontSize: 46, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.02em' }}>
            {config.headline}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {items.slice(0, 3).map((it, idx) => (
            <span
              key={it.name}
              style={{
                width: idx === activeRounded ? 36 : 10,
                height: 10,
                borderRadius: 99,
                backgroundColor: idx === activeRounded ? skin.accent : skin.border,
              }}
            />
          ))}
        </div>
      </div>

      {/* Studio Pedestal Floor Glow */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 130,
          width: 1120,
          height: 160,
          transform: 'translateX(-50%)',
          borderRadius: '50%',
          background: `radial-gradient(ellipse at center, ${skin.accentSoft} 0%, transparent 72%)`,
          pointerEvents: 'none',
        }}
      />

      {/* 3D Cylindrical Arc Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: 1600,
          perspectiveOrigin: '50% 50%',
        }}
      >
        {items.map((item, idx) => {
          // Circular relative offset from activeFloat so cards wrap gracefully
          let rel = idx - activeFloat;
          if (rel > 2.5) rel -= items.length;
          if (rel < -2.5) rel += items.length;

          const deg = rel * angleStep;
          const rad = (deg * Math.PI) / 180;
          const x = Math.sin(rad) * radius;
          const z = (Math.cos(rad) - 1) * radius; // 0 at center, negative behind
          const dist = Math.abs(rel);
          const scale = interpolate(dist, [0, 1.5], [1.06, 0.82], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const brightness = interpolate(dist, [0, 1.4], [1.02, 0.52], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const blurPx = interpolate(dist, [0.25, 1.6], [0, 3.2], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const opacity = interpolate(dist, [1.5, 2.4], [1, 0.2], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const isCenter = dist < 0.35;

          return (
            <div
              key={item.name}
              style={{
                position: 'absolute',
                left: '50%',
                top: '51%',
                width: 480,
                height: 540,
                marginLeft: -240,
                marginTop: -270,
                zIndex: Math.round(100 - dist * 30),
                transform: `translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${(-deg * 0.72).toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                opacity,
                filter: `brightness(${brightness.toFixed(2)})${blurPx > 0.15 ? ` blur(${blurPx.toFixed(1)}px)` : ''}`,
                borderRadius: 28,
                overflow: 'hidden',
                backgroundColor: skin.surface,
                border: `2px solid ${isCenter ? skin.accentBright : skin.border}`,
                boxShadow: isCenter
                  ? `0 34px 90px rgba(0,0,0,0.48), 0 0 38px ${skin.accentGlow}`
                  : '0 22px 54px rgba(0,0,0,0.34)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Product Hero Media Area */}
              <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                {item.imageSrc ? (
                  <Img src={item.imageSrc} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <ProductIllustration idx={idx} skin={skin} />
                )}
                <div
                  style={{
                    position: 'absolute',
                    top: 22,
                    left: 24,
                    padding: '6px 14px',
                    borderRadius: 999,
                    backgroundColor: 'rgba(11,14,20,0.72)',
                    border: `1px solid ${isCenter ? skin.borderStrong : 'rgba(255,255,255,0.16)'}`,
                    fontFamily: skin.fontMono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    color: skin.accentBright,
                  }}
                >
                  {item.badge}
                </div>
              </div>

              {/* Clean Studio Label Footer */}
              <div
                style={{
                  padding: '26px 30px 28px',
                  backgroundColor: skin.surface,
                  borderTop: `1px solid ${skin.border}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                }}
              >
                <div>
                  <div style={{ fontSize: 30, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.02em' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: 17, color: skin.textSecondary, marginTop: 6, fontWeight: 600 }}>
                    {item.spec}
                  </div>
                </div>
                <div style={{ fontFamily: skin.fontMono, fontSize: 26, fontWeight: 900, color: skin.accentBright }}>
                  {item.price}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Synchronized Bottom Spec Pill */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 46,
          transform: 'translateX(-50%)',
          padding: '14px 32px',
          borderRadius: 999,
          backgroundColor: skin.surface,
          border: `1.5px solid ${skin.borderStrong}`,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          zIndex: 50,
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 800, color: skin.accentBright }}>
          0{activeRounded + 1} · {activeItem.badge}
        </span>
        <span style={{ fontSize: 21, fontWeight: 800, color: skin.textPrimary }}>{activeItem.name}</span>
        <span style={{ fontSize: 18, color: skin.textSecondary }}>{activeItem.spec}</span>
      </div>
    </AbsoluteFill>
  );
}
