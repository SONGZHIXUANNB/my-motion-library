import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  badge: '12 CARDS',
  headline: '我的专属口播动效图鉴',
  tiles: [
    { tag: '01 · 空间', metric: '5×3D', title: '扇形轮播', accent: false },
    { tag: '02 · 对比', metric: '00:08', title: 'A/B 评测', accent: true },
    { tag: '03 · 数据', metric: '96+', title: '大字滚数', accent: false },
    { tag: '04 · 转场', metric: 'WAVE', title: '波浪擦除', accent: false },
    { tag: '05 · 让位', metric: 'PiP', title: '缩角头像', accent: true },
    { tag: '06 · 骨架', metric: '4 SKIN', title: '一键换肤', accent: true },
    { tag: '07 · 实拍', metric: 'HUD', title: '桌面活屏', accent: true },
    { tag: '08 · 强调', metric: 'ZOOM', title: '准星放大', accent: false },
    { tag: '09 · 演示', metric: 'UI', title: '真图演播', accent: false },
    { tag: '10 · 闭环', metric: '3 STEP', title: '工作流图', accent: false },
    { tag: '11 · 换肤', metric: 'IRIS', title: '虹膜转场', accent: false },
    { tag: '12 · 金句', metric: 'QUOTE', title: '错落排版', accent: false },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 90,
};

export default function CardWallZoomHero({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const zoom = interpolate(frame, [68, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const wallScale = interpolate(zoom, [0, 1], [1, 2.35]);
  const wallOpacity = interpolate(zoom, [0.55, 1], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 66,
          left: 84,
          right: 84,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: wallOpacity,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              padding: '7px 16px',
              borderRadius: 10,
              backgroundColor: skin.accent,
              color: skin.accentContrastText,
              fontFamily: skin.fontMono,
              fontSize: 18,
              fontWeight: 900,
            }}
          >
            {config.badge}
          </span>
          <span style={{ fontSize: 34, fontWeight: 900, color: skin.textPrimary }}>{config.headline}</span>
        </div>
        <span style={{ fontSize: 15, fontFamily: skin.fontMono, color: skin.textMuted }}>
          Z-DEPTH ZOOM TRANSITION READY
        </span>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 146,
          left: 84,
          right: 84,
          bottom: 92,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridTemplateRows: 'repeat(3, 1fr)',
          gap: 22,
          transform: `scale(${wallScale})`,
          opacity: wallOpacity,
        }}
      >
        {config.tiles.map((t, idx) => {
          const se = spring({ frame: Math.max(0, frame - idx * 2), fps, config: { damping: 16, stiffness: 190 } });
          return (
            <div
              key={idx}
              style={{
                borderRadius: 18,
                padding: '22px 24px',
                backgroundColor: t.accent ? skin.accentSoft : skin.surface,
                border: `1.5px solid ${t.accent ? skin.borderStrong : skin.border}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transform: `translateY(${interpolate(se, [0, 1], [24, 0])}px) scale(${interpolate(se, [0, 1], [0.92, 1])})`,
                opacity: se,
              }}
            >
              <span style={{ fontSize: 13, fontFamily: skin.fontMono, color: t.accent ? skin.accentBright : skin.textMuted }}>
                {t.tag}
              </span>
              <span
                style={{
                  fontSize: 40,
                  fontWeight: 900,
                  fontFamily: skin.fontMono,
                  color: t.accent ? skin.accentBright : skin.textPrimary,
                }}
              >
                {t.metric}
              </span>
              <span style={{ fontSize: 19, fontWeight: 700, color: skin.textSecondary }}>{t.title}</span>
            </div>
          );
        })}
      </div>

      {zoom > 0.05 && (
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: interpolate(zoom, [0.05, 0.7, 1], [0, 0.9, 0]) }}>
          <rect
            x={960 - 240 * (1 - zoom * 0.4)}
            y={540 - 140 * (1 - zoom * 0.4)}
            width={480 * (1 - zoom * 0.4)}
            height={280 * (1 - zoom * 0.4)}
            rx={18}
            fill="none"
            stroke={skin.accentBright}
            strokeWidth={3}
          />
          <line x1="0" y1="0" x2="960" y2="540" stroke={skin.accentGlow} strokeWidth="1.5" />
          <line x1="1920" y1="0" x2="960" y2="540" stroke={skin.accentGlow} strokeWidth="1.5" />
          <line x1="0" y1="1080" x2="960" y2="540" stroke={skin.accentGlow} strokeWidth="1.5" />
          <line x1="1920" y1="1080" x2="960" y2="540" stroke={skin.accentGlow} strokeWidth="1.5" />
        </svg>
      )}
    </AbsoluteFill>
  );
}
