import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'SPATIAL AR CALLOUT · 实景精密结构拆解',
  image: '',
  pins: [
    { id: '01', xPct: 38, yPct: 34, cardSide: 'left' as const, title: '蓝宝石光学棱镜', spec: '99.8% 透光率 · 抗反射镀膜' },
    { id: '02', xPct: 58, yPct: 48, cardSide: 'right' as const, title: '航空级钛合金骨架', spec: 'CNC 一体精雕 · 减重 32%' },
    { id: '03', xPct: 46, yPct: 72, cardSide: 'right' as const, title: '悬浮声学阻尼底座', spec: '微米级减震 · 静音运行' },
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

export default function ArSpatialCalloutPin({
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
  const enterP = easeOutCubic(u / 0.12);
  const imgScale = 1.03 + u * 0.075;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: '#07090F', fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {/* Full-Bleed Real Product Photography with Living Slow Dolly */}
      {config.image ? (
        <Img
          src={config.image}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${imgScale.toFixed(4)})`,
          }}
        />
      ) : (
        <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${skin.surfaceElevated}, ${skin.bg})` }} />
      )}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 32%, rgba(5,8,14,0.68) 100%)',
        }}
      />

      {/* Top Eyebrow */}
      <div style={{ position: 'absolute', top: 42, left: 68, zIndex: 25, opacity: enterP }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(10, 14, 22, 0.78)',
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

      {/* SVG Animated Elbow Connector Lines + Target Ripples */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, zIndex: 15, pointerEvents: 'none' }}>
        {config.pins.map((pin, idx) => {
          const startU = 0.14 + idx * 0.21;
          const pinP = easeOutCubic((u - startU) / 0.12);
          const lineP = easeOutCubic((u - startU - 0.05) / 0.16);
          const ax = (pin.xPct / 100) * 1920;
          const ay = (pin.yPct / 100) * 1080;
          const isLeft = pin.cardSide === 'left';
          const mx = ax + (isLeft ? -110 : 110);
          const my = ay + (idx === 0 ? -70 : idx === 2 ? 40 : -50);
          const ex = isLeft ? 480 : 1440;
          const pulseR = 14 + ((t * 1.4 + idx * 0.7) % 1) * 28;
          const pulseOp = (1 - ((t * 1.4 + idx * 0.7) % 1)) * 0.72 * pinP;

          return (
            <g key={pin.id} opacity={pinP}>
              <circle cx={ax} cy={ay} r={pulseR} fill="none" stroke={skin.accentBright} strokeWidth="2" opacity={pulseOp} />
              <circle cx={ax} cy={ay} r="10" fill={skin.accent} stroke="#FFFFFF" strokeWidth="3" />
              <polyline
                points={`${ax},${ay} ${mx},${my} ${ex},${my}`}
                fill="none"
                stroke={skin.accentBright}
                strokeWidth="2.5"
                strokeDasharray="650"
                strokeDashoffset={(650 * (1 - lineP)).toFixed(1)}
              />
              <circle cx={ex} cy={my} r="5" fill="#FFFFFF" opacity={lineP > 0.85 ? 1 : 0} />
            </g>
          );
        })}
      </svg>

      {/* 3 Frosted AR Spec Callout Cards */}
      {config.pins.map((pin, idx) => {
        const startU = 0.14 + idx * 0.21;
        const cardP = easeOutCubic((u - startU - 0.11) / 0.16);
        const isLeft = pin.cardSide === 'left';
        const ay = (pin.yPct / 100) * 1080;
        const my = ay + (idx === 0 ? -70 : idx === 2 ? 40 : -50);
        const isHot = u >= startU && (idx === config.pins.length - 1 || u < startU + 0.24);
        const floatY = Math.sin(t * 1.6 + idx * 1.3) * 4;

        return (
          <div
            key={`card-${pin.id}`}
            style={{
              position: 'absolute',
              ...(isLeft ? { left: 72 } : { right: 72 }),
              top: my - 64,
              width: 408,
              padding: '20px 26px',
              borderRadius: 18,
              backgroundColor: 'rgba(10, 14, 22, 0.82)',
              border: `1.5px solid ${isHot ? skin.accent : 'rgba(255,255,255,0.22)'}`,
              boxShadow: isHot ? `0 22px 54px rgba(0,0,0,0.55), 0 0 28px ${skin.accentSoft}` : '0 14px 36px rgba(0,0,0,0.42)',
              zIndex: 20,
              opacity: cardP,
              transform: `translate3d(${((1 - cardP) * (isLeft ? -26 : 26)).toFixed(1)}px, ${floatY.toFixed(1)}px, 0)`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 900, letterSpacing: '0.16em', color: skin.accentBright }}>
                NODE {pin.id}
              </span>
              <span style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: isHot ? skin.accent : '#64748B' }} />
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.18 }}>{pin.title}</div>
            <div style={{ fontSize: 16, color: '#CBD5E1', marginTop: 6 }}>{pin.spec}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
