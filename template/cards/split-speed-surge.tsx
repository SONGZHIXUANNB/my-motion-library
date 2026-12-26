import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  hostName: '苏晚晴 · 实测解读',
  hostImage: '',
  eyebrow: 'THROUGHPUT BENCHMARK · 同步实测对比',
  headline: '新一代吞吐量全面超车',
  baseLabel: '传统标准方案',
  baseTarget: 1.0,
  basePct: 32,
  proLabel: 'APEX PRO 旗舰架构',
  proTarget: 3.2,
  proPct: 98,
  surgeBadge: '★ +220% SURGE',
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

export default function SplitSpeedSurge({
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
  const baseP = easeOutCubic((u - 0.14) / 0.34);
  const proP = easeInOutQuart((u - 0.14) / 0.46);
  const badgeP = easeOutCubic((u - 0.54) / 0.18);

  const hostScale = 1.02 + u * 0.065;
  const liveBase = (config.baseTarget * baseP).toFixed(1);
  const livePro = (config.proTarget * proP).toFixed(1);

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        display: 'grid',
        gridTemplateColumns: '40% 60%',
        overflow: 'hidden',
      }}
    >
      {/* LEFT 40% FULL-HEIGHT STUDIO PRESENTER */}
      <div style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#0C1018' }}>
        {config.hostImage ? (
          <Img
            src={config.hostImage}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 20%',
              transform: `scale(${hostScale.toFixed(4)})`,
            }}
          />
        ) : (
          <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 30%, ${skin.surfaceElevated}, ${skin.bg})` }} />
        )}
        <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(6,9,15,0.12) 0%, transparent 48%, rgba(6,9,15,0.88) 100%)' }} />

        <div style={{ position: 'absolute', left: 42, right: 42, bottom: 48, opacity: enterP }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 14px', borderRadius: 999, backgroundColor: 'rgba(10,14,22,0.80)', border: `1px solid ${skin.borderStrong}`, marginBottom: 10 }}>
            {[0, 1, 2, 3].map((b) => (
              <span key={b} style={{ width: 4, height: 6 + Math.abs(Math.sin(t * 7.5 + b * 1.2)) * 13, borderRadius: 99, backgroundColor: skin.accentBright }} />
            ))}
            <span style={{ fontFamily: skin.fontMono, fontSize: 12, fontWeight: 800, color: '#F8FAFC', marginLeft: 6, letterSpacing: '0.1em' }}>LIVE</span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>{config.hostName}</div>
        </div>

        {/* Vertical Luminous Seam */}
        <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 3, background: `linear-gradient(180deg, transparent, ${skin.accentBright}, transparent)`, boxShadow: `0 0 22px ${skin.accentGlow}` }} />
      </div>

      {/* RIGHT 60% SYNCHRONIZED SPEED SURGE ARENA */}
      <div
        style={{
          padding: '72px 84px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 36,
          opacity: enterP,
          transform: `scale(${(0.99 + u * 0.03).toFixed(4)})`,
        }}
      >
        <div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 900, letterSpacing: '0.2em', color: skin.accentBright }}>
            {config.eyebrow}
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, color: skin.textPrimary, marginTop: 10 }}>
            {config.headline}
          </div>
        </div>

        {/* Baseline Card */}
        <div
          style={{
            padding: '32px 36px',
            borderRadius: 22,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.border}`,
            opacity: 1 - badgeP * 0.35,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
            <span style={{ fontSize: 26, fontWeight: 800, color: skin.textSecondary }}>{config.baseLabel}</span>
            <span style={{ fontFamily: skin.fontMono, fontSize: 48, fontWeight: 900, color: skin.textMuted }}>{liveBase}×</span>
          </div>
          <div style={{ height: 18, borderRadius: 999, backgroundColor: skin.bg, overflow: 'hidden', border: `1px solid ${skin.border}` }}>
            <div style={{ width: `${(config.basePct * baseP).toFixed(1)}%`, height: '100%', borderRadius: 999, backgroundColor: skin.textMuted }} />
          </div>
        </div>

        {/* Flagship Pro Surge Card */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            padding: '36px 38px',
            borderRadius: 24,
            backgroundColor: skin.surfaceElevated,
            border: `2px solid ${skin.accent}`,
            boxShadow: `0 28px 72px rgba(0,0,0,0.48), 0 0 42px ${skin.accentSoft}`,
            transform: `translateY(${(Math.sin(t * 1.6) * 4 * badgeP).toFixed(1)}px) scale(${(1 + badgeP * 0.025).toFixed(4)})`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: 30, fontWeight: 900, color: skin.textPrimary }}>{config.proLabel}</div>
              <span
                style={{
                  display: 'inline-block',
                  marginTop: 10,
                  padding: '5px 14px',
                  borderRadius: 999,
                  backgroundColor: skin.accent,
                  color: skin.accentContrastText,
                  fontFamily: skin.fontMono,
                  fontSize: 15,
                  fontWeight: 900,
                  opacity: badgeP,
                }}
              >
                {config.surgeBadge}
              </span>
            </div>
            <span style={{ fontFamily: skin.fontMono, fontSize: 92, fontWeight: 900, color: skin.accentBright, lineHeight: 0.95 }}>
              {livePro}×
            </span>
          </div>
          <div style={{ position: 'relative', height: 22, borderRadius: 999, backgroundColor: skin.bg, overflow: 'hidden', border: `1px solid ${skin.borderStrong}` }}>
            <div
              style={{
                position: 'relative',
                width: `${(config.proPct * proP).toFixed(1)}%`,
                height: '100%',
                borderRadius: 999,
                background: `linear-gradient(90deg, ${skin.accent}, ${skin.accentBright})`,
                boxShadow: `0 0 20px ${skin.accentGlow}`,
              }}
            >
              <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 28, borderRadius: 999, background: 'linear-gradient(90deg, transparent, #FFFFFF)' }} />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
