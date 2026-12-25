import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  liveBadge: 'NOVA · PRO SERIES',
  topTag: 'NEWLY UPGRADED',
  metaRight: 'FLAGSHIP SERIES',
  heroTitle: 'P-SERIES',
  specs: ['HIGH-SPEED', 'NEXT ERA', 'PRECISION'],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 105,
};

export default function ArSpecHud({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const enter = spring({ frame: frame - 10, fps, config: { damping: 22, stiffness: 150 } });
  const scanY = interpolate(frame, [14, 48], [-10, 110], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scanOp = interpolate(frame, [14, 22, 42, 50], [0, 0.9, 0.9, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const floatY = Math.sin(frame * 0.06) * 4;

  const corner = (pos: React.CSSProperties): React.CSSProperties => ({
    position: 'absolute',
    width: 22,
    height: 22,
    ...pos,
  });

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        perspective: 1400,
      }}
    >
      {/* Top-left live pill */}
      <div
        style={{
          position: 'absolute',
          top: 52,
          left: 72,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: skin.surfaceGlass,
          border: `1px solid ${skin.border}`,
          padding: '8px 16px',
          borderRadius: 6,
          opacity: interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: skin.accent, boxShadow: `0 0 12px ${skin.accent}` }} />
        <span style={{ fontFamily: skin.fontMono, fontSize: 15, letterSpacing: '0.16em', color: skin.textPrimary, fontWeight: 700 }}>
          {config.liveBadge}
        </span>
      </div>

      {/* Right tilted AR glass card */}
      <div
        style={{
          position: 'absolute',
          top: 280,
          right: 110,
          width: 620,
          transform: `translate3d(${(1 - enter) * 80}px, ${floatY}px, 0) rotateY(-10deg) rotateX(3deg)`,
          opacity: enter,
        }}
      >
        <div
          style={{
            position: 'relative',
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.borderStrong}`,
            borderRadius: 16,
            padding: '32px 36px',
            boxShadow: `0 28px 64px rgba(0,0,0,0.45), 0 0 30px ${skin.accentSoft}`,
            overflow: 'hidden',
          }}
        >
          <div style={corner({ top: 10, left: 10, borderTop: `3px solid ${skin.accent}`, borderLeft: `3px solid ${skin.accent}` })} />
          <div style={corner({ top: 10, right: 10, borderTop: `3px solid ${skin.accent}`, borderRight: `3px solid ${skin.accent}` })} />
          <div style={corner({ bottom: 10, left: 10, borderBottom: `3px solid ${skin.accent}`, borderLeft: `3px solid ${skin.accent}` })} />
          <div style={corner({ bottom: 10, right: 10, borderBottom: `3px solid ${skin.accent}`, borderRight: `3px solid ${skin.accent}` })} />

          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${scanY}%`,
              height: 3,
              background: `linear-gradient(90deg, transparent, ${skin.accent}, transparent)`,
              boxShadow: `0 0 18px ${skin.accent}`,
              opacity: scanOp,
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 800, letterSpacing: '0.18em', color: skin.accent, backgroundColor: skin.accentSoft, padding: '5px 12px', borderRadius: 4 }}>
              {config.topTag}
            </span>
            <span style={{ fontFamily: skin.fontMono, fontSize: 14, color: skin.textMuted }}>{config.metaRight}</span>
          </div>

          <div style={{ fontSize: 74, fontWeight: 900, lineHeight: 1.0, letterSpacing: '-0.02em', color: skin.textPrimary }}>
            {config.heroTitle}
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
            {config.specs.map((spec, idx) => {
              const p = spring({ frame: frame - (24 + idx * 6), fps, config: { damping: 18, stiffness: 220 } });
              const c = idx === 0 ? skin.accent : skin.secondary;
              return (
                <div
                  key={spec}
                  style={{
                    fontFamily: skin.fontMono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    color: c,
                    border: `1px solid ${c}`,
                    backgroundColor: skin.surfaceElevated,
                    padding: '7px 14px',
                    borderRadius: 6,
                    opacity: p,
                    transform: `translateY(${(1 - p) * 12}px)`,
                  }}
                >
                  {spec}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
