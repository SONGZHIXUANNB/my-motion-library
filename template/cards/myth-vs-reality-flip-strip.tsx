import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'MYTH VS REALITY · 认知纠偏反转',
  mythTag: '✕ 常见误区',
  mythText: '“高端商业宣传片只能靠重金外包拍半个月”',
  realityTag: '✓ 真实答案',
  realityText: '关系驱动 + 电影声音引擎，1 人半天直出广播级成片',
  realityProof: '实测效率 10× 跃升 · 16:9 / 9:16 同步交付',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 144,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function MythVsRealityFlipStrip({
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
  const strikeP = easeInOutQuart((u - 0.26) / 0.16);
  const recedeP = easeOutCubic((u - 0.34) / 0.18);
  const realP = easeOutCubic((u - 0.40) / 0.22);
  const glintP = clamp01((u - 0.54) / 0.24);
  const glintX = -130 + easeInOutQuart(glintP) * 280;

  const camScale = 0.99 + u * 0.042;
  const floatY = Math.sin(t * 1.4) * 5;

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
      <div
        style={{
          width: 1420,
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
          transform: `scale(${camScale.toFixed(4)})`,
        }}
      >
        {/* Top Eyebrow */}
        <div style={{ textAlign: 'center', opacity: enterP }}>
          <span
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
              fontWeight: 900,
              letterSpacing: '0.2em',
              color: skin.accentBright,
            }}
          >
            {config.eyebrow}
          </span>
        </div>

        {/* UPPER MYTH STRIP (Struck Through & Recedes into Depth) */}
        <div
          style={{
            position: 'relative',
            padding: '44px 56px',
            borderRadius: 24,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${strikeP > 0.2 ? skin.danger : skin.border}`,
            opacity: enterP * (1 - recedeP * 0.56),
            transform: `perspective(1500px) translate3d(0, ${((1 - enterP) * 30 - recedeP * 12).toFixed(1)}px, ${(-recedeP * 70).toFixed(1)}px) rotateX(${(recedeP * 7).toFixed(2)}deg) scale(${(1 - recedeP * 0.06).toFixed(4)})`,
            display: 'flex',
            alignItems: 'center',
            gap: 28,
          }}
        >
          <span
            style={{
              flexShrink: 0,
              padding: '8px 18px',
              borderRadius: 999,
              backgroundColor: 'rgba(239, 68, 68, 0.16)',
              border: `1.5px solid ${skin.danger}`,
              color: skin.danger,
              fontSize: 18,
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            {config.mythTag}
          </span>
          <div style={{ position: 'relative', fontSize: 42, fontWeight: 800, color: skin.textSecondary, lineHeight: 1.3 }}>
            {config.mythText}
            {/* Animated Slash Strike-Through Blade */}
            <div
              style={{
                position: 'absolute',
                left: -12,
                right: -12,
                top: '52%',
                height: 6,
                marginTop: -3,
                borderRadius: 4,
                backgroundColor: skin.danger,
                boxShadow: '0 0 18px rgba(239, 68, 68, 0.72)',
                clipPath: `inset(0 ${((1 - strikeP) * 100).toFixed(1)}% 0 0)`,
              }}
            />
          </div>
        </div>

        {/* LOWER REALITY HERO SLAB (Surges Forward Along Z) */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            padding: '50px 58px',
            borderRadius: 26,
            backgroundColor: skin.surfaceElevated,
            border: `2px solid ${skin.accent}`,
            boxShadow: `0 34px 86px rgba(0,0,0,0.52), 0 0 46px ${skin.accentSoft}`,
            opacity: realP,
            transform: `perspective(1500px) translate3d(0, ${((1 - realP) * 54 + floatY).toFixed(1)}px, ${(realP * 44).toFixed(1)}px) scale(${(0.94 + realP * 0.07).toFixed(4)})`,
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                padding: '9px 22px',
                borderRadius: 999,
                backgroundColor: skin.accent,
                color: skin.accentContrastText,
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: '0.06em',
              }}
            >
              {config.realityTag}
            </span>
            <span style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 800, color: skin.success, letterSpacing: '0.12em' }}>
              ● PROVEN REALITY
            </span>
          </div>

          <div style={{ fontSize: 52, fontWeight: 900, color: skin.textPrimary, lineHeight: 1.24 }}>
            {config.realityText}
          </div>

          <div style={{ fontSize: 22, fontWeight: 800, color: skin.accentBright, borderTop: `1px solid ${skin.border}`, paddingTop: 18 }}>
            ▸ {config.realityProof}
          </div>

          {/* Specular Bezel Glint */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(112deg, transparent 36%, rgba(255,255,255,0.22) 50%, transparent 64%)',
              transform: `translateX(${glintX.toFixed(1)}%)`,
              opacity: glintP > 0 && glintP < 1 ? Math.sin(glintP * Math.PI) * 0.85 : 0,
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
}
