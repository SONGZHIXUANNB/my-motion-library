import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'OPTICAL TELEMETRY · 3D 环形精密透视',
  centerTag: 'CORE OPTICS · 0.01mm',
  image: '',
  specs: [
    { id: '01', title: '非球面多层镀膜', val: '7 LAYER', desc: '消除边缘色散 · 极致通透' },
    { id: '02', title: '磁浮音圈对焦', val: '0.02 sec', desc: '全域静音追焦 · 零拉风箱' },
    { id: '03', title: '全密封防尘结构', val: 'IP68 PRO', desc: '全天候极端环境稳定工作' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 180,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

const CARD_POS = [
  { left: 82, top: 210 },
  { right: 82, top: 210 },
  { right: 82, bottom: 112 },
];

export default function ProductXrayBlueprintRing({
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
  const enterP = easeOutCubic(u / 0.16);
  const ringScale = 0.78 + enterP * 0.22 + u * 0.04;
  const imgScale = 1.03 + u * 0.075;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: '#06080E', fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {config.image ? (
        <Img
          src={config.image}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.76) contrast(1.08)',
            transform: `scale(${imgScale.toFixed(4)})`,
          }}
        />
      ) : (
        <AbsoluteFill style={{ background: skin.bgRadial }} />
      )}
      <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 50%, transparent 22%, rgba(5,8,14,0.74) 100%)' }} />

      {/* Top Eyebrow */}
      <div style={{ position: 'absolute', top: 44, left: 72, zIndex: 25, opacity: enterP }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(10, 14, 22, 0.80)',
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
      </div>

      {/* Centered Rotating Dual 3D Holographic Spec Rings */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '51%',
          width: 720,
          height: 720,
          marginLeft: -360,
          marginTop: -360,
          zIndex: 15,
          opacity: enterP,
          transform: `perspective(1400px) rotateX(16deg) scale(${ringScale.toFixed(4)})`,
          pointerEvents: 'none',
        }}
      >
        <svg width="720" height="720" viewBox="0 0 720 720" style={{ position: 'absolute', inset: 0, transform: `rotate(${(t * 14).toFixed(2)}deg)` }}>
          <circle cx="360" cy="360" r="326" fill="none" stroke={skin.borderStrong} strokeWidth="2" strokeDasharray="10 14" />
          <circle cx="360" cy="360" r="296" fill="none" stroke={skin.accentBright} strokeWidth="4" strokeDasharray="180 620" strokeLinecap="round" />
        </svg>
        <svg width="720" height="720" viewBox="0 0 720 720" style={{ position: 'absolute', inset: 0, transform: `rotate(${(-t * 20).toFixed(2)}deg)` }}>
          <circle cx="360" cy="360" r="236" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" strokeDasharray="4 10" />
          <circle cx="360" cy="360" r="218" fill="none" stroke={skin.secondary} strokeWidth="3.5" strokeDasharray="120 480" strokeLinecap="round" />
        </svg>
      </div>

      {/* Bottom-Center Core Tag */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 52,
          transform: 'translateX(-50%)',
          zIndex: 25,
          padding: '9px 22px',
          borderRadius: 999,
          backgroundColor: 'rgba(10, 14, 22, 0.84)',
          border: `1.5px solid ${skin.accent}`,
          fontFamily: skin.fontMono,
          fontSize: 15,
          fontWeight: 900,
          letterSpacing: '0.18em',
          color: skin.accentBright,
          opacity: enterP,
        }}
      >
        {config.centerTag}
      </div>

      {/* 3 Perimeter Spec Cards */}
      {config.specs.map((sp, idx) => {
        const pos = CARD_POS[idx] || CARD_POS[0];
        const p = easeOutCubic((u - 0.16 - idx * 0.18) / 0.18);
        const isHot = u >= 0.16 + idx * 0.18 && (idx === 2 || u < 0.16 + (idx + 1) * 0.18);
        const floatY = Math.sin(t * 1.5 + idx * 1.2) * 5;
        return (
          <div
            key={sp.id}
            style={{
              position: 'absolute',
              ...pos,
              width: 440,
              padding: '22px 26px',
              borderRadius: 20,
              backgroundColor: 'rgba(10, 14, 22, 0.84)',
              border: `1.5px solid ${isHot ? skin.accent : 'rgba(255,255,255,0.2)'}`,
              boxShadow: isHot ? `0 22px 54px rgba(0,0,0,0.55), 0 0 28px ${skin.accentSoft}` : '0 14px 36px rgba(0,0,0,0.42)',
              zIndex: 22,
              opacity: p,
              transform: `translate3d(0, ${((1 - p) * 24 + floatY).toFixed(1)}px, 0)`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 900, color: skin.accentBright, letterSpacing: '0.14em' }}>
                SPEC {sp.id}
              </span>
              <span style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 900, color: skin.accentContrastText, backgroundColor: skin.accent, padding: '3px 11px', borderRadius: 999 }}>
                {sp.val}
              </span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF' }}>{sp.title}</div>
            <div style={{ fontSize: 16, color: '#CBD5E1', marginTop: 6 }}>{sp.desc}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
