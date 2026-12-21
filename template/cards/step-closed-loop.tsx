import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  loopTag: '3-STEP LOOP',
  headline: '口播动效工作流 · 三步闭环',
  steps: [
    { num: '01', title: '建模板', desc: '强模型拆出骨架代码，只做这一次', badge: '做一次' },
    { num: '02', title: '起名字', desc: '按口播场景分类，一句点名不错选', badge: '建词库' },
    { num: '03', title: '交复制', desc: '只改 CONFIG 内容，动作节奏锁死', badge: '高频用' },
  ],
  summaryTitle: '攒下的模板永远是自己的',
  summaryPoints: [
    '动作骨架与颜色外皮彻底解耦',
    '一套标准代码支持四套皮肤一键换装',
    '随用随扩充，越攒越顺手',
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 108,
};

export default function StepClosedLoop({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });
  const activeIdx = Math.min(config.steps.length - 1, Math.floor(frame / 28));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        padding: '90px 100px 110px',
      }}
    >
      <div style={{ display: 'flex', gap: 36, height: '100%' }}>
        <div style={{ flex: 1.45, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: enter }}>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                backgroundColor: skin.accent,
                color: skin.accentContrastText,
                fontFamily: skin.fontMono,
                fontSize: 16,
                fontWeight: 900,
              }}
            >
              {config.loopTag}
            </span>
            <span style={{ fontSize: 38, fontWeight: 900, color: skin.textPrimary }}>{config.headline}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1, justifyContent: 'center' }}>
            {config.steps.map((s, i) => {
              const se = spring({ frame: Math.max(0, frame - i * 8), fps, config: { damping: 16, stiffness: 170 } });
              const active = i === activeIdx;
              return (
                <div
                  key={i}
                  style={{
                    padding: '26px 30px',
                    borderRadius: 22,
                    backgroundColor: active ? skin.surfaceElevated : skin.surface,
                    border: `2px solid ${active ? skin.accent : skin.border}`,
                    boxShadow: active ? `0 16px 40px rgba(0,0,0,0.38), 0 0 24px ${skin.accentSoft}` : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transform: `translateX(${interpolate(se, [0, 1], [-28, 0])}px)`,
                    opacity: se,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                    <div
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: 16,
                        backgroundColor: active ? skin.accent : skin.accentSoft,
                        color: active ? skin.accentContrastText : skin.accentBright,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 24,
                        fontWeight: 900,
                        fontFamily: skin.fontMono,
                      }}
                    >
                      {s.num}
                    </div>
                    <div>
                      <div style={{ fontSize: 28, fontWeight: 800, color: skin.textPrimary }}>{s.title}</div>
                      <div style={{ fontSize: 18, color: skin.textSecondary, marginTop: 4 }}>{s.desc}</div>
                    </div>
                  </div>
                  <span
                    style={{
                      padding: '8px 16px',
                      borderRadius: 999,
                      backgroundColor: skin.bg,
                      border: `1px solid ${active ? skin.borderStrong : skin.border}`,
                      color: active ? skin.accentBright : skin.textMuted,
                      fontSize: 15,
                      fontWeight: 700,
                      fontFamily: skin.fontMono,
                    }}
                  >
                    {s.badge}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div
          style={{
            flex: 0.85,
            borderRadius: 26,
            backgroundColor: skin.surface,
            border: `2px solid ${skin.borderStrong}`,
            padding: '36px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: enter,
          }}
        >
          <div>
            <div style={{ fontSize: 14, fontFamily: skin.fontMono, color: skin.accentBright, marginBottom: 10 }}>
              LONG-TERM ASSET
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, color: skin.textPrimary, marginBottom: 24 }}>
              {config.summaryTitle}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {config.summaryPoints.map((pt, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '16px 18px',
                    borderRadius: 14,
                    backgroundColor: skin.bg,
                    border: `1px solid ${skin.border}`,
                    fontSize: 18,
                    color: skin.textSecondary,
                  }}
                >
                  <span style={{ color: skin.accentBright, fontWeight: 900, marginRight: 8 }}>▸</span>
                  {pt}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: '18px 22px',
              borderRadius: 16,
              backgroundColor: skin.accentSoft,
              border: `1px solid ${skin.borderStrong}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 17, fontWeight: 700 }}>复刻稳定性</span>
            <span style={{ fontSize: 32, fontWeight: 900, fontFamily: skin.fontMono, color: skin.accentBright }}>
              100%
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
