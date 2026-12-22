import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  fromLabel: 'OLD SCENE · 实拍桌面',
  toLabel: 'NEW CHAPTER · 动效技能包',
  toHeadline: '96 张动效卡 · 一键封装成技能包',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 60,
};

export default function WaveCurtainWipe({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const skin = getSkin(skinId);

  const progress = interpolate(frame, [9, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const baseY = interpolate(progress, [0, 1], [-80, 1140]);
  const amp = 48 * Math.sin(progress * Math.PI);
  const phase = progress * 6;
  const pts: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const x = (i / 24) * 1920;
    const y = baseY + Math.sin((i / 24) * Math.PI * 3 + phase) * amp;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const linePath = `M ${pts.join(' L ')}`;
  const clipPath = `M 0,0 L 1920,0 L 1920,${baseY.toFixed(1)} L ${[...pts].reverse().join(' L ')} L 0,0 Z`;

  return (
    <AbsoluteFill style={{ fontFamily: skin.fontSans }}>
      {/* 下层旧场景 */}
      <AbsoluteFill
        style={{
          backgroundColor: skin.surfaceElevated,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 800, color: skin.textMuted }}>{config.fromLabel}</div>
      </AbsoluteFill>

      {/* 上层被波浪揭开的新场景 */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <clipPath id="lib-wave-clip" clipPathUnits="userSpaceOnUse">
            <path d={clipPath} />
          </clipPath>
        </defs>
      </svg>

      <AbsoluteFill
        style={{
          clipPath: progress >= 1 ? 'none' : 'url(#lib-wave-clip)',
          backgroundColor: skin.bg,
          backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 64px 64px, 64px 64px',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <span
          style={{
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: skin.accentSoft,
            border: `1.5px solid ${skin.borderStrong}`,
            color: skin.accentBright,
            fontFamily: skin.fontMono,
            fontSize: 18,
            fontWeight: 800,
          }}
        >
          {config.toLabel}
        </span>
        <div style={{ fontSize: 64, fontWeight: 900, color: skin.textPrimary }}>{config.toHeadline}</div>
      </AbsoluteFill>

      {progress > 0 && progress < 1 && (
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <path d={linePath} fill="none" stroke={skin.accentGlow} strokeWidth={18} strokeLinecap="round" />
          <path d={linePath} fill="none" stroke={skin.accentBright} strokeWidth={5} strokeLinecap="round" />
        </svg>
      )}
    </AbsoluteFill>
  );
}
