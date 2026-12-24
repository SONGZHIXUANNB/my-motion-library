import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'PROCESS COMPARISON · REAL PRECISION',
  headline: '升级前后一镜实测',
  beforeTag: 'BEFORE · 传统工艺',
  afterTag: 'AFTER · 新一代精密架构',
  beforeMetric: '±0.18 mm',
  afterMetric: '±0.02 mm',
  beforeNote: '边缘挂渣 · 需二次人工打磨',
  afterNote: '镜面零毛刺 · 一次成型直出',
  beforeScore: '38%',
  afterScore: '100%',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 138,
};

function computeSliderPct(frame: number): number {
  if (frame <= 10) return 8;
  if (frame <= 14) {
    return interpolate(frame, [10, 14], [8, 6.2], {
      easing: Easing.out(Easing.quad),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (frame <= 26) {
    return interpolate(frame, [14, 26], [6.2, 76.5], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (frame <= 38) {
    return interpolate(frame, [26, 38], [76.5, 70], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (frame <= 56) return 70;
  if (frame <= 104) {
    return interpolate(frame, [56, 104], [70, 38], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  return 38;
}

export default function BeforeAfterSlider({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const sliderPct = computeSliderPct(frame);
  const prevPct = computeSliderPct(Math.max(0, frame - 1));
  const velocity = Math.abs(sliderPct - prevPct);
  const handleStretch = 1 + Math.min(0.18, velocity * 0.022);
  const enterOp = interpolate(frame, [0, Math.round(fps * 0.22)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const renderSurfaceLayer = (mode: 'before' | 'after') => {
    const isAfter = mode === 'after';
    const panelBg = isAfter
      ? skin.isLight
        ? '#FFFFFF'
        : '#101725'
      : skin.isLight
        ? '#E2E8F0'
        : '#12151C';
    const edgeColor = isAfter ? skin.accent : skin.textMuted;
    const metricColor = isAfter ? skin.accentBright : skin.textMuted;

    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: panelBg,
          backgroundImage: isAfter
            ? `radial-gradient(circle at 72% 38%, ${skin.accentSoft}, transparent 58%), linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`
            : `repeating-linear-gradient(135deg, rgba(148,163,184,0.05) 0 12px, transparent 12px 24px)`,
          backgroundSize: isAfter ? '100% 100%, 48px 48px, 48px 48px' : '100% 100%',
          filter: isAfter ? 'none' : 'saturate(0.28) contrast(0.9)',
          padding: '54px 64px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 18px',
              borderRadius: 999,
              backgroundColor: isAfter ? skin.accentSoft : 'rgba(100,116,139,0.16)',
              border: `1.5px solid ${isAfter ? skin.borderStrong : skin.border}`,
              color: isAfter ? skin.accentBright : skin.textMuted,
              fontFamily: skin.fontMono,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.06em',
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                backgroundColor: isAfter ? skin.accent : skin.textMuted,
              }}
            />
            {isAfter ? config.afterTag : config.beforeTag}
          </div>
          <div
            style={{
              fontFamily: skin.fontMono,
              fontSize: 18,
              fontWeight: 700,
              color: isAfter ? skin.success : skin.textMuted,
            }}
          >
            {isAfter ? 'PASS · GRADE A+' : 'LEGACY · REWORK REQ.'}
          </div>
        </div>

        {/* Center precision visual + metric */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 1fr',
            gap: 48,
            alignItems: 'center',
            marginTop: 12,
          }}
        >
          {/* Left: Precision edge cross-section blueprint */}
          <div
            style={{
              height: 360,
              borderRadius: 20,
              border: `1.5px solid ${isAfter ? skin.borderStrong : skin.border}`,
              backgroundColor: skin.isLight
                ? isAfter
                  ? '#F8FAFC'
                  : '#CBD5E1'
                : isAfter
                  ? '#0B101B'
                  : '#0D1016',
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                fontFamily: skin.fontMono,
                fontSize: 15,
                color: skin.textMuted,
                letterSpacing: '0.08em',
              }}
            >
              SURFACE PROFILE · 100× MACRO SCAN
            </div>
            <svg viewBox="0 0 520 170" style={{ width: '100%', height: 190 }}>
              <line x1="0" y1="85" x2="520" y2="85" stroke={skin.border} strokeDasharray="6 6" strokeWidth="1.5" />
              {isAfter ? (
                <>
                  <path
                    d="M 10 85 L 510 85"
                    fill="none"
                    stroke={edgeColor}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <rect x="10" y="88" width="500" height="58" rx="6" fill={skin.accentSoft} />
                  {[90, 190, 290, 390, 470].map((cx) => (
                    <circle key={cx} cx={cx} cy="85" r="5" fill={skin.accentBright} />
                  ))}
                </>
              ) : (
                <>
                  <path
                    d="M 10 85 L 42 74 L 70 98 L 104 68 L 140 104 L 178 72 L 214 97 L 250 66 L 288 106 L 326 75 L 364 101 L 402 69 L 444 96 L 478 77 L 510 89"
                    fill="none"
                    stroke={edgeColor}
                    strokeWidth="5"
                    strokeLinejoin="round"
                  />
                  <rect x="10" y="102" width="500" height="44" rx="6" fill="rgba(100,116,139,0.18)" />
                </>
              )}
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 22, fontWeight: 700, color: isAfter ? skin.textPrimary : skin.textMuted }}>
                {isAfter ? config.afterNote : config.beforeNote}
              </span>
              <span
                style={{
                  fontFamily: skin.fontMono,
                  fontSize: 22,
                  fontWeight: 900,
                  color: isAfter ? skin.accentBright : skin.textMuted,
                }}
              >
                {isAfter ? config.afterScore : config.beforeScore}
              </span>
            </div>
          </div>

          {/* Right: Core numeric readout */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                fontFamily: skin.fontMono,
                fontSize: 17,
                color: skin.textMuted,
                letterSpacing: '0.1em',
              }}
            >
              TOLERANCE READOUT
            </div>
            <div
              style={{
                fontSize: 112,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 1.0,
                color: metricColor,
                fontFamily: skin.fontMono,
              }}
            >
              {isAfter ? config.afterMetric : config.beforeMetric}
            </div>
            <div
              style={{
                height: 12,
                borderRadius: 999,
                backgroundColor: 'rgba(148,163,184,0.16)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: isAfter ? '96%' : '38%',
                  height: '100%',
                  borderRadius: 999,
                  backgroundColor: isAfter ? skin.accent : skin.textMuted,
                }}
              />
            </div>
            <div style={{ fontSize: 24, color: isAfter ? skin.textSecondary : skin.textMuted, fontWeight: 600 }}>
              {isAfter ? '稳定性 +260% · 直接交付装配' : '公差漂移明显 · 良率受限'}
            </div>
          </div>
        </div>

        {/* Bottom ruler bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: skin.fontMono,
            fontSize: 15,
            color: skin.textMuted,
            borderTop: `1px solid ${skin.border}`,
            paddingTop: 18,
          }}
        >
          <span>00 mm</span>
          <span>25 mm</span>
          <span>50 mm</span>
          <span>75 mm</span>
          <span>100 mm</span>
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        padding: '64px 104px',
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
        opacity: enterOp,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div
            style={{
              fontFamily: skin.fontMono,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: skin.accentBright,
              marginBottom: 8,
            }}
          >
            {config.eyebrow}
          </div>
          <div style={{ fontSize: 50, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.02em' }}>
            {config.headline}
          </div>
        </div>
        <div
          style={{
            fontFamily: skin.fontMono,
            fontSize: 20,
            fontWeight: 700,
            color: skin.textSecondary,
            padding: '10px 18px',
            borderRadius: 12,
            backgroundColor: skin.surface,
            border: `1px solid ${skin.border}`,
          }}
        >
          SPLIT {sliderPct.toFixed(0)}%
        </div>
      </div>

      {/* Main Comparison Frame */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          borderRadius: 28,
          overflow: 'hidden',
          border: `2px solid ${skin.borderStrong}`,
          boxShadow: '0 28px 80px rgba(0, 0, 0, 0.36)',
        }}
      >
        {/* Base BEFORE layer */}
        {renderSurfaceLayer('before')}

        {/* Clipped AFTER layer */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            clipPath: `inset(0 ${(100 - sliderPct).toFixed(3)}% 0 0)`,
          }}
        >
          {renderSurfaceLayer('after')}
        </div>

        {/* Divider bar & velocity-stretched knob */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sliderPct}%`,
            width: 4,
            marginLeft: -2,
            backgroundColor: skin.accentBright,
            boxShadow: `0 0 24px ${skin.accentGlow}`,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 72,
              height: 72,
              borderRadius: '50%',
              backgroundColor: skin.accent,
              color: skin.accentContrastText,
              border: '4px solid #FFFFFF',
              boxShadow: `0 12px 32px rgba(0,0,0,0.45), 0 0 24px ${skin.accentGlow}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: skin.fontMono,
              fontSize: 24,
              fontWeight: 900,
              transform: `translate(-50%, -50%) scaleX(${handleStretch.toFixed(3)})`,
            }}
          >
            ◀▶
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
