import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  badge: 'APEX · PRO SERIES',
  kicker: 'FLAGSHIP SPECIFICATION',
  title: '微米级精密架构',
  metric: '0.01 mm',
  metricSub: '全链路光学精度锁定',
  chips: ['航空钛合金一体精雕', '零延迟 60fps 响应', '全天候静音运行'],
  image: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 144,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function ArSpecHud({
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
  const cardP = easeOutCubic((u - 0.08) / 0.22);
  const glintP = clamp01((u - 0.48) / 0.26);
  const glintX = -130 + easeInOutQuart(glintP) * 280;

  const imgScale = 1.03 + u * 0.072;
  const floatY = Math.sin(t * 1.45) * 7;
  const rotY = -10 + Math.sin(t * 0.9) * 1.4;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: '#06080E', fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {/* Full-Bleed Real Product Photography */}
      {config.image ? (
        <Img
          src={config.image}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '35% 50%',
            transform: `scale(${imgScale.toFixed(4)})`,
          }}
        />
      ) : (
        <AbsoluteFill style={{ background: skin.bgRadial }} />
      )}

      {/* Right-Side Soft Cinema Scrim */}
      <AbsoluteFill
        style={{
          background: 'linear-gradient(90deg, rgba(6,9,15,0.10) 0%, rgba(6,9,15,0.28) 46%, rgba(6,9,15,0.82) 100%)',
        }}
      />

      {/* Top Left Live Pill */}
      <div
        style={{
          position: 'absolute',
          top: 46,
          left: 68,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '8px 18px',
          borderRadius: 999,
          backgroundColor: 'rgba(10, 14, 22, 0.78)',
          border: `1px solid ${skin.borderStrong}`,
          fontFamily: skin.fontMono,
          fontSize: 15,
          fontWeight: 900,
          letterSpacing: '0.16em',
          color: skin.accentBright,
          opacity: enterP,
        }}
      >
        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: skin.accent }} />
        {config.badge}
      </div>

      {/* Right 10° Perspective Frosted AR Spec Card */}
      <div
        style={{
          position: 'absolute',
          right: 84,
          top: '50%',
          width: 680,
          marginTop: -310,
          padding: '44px 48px',
          borderRadius: 26,
          overflow: 'hidden',
          backgroundColor: 'rgba(10, 14, 22, 0.82)',
          border: `1.5px solid ${skin.borderStrong}`,
          boxShadow: `0 34px 86px rgba(0,0,0,0.58), 0 0 42px ${skin.accentSoft}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          opacity: cardP,
          transform: `perspective(1500px) translate3d(${((1 - cardP) * 64).toFixed(1)}px, ${floatY.toFixed(1)}px, 0) rotateY(${rotY.toFixed(2)}deg)`,
        }}
      >
        {/* Optical Corner Reticles */}
        <div style={{ position: 'absolute', top: 14, left: 14, width: 18, height: 18, borderTop: `2.5px solid ${skin.accentBright}`, borderLeft: `2.5px solid ${skin.accentBright}` }} />
        <div style={{ position: 'absolute', top: 14, right: 14, width: 18, height: 18, borderTop: `2.5px solid ${skin.accentBright}`, borderRight: `2.5px solid ${skin.accentBright}` }} />
        <div style={{ position: 'absolute', bottom: 14, left: 14, width: 18, height: 18, borderBottom: `2.5px solid ${skin.accentBright}`, borderLeft: `2.5px solid ${skin.accentBright}` }} />
        <div style={{ position: 'absolute', bottom: 14, right: 14, width: 18, height: 18, borderBottom: `2.5px solid ${skin.accentBright}`, borderRight: `2.5px solid ${skin.accentBright}` }} />

        <div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 900, letterSpacing: '0.2em', color: skin.accentBright }}>
            {config.kicker}
          </div>
          <div style={{ fontSize: 44, fontWeight: 900, color: '#FFFFFF', marginTop: 8 }}>{config.title}</div>
        </div>

        <div style={{ padding: '20px 26px', borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.04)', border: `1px solid ${skin.border}` }}>
          <div style={{ fontFamily: skin.fontMono, fontSize: 68, fontWeight: 900, color: skin.accentBright, lineHeight: 1.0 }}>
            {config.metric}
          </div>
          <div style={{ fontSize: 18, color: '#CBD5E1', marginTop: 8, fontWeight: 700 }}>{config.metricSub}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {config.chips.map((ch, ci) => {
            const cp = easeOutCubic((u - 0.24 - ci * 0.08) / 0.18);
            return (
              <div
                key={ch}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '13px 18px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: `1px solid ${ci === 0 ? skin.borderStrong : 'rgba(255,255,255,0.12)'}`,
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#F8FAFC',
                  opacity: cp,
                  transform: `translate3d(${((1 - cp) * 26).toFixed(1)}px, 0, 0)`,
                }}
              >
                <span style={{ color: skin.accentBright, fontFamily: skin.fontMono, fontWeight: 900 }}>0{ci + 1}</span>
                <span>{ch}</span>
              </div>
            );
          })}
        </div>

        {/* Specular Sheen */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(112deg, transparent 36%, rgba(255,255,255,0.20) 50%, transparent 64%)',
            transform: `translateX(${glintX.toFixed(1)}%)`,
            opacity: glintP > 0 && glintP < 1 ? Math.sin(glintP * Math.PI) * 0.8 : 0,
            pointerEvents: 'none',
          }}
        />
      </div>
    </AbsoluteFill>
  );
}
