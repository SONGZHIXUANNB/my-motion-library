import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  fromLabel: 'PREVIOUS SCENE · 40/60 分屏对比',
  toBadge: 'INSIDE THE CHAMBER',
  toHeadline: '全屏高燃 3D 工作台已揭露',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 48,
};

export default function LaserWipeReveal({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const skin = getSkin(skinId);

  const wipePct = interpolate(frame, [6, 26], [0, 100], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beamOp = interpolate(frame, [6, 9, 23, 28], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ fontFamily: skin.fontSans }}>
      {/* Outgoing Scene */}
      <AbsoluteFill style={{ backgroundColor: skin.surface, alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: skin.fontMono, fontSize: 28, color: skin.textMuted, letterSpacing: '0.14em' }}>
          {config.fromLabel}
        </div>
      </AbsoluteFill>

      {/* Incoming Scene revealed by Optical Wipe */}
      <AbsoluteFill
        style={{
          backgroundColor: skin.bg,
          backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 64px 64px, 64px 64px',
          clipPath: `inset(0 ${100 - wipePct}% 0 0)`,
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        <div style={{ fontFamily: skin.fontMono, fontSize: 20, fontWeight: 800, letterSpacing: '0.26em', color: skin.accent, backgroundColor: skin.accentSoft, border: `1px solid ${skin.borderStrong}`, padding: '8px 20px', borderRadius: 6 }}>
          {config.toBadge}
        </div>
        <div style={{ fontSize: 64, fontWeight: 900, color: skin.textPrimary }}>{config.toHeadline}</div>
      </AbsoluteFill>

      {/* Glowing vertical optical wipe beam */}
      <div
        style={{
          position: 'absolute',
          left: `${wipePct}%`,
          top: 0,
          bottom: 0,
          width: 14,
          marginLeft: -7,
          background: `linear-gradient(180deg, ${skin.accent}, #FFFFFF, ${skin.accent})`,
          boxShadow: `0 0 46px 14px ${skin.accentGlow}, 0 0 18px 4px #FFFFFF`,
          opacity: beamOp,
        }}
      />
    </AbsoluteFill>
  );
}
