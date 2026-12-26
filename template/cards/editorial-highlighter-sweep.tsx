import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  publication: 'GLOBAL INSIGHT REPORT // 2026 Q4',
  articleTitle: '新一代商业视频制作范式深度调研',
  leadText: '行业实测数据显示，采用自动化关系驱动与电影级声音引擎的团队，',
  highlightPhrase: '单条商业大片交付周期压缩至传统流程的 1/10',
  midText: '，且综合成片过稿率提升至 ',
  circleMetric: '3.8×',
  tailText: '，彻底重构内容生产 ROI。',
  calloutTitle: '核心结论',
  calloutNote: '10× 交付提速 · 3.8× 过稿跃升',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 168,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function EditorialHighlighterSweep({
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
  const enterP = easeOutCubic(u / 0.16);
  const hlP = easeInOutQuart((u - 0.20) / 0.24);
  const circleP = easeInOutQuart((u - 0.44) / 0.20);
  const noteP = easeOutCubic((u - 0.56) / 0.18);

  // Living 3D camera push & subtle straightening breath
  const camScale = 0.96 + u * 0.08;
  const rotX = 5.5 - u * 3.5;
  const rotY = -4.5 + u * 3.2 + Math.sin(t * 0.8) * 0.8;
  const floatY = Math.sin(t * 1.2) * 5;

  const paperBg = skin.isLight ? '#FFFFFF' : '#131824';
  const hlBg = skin.isLight ? 'rgba(37, 99, 235, 0.18)' : skin.accentSoft;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* 3D Editorial Paper Sheet */}
      <div
        style={{
          position: 'relative',
          width: 1380,
          padding: '62px 76px 68px',
          borderRadius: 26,
          backgroundColor: paperBg,
          border: `1.5px solid ${skin.borderStrong}`,
          boxShadow: `0 38px 96px rgba(0,0,0,0.46), 0 0 36px ${skin.accentSoft}`,
          opacity: enterP,
          transform: `perspective(1600px) translate3d(0, ${((1 - enterP) * 40 + floatY).toFixed(1)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${camScale.toFixed(4)})`,
        }}
      >
        {/* Magazine Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: 22,
            borderBottom: `2px solid ${skin.border}`,
            marginBottom: 34,
          }}
        >
          <span style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 900, letterSpacing: '0.2em', color: skin.accentBright }}>
            {config.publication}
          </span>
          <span style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 700, color: skin.textMuted }}>
            PAGE 04 · VERIFIED EXCERPT
          </span>
        </div>

        {/* Article Title */}
        <div style={{ fontSize: 44, fontWeight: 900, color: skin.textPrimary, marginBottom: 32, letterSpacing: '-0.01em' }}>
          {config.articleTitle}
        </div>

        {/* Editorial Body Paragraph with Live Highlighter Sweep + Hand-Drawn Circle */}
        <div style={{ fontSize: 38, fontWeight: 700, color: skin.textSecondary, lineHeight: 1.72 }}>
          <span>{config.leadText}</span>
          <span style={{ position: 'relative', display: 'inline', padding: '4px 10px', color: skin.textPrimary, fontWeight: 900 }}>
            <span
              style={{
                position: 'absolute',
                inset: '2px 0',
                borderRadius: 8,
                backgroundColor: hlBg,
                borderBottom: `4px solid ${skin.accent}`,
                clipPath: `inset(0 ${((1 - hlP) * 100).toFixed(1)}% 0 0)`,
                zIndex: 0,
              }}
            />
            <span style={{ position: 'relative', zIndex: 1 }}>{config.highlightPhrase}</span>
          </span>
          <span>{config.midText}</span>
          <span style={{ position: 'relative', display: 'inline-block', padding: '0 18px', fontFamily: skin.fontMono, fontSize: 52, fontWeight: 900, color: skin.accentBright }}>
            {config.circleMetric}
            <svg
              viewBox="0 0 180 96"
              style={{ position: 'absolute', left: -12, top: -12, width: 'calc(100% + 24px)', height: 'calc(100% + 24px)', overflow: 'visible', pointerEvents: 'none' }}
            >
              <path
                d="M 22 24 C 58 2, 148 4, 166 42 C 180 74, 128 94, 68 90 C 12 86, 2 52, 32 18"
                fill="none"
                stroke={skin.accent}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="480"
                strokeDashoffset={(480 * (1 - circleP)).toFixed(1)}
              />
            </svg>
          </span>
          <span>{config.tailText}</span>
        </div>

        {/* Floating Editorial Takeaway Stamp Note */}
        <div
          style={{
            marginTop: 42,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 18,
            padding: '16px 28px',
            borderRadius: 16,
            backgroundColor: skin.surfaceElevated,
            border: `1.5px solid ${skin.accent}`,
            boxShadow: `0 16px 40px rgba(0,0,0,0.34), 0 0 24px ${skin.accentSoft}`,
            opacity: noteP,
            transform: `translate3d(${((1 - noteP) * 28).toFixed(1)}px, 0, 0)`,
          }}
        >
          <span
            style={{
              padding: '5px 14px',
              borderRadius: 999,
              backgroundColor: skin.accent,
              color: skin.accentContrastText,
              fontSize: 15,
              fontWeight: 900,
            }}
          >
            {config.calloutTitle}
          </span>
          <span style={{ fontSize: 22, fontWeight: 900, color: skin.textPrimary }}>{config.calloutNote}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}
