import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  issueTag: 'FEATURED SPEAKER · 封面人物',
  frameCode: 'VOL. 2026 // 01',
  name: '陈景行',
  roleEn: 'FOUNDER & CHIEF ARCHITECT',
  credentials: ['12 年影视级视效架构', '主导 50+ 旗舰商业发布', 'AI 创作流革新者'],
  quote: '「真正的质感，源于每一帧克制而精准的呼吸感。」',
  hostCutoutImage: '',
  frameBackdropImage: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 168,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function HostPortalFrameStepout({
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
  const enterP = easeOutCubic(u / 0.18);

  // Continuous cinema arc turn + floating breath (never freezes)
  const frameRotY = 12 - u * 15 + Math.sin(t * 0.9) * 1.6;
  const frameFloatY = Math.sin(t * 1.35) * 8;
  const stageScale = 0.99 + u * 0.036;
  const sheenP = clamp01((u - 0.34) / 0.32);
  const sheenX = -140 + easeInOutQuart(sheenP) * 290;

  const titleP = easeOutCubic((u - 0.14) / 0.22);
  const quoteP = easeOutCubic((u - 0.42) / 0.24);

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
      {/* Ambient Accent Halo behind Floating Frame */}
      <div
        style={{
          position: 'absolute',
          left: '28%',
          top: '50%',
          width: 780,
          height: 780,
          marginLeft: -390,
          marginTop: -390,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${skin.accentGlow} 0%, transparent 66%)`,
          opacity: skin.isLight ? 0.18 : 0.30,
          pointerEvents: 'none',
        }}
      />

      {/* Main Split Stage Container */}
      <div
        style={{
          position: 'absolute',
          inset: '86px 104px',
          display: 'grid',
          gridTemplateColumns: '640px 1fr',
          gap: 96,
          alignItems: 'center',
          transform: `scale(${stageScale.toFixed(4)})`,
        }}
      >
        {/* LEFT: 3D NAKED-EYE POP-OUT PORTRAIT FRAME */}
        <div
          style={{
            position: 'relative',
            width: 580,
            height: 760,
            justifySelf: 'center',
            opacity: enterP,
            transform: `perspective(1600px) translate3d(0, ${((1 - enterP) * 44 + frameFloatY).toFixed(1)}px, 0) rotateY(${frameRotY.toFixed(2)}deg)`,
          }}
        >
          {/* Decorative Offset Back Architectural Wireframe */}
          <div
            style={{
              position: 'absolute',
              left: -26,
              top: 112,
              right: 26,
              bottom: -24,
              borderRadius: 28,
              border: `1.5px solid ${skin.borderStrong}`,
              opacity: 0.45,
            }}
          />

          {/* Main Clipped Magazine Frame (Starts 116px down so presenter's head pops OUT above top edge!) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 116,
              bottom: 0,
              borderRadius: 28,
              overflow: 'hidden',
              backgroundColor: skin.surfaceElevated,
              border: `2px solid ${skin.accent}`,
              boxShadow: `0 36px 90px rgba(0,0,0,0.55), 0 0 42px ${skin.accentSoft}`,
              zIndex: 10,
            }}
          >
            {config.frameBackdropImage ? (
              <Img
                src={config.frameBackdropImage}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: skin.isLight ? 'saturate(0.95) brightness(0.92)' : 'saturate(0.85) brightness(0.45) contrast(1.1)',
                  transform: `scale(${(1.06 + u * 0.08).toFixed(4)})`,
                }}
              />
            ) : (
              <div style={{ width: '100%', height: '100%', background: `linear-gradient(150deg, ${skin.surfaceElevated}, ${skin.bg})` }} />
            )}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 50% 28%, ${skin.accentSoft} 0%, transparent 62%), linear-gradient(180deg, transparent 50%, rgba(7,10,16,0.82) 100%)`,
              }}
            />
            {/* Frame Top Magazine Code */}
            <div
              style={{
                position: 'absolute',
                top: 22,
                left: 26,
                right: 26,
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: skin.fontMono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: '0.18em',
                color: 'rgba(248,250,252,0.72)',
              }}
            >
              <span>{config.frameCode}</span>
              <span>3D POP-OUT</span>
            </div>
            {/* Specular Sheen Across Frame Glass */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(112deg, transparent 36%, rgba(255,255,255,0.22) 50%, transparent 64%)',
                transform: `translateX(${sheenX.toFixed(1)}%)`,
                opacity: sheenP > 0 && sheenP < 1 ? Math.sin(sheenP * Math.PI) * 0.8 : 0,
              }}
            />
          </div>

          {/* FOREGROUND AI-MATTED PRESENTER — Physically Breaking ABOVE the Top Frame Border (zIndex 22!) */}
          <div
            style={{
              position: 'absolute',
              left: -24,
              right: -24,
              top: 0,
              bottom: 2,
              zIndex: 22,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              pointerEvents: 'none',
              borderRadius: '0 0 26px 26px',
              overflow: 'hidden',
            }}
          >
            {config.hostCutoutImage ? (
              <Img
                src={config.hostCutoutImage}
                style={{
                  height: '97%',
                  width: 'auto',
                  objectFit: 'contain',
                  transform: `scale(${(1.0 + u * 0.04).toFixed(4)})`,
                  transformOrigin: '50% 100%',
                  filter: `drop-shadow(0 18px 40px rgba(0,0,0,0.62)) drop-shadow(0 0 22px ${skin.accentSoft})`,
                }}
              />
            ) : (
              <svg viewBox="0 0 420 560" style={{ height: '94%', width: 'auto' }}>
                <ellipse cx="210" cy="148" rx="64" ry="78" fill="#334155" stroke={skin.accent} strokeWidth="2.5" />
                <path d="M 54 560 C 60 360, 110 264, 210 264 C 310 264, 360 360, 366 560 Z" fill="#1E293B" stroke={skin.accent} strokeWidth="2.5" />
              </svg>
            )}
          </div>

          {/* Bottom Foreground Ribbon Sitting Over Lower Frame Edge */}
          <div
            style={{
              position: 'absolute',
              left: 28,
              right: 28,
              bottom: 26,
              zIndex: 26,
              padding: '12px 20px',
              borderRadius: 14,
              backgroundColor: 'rgba(10, 14, 22, 0.84)',
              border: `1px solid ${skin.borderStrong}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 900, letterSpacing: '0.16em', color: skin.accentBright }}>
              ● LIVE EDITION
            </span>
            <span style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 700, color: '#CBD5E1' }}>
              KEYNOTE PROFILE
            </span>
          </div>
        </div>

        {/* RIGHT: EDITORIAL MAGAZINE IDENTITY & QUOTE COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div
            style={{
              opacity: titleP,
              transform: `translateY(${((1 - titleP) * 32).toFixed(1)}px)`,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '7px 18px',
                borderRadius: 999,
                backgroundColor: skin.accentSoft,
                border: `1px solid ${skin.borderStrong}`,
                fontFamily: skin.fontMono,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: '0.18em',
                color: skin.accentBright,
              }}
            >
              {config.issueTag}
            </div>

            <div style={{ fontSize: 102, fontWeight: 900, color: skin.textPrimary, lineHeight: 1.06, marginTop: 22, letterSpacing: '0.02em' }}>
              {config.name}
            </div>
            <div style={{ fontFamily: skin.fontMono, fontSize: 22, fontWeight: 800, letterSpacing: '0.2em', color: skin.accentBright, marginTop: 12 }}>
              {config.roleEn}
            </div>
            <div
              style={{
                width: `${(80 + titleP * 220).toFixed(0)}px`,
                height: 3,
                borderRadius: 2,
                background: `linear-gradient(90deg, ${skin.accent}, transparent)`,
                marginTop: 24,
              }}
            />
          </div>

          {/* 3 Staggered Credential Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            {config.credentials.map((cred, ci) => {
              const cp = easeOutCubic((u - 0.26 - ci * 0.06) / 0.18);
              return (
                <div
                  key={cred}
                  style={{
                    padding: '12px 22px',
                    borderRadius: 14,
                    backgroundColor: skin.surfaceGlass,
                    border: `1px solid ${ci === 0 ? skin.borderStrong : skin.border}`,
                    fontSize: 20,
                    fontWeight: 800,
                    color: skin.textPrimary,
                    opacity: cp,
                    transform: `translateY(${((1 - cp) * 18).toFixed(1)}px)`,
                  }}
                >
                  <span style={{ color: skin.accentBright, marginRight: 8 }}>✦</span>
                  {cred}
                </div>
              );
            })}
          </div>

          {/* Editorial Keynote Quote Card */}
          <div
            style={{
              padding: '28px 34px',
              borderRadius: 20,
              backgroundColor: skin.surfaceElevated,
              borderLeft: `5px solid ${skin.accent}`,
              borderTop: `1px solid ${skin.border}`,
              borderRight: `1px solid ${skin.border}`,
              borderBottom: `1px solid ${skin.border}`,
              fontSize: 28,
              fontWeight: 800,
              lineHeight: 1.5,
              color: skin.textPrimary,
              opacity: quoteP,
              transform: `translateY(${((1 - quoteP) * 22).toFixed(1)}px)`,
            }}
          >
            {config.quote}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
