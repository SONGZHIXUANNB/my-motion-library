import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  stepTag: 'HOW TO USE · 4 STEPS',
  headline: '对话框里说一句话 · 精准调用动效卡',
  steps: ['选皮肤包', '装进智能体', '点名调用', '导出 MP4'],
  activeStep: 2,
  promptText: '用深橙风格，「A/B 耗时评测板」对比 "从零写" 和 "用动效卡"',
  lockedTokens: ['深橙风格', 'A/B 耗时评测板', '双引号锁字'],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 108,
};

export default function ScreenDemoHud({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 155 } });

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
      <div
        style={{
          display: 'flex',
          gap: 28,
          height: '100%',
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [20, 0])}px)`,
        }}
      >
        <div
          style={{
            width: 280,
            borderRadius: 24,
            backgroundColor: skin.surface,
            border: `1.5px solid ${skin.border}`,
            padding: '28px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 13, fontFamily: skin.fontMono, color: skin.accentBright, marginBottom: 8 }}>
            {config.stepTag}
          </div>
          {config.steps.map((s, idx) => {
            const active = idx === config.activeStep;
            return (
              <div
                key={idx}
                style={{
                  padding: '16px 16px',
                  borderRadius: 14,
                  backgroundColor: active ? skin.accentSoft : 'transparent',
                  border: `1.5px solid ${active ? skin.accent : skin.border}`,
                  color: active ? skin.textPrimary : skin.textMuted,
                  fontSize: 20,
                  fontWeight: active ? 800 : 600,
                }}
              >
                0{idx + 1} · {s}
              </div>
            );
          })}
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 26,
            backgroundColor: skin.surface,
            border: `2px solid ${skin.borderStrong}`,
            boxShadow: `0 26px 70px rgba(0,0,0,0.48), 0 0 36px ${skin.accentSoft}`,
            padding: '34px 40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 34, fontWeight: 900, color: skin.textPrimary }}>{config.headline}</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: skin.danger }} />
              <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: skin.accent }} />
              <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: skin.success }} />
            </div>
          </div>

          <div
            style={{
              flex: 1,
              marginTop: 22,
              borderRadius: 20,
              backgroundColor: skin.bg,
              border: `1.5px solid ${skin.border}`,
              padding: '32px 36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontFamily: skin.fontMono, color: skin.textMuted, marginBottom: 14 }}>
                AGENT PROMPT INPUT · 只填内容与引号词
              </div>
              <div
                style={{
                  padding: '26px 30px',
                  borderRadius: 16,
                  backgroundColor: skin.surfaceElevated,
                  border: `1.5px solid ${skin.borderStrong}`,
                  fontSize: 28,
                  fontWeight: 700,
                  color: skin.textPrimary,
                  lineHeight: 1.5,
                }}
              >
                {config.promptText}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 14, fontFamily: skin.fontMono, color: skin.accentBright, marginBottom: 12 }}>
                LOCKED PARAMETERS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                {config.lockedTokens.map((tok, i) => {
                  const tp = spring({ frame: Math.max(0, frame - 16 - i * 6), fps, config: { damping: 14, stiffness: 190 } });
                  return (
                    <span
                      key={i}
                      style={{
                        padding: '10px 20px',
                        borderRadius: 12,
                        backgroundColor: skin.accentSoft,
                        border: `1.5px solid ${skin.accent}`,
                        color: skin.accentBright,
                        fontSize: 20,
                        fontWeight: 800,
                        transform: `scale(${interpolate(tp, [0, 1], [0.85, 1])})`,
                        opacity: tp,
                      }}
                    >
                      “{tok}”
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
