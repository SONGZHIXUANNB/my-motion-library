import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'LIVE BUZZ · 全网真实反响实时汇总',
  summaryMetric: '98.6% 正向好评 · 24h 全网刷屏',
  image: '',
  toasts: [
    { id: '01', badge: 'L', author: '设计总监 · Lin', platform: 'DESIGN HUB', text: '这质感完全不像模板做的，直接电影成片标准！', likes: 2840 },
    { id: '02', badge: 'K', author: '科技评测 · Ken', platform: 'TECH DAILY', text: '15 分钟出一条 4K 商业大片，效率直接拉满', likes: 5120 },
    { id: '03', badge: 'M', author: '品牌主理 · Mia', platform: 'BRAND LAB', text: '音效和 3D 运镜严丝合缝，甲方一遍就过稿', likes: 3690 },
    { id: '04', badge: 'V', author: '视频制片 · Leo', platform: 'STUDIO PRO', text: '横竖屏一键切换太香了，团队全员已换装', likes: 4410 },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 162,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeOutBack = (x: number) => {
  const v = clamp01(x);
  const c1 = 1.45;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2);
};

const POSITIONS = [
  { left: 108, top: 176, rotY: 8 },
  { left: 990, top: 224, rotY: -8 },
  { left: 178, top: 536, rotY: 6 },
  { left: 920, top: 590, rotY: -6 },
];

export default function LiveFloatingSocialToast({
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
  const enterP = easeOutCubic(u / 0.14);
  const bgScale = 1.04 + u * 0.07;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: skin.bg, fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {config.image ? (
        <Img
          src={config.image}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: skin.isLight ? 'blur(8px) brightness(1.06)' : 'blur(8px) brightness(0.42) saturate(1.1)',
            opacity: skin.isLight ? 0.30 : 0.92,
            transform: `scale(${bgScale.toFixed(4)})`,
          }}
        />
      ) : (
        <AbsoluteFill style={{ background: skin.bgRadial }} />
      )}

      {/* Top Eyebrow */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          left: 88,
          right: 88,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterP,
          zIndex: 25,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 20px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1px solid ${skin.borderStrong}`,
            fontFamily: skin.fontMono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '0.16em',
            color: skin.accentBright,
          }}
        >
          <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: skin.accent }} />
          {config.eyebrow}
        </div>
        <div
          style={{
            padding: '9px 22px',
            borderRadius: 999,
            backgroundColor: skin.accent,
            color: skin.accentContrastText,
            fontSize: 16,
            fontWeight: 900,
            opacity: easeOutCubic((u - 0.56) / 0.20),
          }}
        >
          {config.summaryMetric}
        </div>
      </div>

      {/* 4 Floating VisionOS Notification Cards */}
      {config.toasts.map((item, idx) => {
        const pos = POSITIONS[idx] || POSITIONS[0];
        const startU = 0.12 + idx * 0.13;
        const popP = easeOutBack((u - startU) / 0.16);
        const opP = easeOutCubic((u - startU) / 0.10);
        const likeP = easeOutCubic((u - startU - 0.06) / 0.28);
        const liveLikes = Math.round(item.likes * (0.4 + 0.6 * likeP));
        const floatY = Math.sin(t * 1.65 + idx * 1.45) * 9;

        return (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              left: pos.left,
              top: pos.top,
              width: 790,
              padding: '26px 32px',
              borderRadius: 24,
              backgroundColor: skin.surfaceGlass,
              border: `1.5px solid ${idx === 1 || idx === 3 ? skin.borderStrong : skin.border}`,
              boxShadow: '0 26px 64px rgba(0,0,0,0.44)',
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              opacity: opP,
              transform: `perspective(1400px) translate3d(0, ${((1 - opP) * 44 + floatY).toFixed(1)}px, 0) rotateY(${pos.rotY}deg) scale(${(0.86 + popP * 0.14).toFixed(4)})`,
              zIndex: 15 + idx,
            }}
          >
            {/* Monogram Avatar Circle */}
            <div
              style={{
                flexShrink: 0,
                width: 68,
                height: 68,
                borderRadius: '50%',
                background: idx % 2 === 0 ? `linear-gradient(135deg, ${skin.accent}, ${skin.accentBright})` : `linear-gradient(135deg, ${skin.secondary}, ${skin.accent})`,
                color: skin.accentContrastText,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: skin.fontMono,
                fontSize: 28,
                fontWeight: 900,
                boxShadow: `0 8px 24px ${skin.accentSoft}`,
              }}
            >
              {item.badge}
            </div>

            {/* Body */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 21, fontWeight: 900, color: skin.textPrimary }}>{item.author}</span>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 12, fontWeight: 800, color: skin.accentBright, backgroundColor: skin.accentSoft, padding: '3px 10px', borderRadius: 999 }}>
                    {item.platform}
                  </span>
                </div>
                <span style={{ fontFamily: skin.fontMono, fontSize: 17, fontWeight: 900, color: skin.accentBright }}>
                  ♥ {liveLikes.toLocaleString()}
                </span>
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: skin.textSecondary, lineHeight: 1.4 }}>
                “{item.text}”
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
