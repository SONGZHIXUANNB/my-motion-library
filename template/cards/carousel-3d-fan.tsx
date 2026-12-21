import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  headline: '五大口播场景 · 一套 3D 卡片阵',
  subline: '空间景深与透视倾角已锁定，可替换为任意截图或指标',
  items: [
    { code: '01', category: 'SPATIAL', metric: '3D', title: '空间与运镜' },
    { code: '02', category: 'COMPARE', metric: 'VS', title: 'A/B 评测对比' },
    { code: '03', category: 'METRIC', metric: '98%', title: '大字滚数遥测' },
    { code: '04', category: 'SYSTEM', metric: '03', title: '三步闭环流' },
    { code: '05', category: 'DEMO', metric: 'UI', title: '实操演示窗' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 108,
};

export default function Carousel3dFan({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });
  const centerIdx = Math.floor(config.items.length / 2);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
      }}
    >
      <div style={{ position: 'absolute', top: 94, left: 100, right: 100, textAlign: 'center', opacity: enter }}>
        <div style={{ fontSize: 44, fontWeight: 900, color: skin.textPrimary }}>{config.headline}</div>
        <div style={{ fontSize: 20, color: skin.textSecondary, marginTop: 8 }}>{config.subline}</div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 120,
          right: 120,
          bottom: 160,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '1500px',
        }}
      >
        {config.items.map((item, idx) => {
          const offset = idx - centerIdx;
          const sp = spring({ frame: Math.max(0, frame - Math.abs(offset) * 5), fps, config: { damping: 15, stiffness: 155 } });
          const tx = offset * 282 * sp;
          const tz = -Math.abs(offset) * 88;
          const ry = -offset * 13 * sp;
          const fy = Math.sin(frame * 0.06 + idx) * 6;
          const hero = offset === 0;

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                width: 328,
                height: hero ? 440 : 390,
                borderRadius: 24,
                padding: '28px 26px',
                backgroundColor: hero ? skin.surfaceElevated : skin.surface,
                border: `2px solid ${hero ? skin.accent : skin.border}`,
                boxShadow: hero ? `0 28px 70px rgba(0,0,0,0.55), 0 0 42px ${skin.accentGlow}` : '0 18px 44px rgba(0,0,0,0.42)',
                transform: `translateX(${tx}px) translateY(${fy}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${interpolate(sp, [0, 1], [0.82, 1])})`,
                zIndex: 20 - Math.abs(offset),
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: sp,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    padding: '5px 12px',
                    borderRadius: 8,
                    backgroundColor: hero ? skin.accent : skin.accentSoft,
                    color: hero ? skin.accentContrastText : skin.accentBright,
                    fontFamily: skin.fontMono,
                    fontSize: 13,
                    fontWeight: 900,
                  }}
                >
                  {item.code}
                </span>
                <span style={{ fontSize: 13, fontFamily: skin.fontMono, color: skin.textMuted }}>{item.category}</span>
              </div>

              <div
                style={{
                  height: 175,
                  borderRadius: 16,
                  backgroundColor: skin.bg,
                  border: `1px solid ${skin.border}`,
                  backgroundImage: `radial-gradient(circle at 50% 50%, ${skin.accentSoft}, transparent 70%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: hero ? 58 : 44,
                  fontWeight: 900,
                  fontFamily: skin.fontMono,
                  color: hero ? skin.accentBright : skin.textPrimary,
                }}
              >
                {item.metric}
              </div>

              <div>
                <div style={{ fontSize: 25, fontWeight: 800, color: skin.textPrimary }}>{item.title}</div>
                <div style={{ fontSize: 13, fontFamily: skin.fontMono, color: skin.textMuted, marginTop: 6 }}>
                  SKIN · {skin.id.toUpperCase()}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
