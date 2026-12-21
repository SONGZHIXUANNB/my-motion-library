import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { getSkin, SKINS, SkinId, ThemeSkin } from '../skins';

export const CONFIG = {
  fromSkin: 'deep-orange' as SkinId,
  toSkin: 'neon' as SkinId,
  headline: '动作做骨架 · 颜色当外皮',
  metric: '4 SKINS',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 75,
};

export default function IrisSkinSwap({
  config = CONFIG,
  skin: skinId,
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const from = getSkin(skinId || config.fromSkin);
  const to = getSkin(from.id === 'neon' ? 'deep-orange' : config.toSkin);

  const progress = interpolate(frame, [12, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const radius = interpolate(progress, [0, 1], [0, 2280]);
  const rotate = interpolate(progress, [0, 1], [0, 240]);

  const renderCard = (s: ThemeSkin) => (
    <AbsoluteFill
      style={{
        backgroundColor: s.bg,
        backgroundImage: `${s.bgRadial}, linear-gradient(to right, ${s.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${s.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: s.fontSans,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 1220,
          padding: '56px 68px',
          borderRadius: 28,
          backgroundColor: s.surface,
          border: `2px solid ${s.borderStrong}`,
          boxShadow: `0 26px 70px rgba(0,0,0,0.45), 0 0 38px ${s.accentSoft}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 16, fontFamily: s.fontMono, color: s.accentBright, marginBottom: 10 }}>
            SKIN · {s.name}
          </div>
          <div style={{ fontSize: 52, fontWeight: 900, color: s.textPrimary }}>{config.headline}</div>
        </div>
        <div
          style={{
            padding: '26px 40px',
            borderRadius: 20,
            backgroundColor: s.accentSoft,
            border: `2px solid ${s.accent}`,
            fontSize: 54,
            fontWeight: 900,
            fontFamily: s.fontMono,
            color: s.accentBright,
          }}
        >
          {config.metric}
        </div>
      </div>
    </AbsoluteFill>
  );

  return (
    <AbsoluteFill>
      {renderCard(from)}
      {progress > 0 && (
        <AbsoluteFill style={{ clipPath: `circle(${radius}px at 1780px 130px)` }}>
          {renderCard(to)}
        </AbsoluteFill>
      )}
      <div
        style={{
          position: 'absolute',
          right: 78,
          top: 84,
          width: 92,
          height: 92,
          borderRadius: '50%',
          backgroundColor: to.surfaceElevated,
          border: `3px solid ${to.accent}`,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          padding: 16,
          gap: 8,
          transform: `rotate(${rotate}deg)`,
        }}
      >
        <span style={{ borderRadius: '50%', backgroundColor: SKINS['deep-orange'].accent }} />
        <span style={{ borderRadius: '50%', backgroundColor: SKINS['neon'].accent }} />
        <span style={{ borderRadius: '50%', backgroundColor: SKINS['tactical-lime'].accent }} />
        <span style={{ borderRadius: '50%', backgroundColor: SKINS['royal-blue'].accent }} />
      </div>
    </AbsoluteFill>
  );
}
