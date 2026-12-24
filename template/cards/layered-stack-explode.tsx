import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'SYSTEM ARCHITECTURE · LAYERED EXPLOSION',
  headline: '智能座舱全栈五层解耦架构',
  layers: [
    { tag: 'L5', title: '多模态交互层', desc: '语音 · 手势 · AR-HUD 零延迟响应', metric: '12ms' },
    { tag: 'L4', title: '场景引擎层', desc: '跨端应用流转与意图预测调度', metric: '120 FPS' },
    { tag: 'L3', title: '端侧大模型层', desc: '本地 7B 量化推理 · 断网可用', metric: '48 tok/s' },
    { tag: 'L2', title: '异构算力底座', desc: 'NPU + GPU 统一内存池零拷贝', metric: '254 TOPS' },
    { tag: 'L1', title: '车控安全内核', desc: 'ASIL-D 功能安全与域控隔离总线', metric: '99.99%' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 144,
};

export default function LayeredStackExplode({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const headIn = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const explode = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.9 },
  });

  const count = config.layers.length;
  // Scan highlight from top layer (0) down to bottom layer (count-1) between f48..118
  const scanPos = interpolate(frame, [46, 114], [0, count - 0.01], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isFinalHold = frame >= 114;
  const activeIdx = frame < 46 ? -1 : isFinalHold ? -2 : Math.floor(scanPos);

  const palette = [skin.accentBright, skin.secondary, skin.success, skin.accent, skin.secondary];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        padding: '62px 110px 56px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <div style={{ opacity: headIn, transform: `translateY(${(1 - headIn) * 16}px)` }}>
        <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, letterSpacing: '0.16em', color: skin.accentBright, marginBottom: 10 }}>
          {config.eyebrow}
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.02em' }}>
          {config.headline}
        </div>
      </div>

      {/* Main Split Stage: Left 3D Exploded Isometric Stack | Right Layer Spec List */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 72, marginTop: 18 }}>
        {/* Left: 3D Perspective Glass Stack */}
        <div
          style={{
            flex: '0 0 820px',
            height: 700,
            position: 'relative',
            perspective: 1400,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Vertical Spine Guide Line */}
          <div
            style={{
              position: 'absolute',
              width: 2,
              height: 520 * explode,
              background: `linear-gradient(to bottom, transparent, ${skin.borderStrong}, transparent)`,
              opacity: 0.7 * explode,
            }}
          />

          {config.layers.map((layer, i) => {
            const centerOffset = i - (count - 1) / 2;
            const ySpread = centerOffset * 114 * explode;
            const xShift = centerOffset * -18 * explode;
            const isLit = activeIdx === i || isFinalHold;
            const lift = activeIdx === i ? -14 : 0;
            const floatY = isFinalHold ? Math.sin((frame - 114) * 0.08 + i * 0.7) * 4 : 0;
            const chipColor = palette[i % palette.length];

            return (
              <div
                key={layer.tag}
                style={{
                  position: 'absolute',
                  width: 660,
                  height: 144,
                  borderRadius: 22,
                  backgroundColor: skin.surfaceGlass,
                  border: `2px solid ${isLit ? chipColor : skin.border}`,
                  boxShadow: isLit
                    ? `0 22px 48px rgba(0,0,0,0.34), 0 0 26px ${skin.accentGlow}`
                    : '0 14px 32px rgba(0,0,0,0.22)',
                  transform: `translate3d(${xShift}px, ${ySpread + lift + floatY}px, ${(count - i) * 18}px) rotateX(48deg) rotateZ(-14deg)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 34px',
                  opacity: interpolate(frame, [i * 2, i * 2 + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                  zIndex: count - i,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div
                    style={{
                      padding: '8px 18px',
                      borderRadius: 999,
                      backgroundColor: chipColor,
                      color: skin.accentContrastText,
                      fontFamily: skin.fontMono,
                      fontSize: 22,
                      fontWeight: 900,
                    }}
                  >
                    {layer.tag}
                  </div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: skin.textPrimary }}>
                    {layer.title}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: skin.fontMono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: isLit ? chipColor : skin.textMuted,
                  }}
                >
                  {layer.metric}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Synchronized Layer Callout Cards */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {config.layers.map((layer, i) => {
            const itemIn = spring({
              frame: Math.max(0, frame - (22 + i * 5)),
              fps,
              config: { damping: 16, stiffness: 150 },
            });
            const isLit = activeIdx === i || isFinalHold;
            const chipColor = palette[i % palette.length];

            return (
              <div
                key={layer.tag}
                style={{
                  opacity: itemIn,
                  transform: `translateX(${(1 - itemIn) * 32 + (activeIdx === i ? -10 : 0)}px)`,
                  padding: '20px 26px',
                  borderRadius: 18,
                  backgroundColor: isLit ? skin.surfaceElevated : skin.surface,
                  border: `1.5px solid ${isLit ? chipColor : skin.border}`,
                  boxShadow: activeIdx === i ? `0 12px 30px rgba(0,0,0,0.28)` : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 20,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                    <span style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 900, color: chipColor }}>
                      {layer.tag}
                    </span>
                    <span style={{ fontSize: 26, fontWeight: 900, color: skin.textPrimary }}>
                      {layer.title}
                    </span>
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 600, color: skin.textSecondary }}>
                    {layer.desc}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: skin.fontMono,
                    fontSize: 22,
                    fontWeight: 900,
                    color: isLit ? chipColor : skin.textMuted,
                    padding: '6px 14px',
                    borderRadius: 10,
                    backgroundColor: skin.accentSoft,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {layer.metric}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}
