import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'INTERACTIVE MAPPING · LIVE CONTROL',
  headline: '动一个参数，画面如何毫秒级联动响应',
  knobLabel: '主控增益 · EXPOSURE',
  sliderALabel: '景深虚化',
  sliderBLabel: '色彩暖度',
  previewTitle: 'LIVE VIEWFINDER · 实时映射输出',
  lockBadge: '✓ 黄金映射区间已锁定',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 144,
};

export default function InteractiveParamMapping({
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
  const panelIn = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 135 } });

  // Two-stage smooth parameter turn: 0.18 -> 0.56 (f16..60) -> 0.88 (f64..108)
  const p1 = interpolate(frame, [16, 60], [0.18, 0.56], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const p2 = interpolate(frame, [64, 108], [0, 0.32], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const val = p1 + p2; // 0.18 -> 0.88

  const knobDeg = -135 + val * 270;
  const fStop = (1.4 + (1 - val) * 6.6).toFixed(1);
  const kelvin = Math.round(3600 + val * 2600);
  const frameNum = Math.round(1 + val * 289);
  const locked = frame >= 108;
  const lockPop = spring({ frame: Math.max(0, frame - 108), fps, config: { damping: 14, stiffness: 170 } });

  // Live reactive spectrum bars driven by val
  const bars = Array.from({ length: 18 }, (_, i) => {
    const center = 4 + val * 10;
    const dist = Math.abs(i - center);
    const h = Math.max(14, Math.round(115 * Math.exp(-(dist * dist) / 14) + Math.sin(i * 1.4 + val * 6) * 14));
    return h;
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        padding: '58px 104px 60px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ opacity: headIn, marginBottom: 32 }}>
        <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, letterSpacing: '0.16em', color: skin.accentBright, marginBottom: 10 }}>
          {config.eyebrow}
        </div>
        <div style={{ fontSize: 54, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.02em' }}>
          {config.headline}
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', gap: 48, alignItems: 'stretch', position: 'relative' }}>
        {/* Left Controller Deck */}
        <div
          style={{
            flex: '0 0 600px',
            padding: '34px 38px',
            borderRadius: 26,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.borderStrong}`,
            boxShadow: '0 22px 54px rgba(0,0,0,0.32)',
            transform: `perspective(1200px) rotateY(4deg) translateY(${(1 - panelIn) * 28}px)`,
            opacity: panelIn,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 900, color: skin.accentBright }}>
            {config.knobLabel}
          </div>

          {/* Rotary Dial SVG */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', height: 270 }}>
            <svg viewBox="0 0 280 280" style={{ width: 260, height: 260 }}>
              <circle cx="140" cy="140" r="112" fill="none" stroke={skin.border} strokeWidth="10" strokeDasharray="528 704" transform="rotate(135 140 140)" strokeLinecap="round" />
              <circle
                cx="140"
                cy="140"
                r="112"
                fill="none"
                stroke={skin.accentBright}
                strokeWidth="10"
                strokeDasharray={`${(val * 528).toFixed(1)} 704`}
                transform="rotate(135 140 140)"
                strokeLinecap="round"
              />
              <circle cx="140" cy="140" r="82" fill={skin.surfaceElevated} stroke={skin.borderStrong} strokeWidth="2.5" />
              <g transform={`rotate(${knobDeg.toFixed(1)} 140 140)`}>
                <line x1="140" y1="74" x2="140" y2="108" stroke={skin.accentBright} strokeWidth="7" strokeLinecap="round" />
                <circle cx="140" cy="74" r="6" fill="#FFFFFF" />
              </g>
              <text x="140" y="152" textAnchor="middle" fill={skin.textPrimary} fontSize="34" fontWeight="900" fontFamily={skin.fontMono}>
                {Math.round(val * 100)}%
              </text>
            </svg>
          </div>

          {/* Synchronized Sliders */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {[
              { label: config.sliderALabel, pct: val * 100, text: `f/${fStop}` },
              { label: config.sliderBLabel, pct: (0.2 + val * 0.72) * 100, text: `${kelvin}K` },
            ].map((s) => (
              <div key={s.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 20, fontWeight: 700, color: skin.textSecondary }}>{s.label}</span>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 20, fontWeight: 900, color: skin.accentBright }}>{s.text}</span>
                </div>
                <div style={{ height: 12, borderRadius: 999, backgroundColor: skin.gridLine, position: 'relative', border: `1px solid ${skin.border}` }}>
                  <div style={{ width: `${s.pct.toFixed(1)}%`, height: '100%', borderRadius: 999, backgroundColor: skin.accentBright }} />
                  <div
                    style={{
                      position: 'absolute',
                      left: `${s.pct.toFixed(1)}%`,
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: 24,
                      height: 24,
                      borderRadius: 999,
                      backgroundColor: '#FFFFFF',
                      border: `4px solid ${skin.accent}`,
                      boxShadow: `0 0 14px ${skin.accentGlow}`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center Signal Pulse Connector */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 44 }}>
          <div
            style={{
              width: 44,
              height: 4,
              borderRadius: 4,
              background: `linear-gradient(90deg, ${skin.accent}, ${skin.secondary})`,
              boxShadow: `0 0 16px ${skin.accentGlow}`,
            }}
          />
        </div>

        {/* Right Live Output Viewfinder */}
        <div
          style={{
            flex: 1,
            padding: '34px 40px',
            borderRadius: 26,
            backgroundColor: locked ? skin.surfaceElevated : skin.surfaceGlass,
            border: `2px solid ${locked ? skin.accentBright : skin.border}`,
            boxShadow: locked
              ? `0 26px 64px rgba(0,0,0,0.42), 0 0 34px ${skin.accentGlow}`
              : '0 22px 54px rgba(0,0,0,0.32)',
            transform: `perspective(1200px) rotateY(-4deg) translateY(${(1 - panelIn) * 28}px)`,
            opacity: panelIn,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 900, color: skin.secondary }}>
              {config.previewTitle}
            </span>
            <span
              style={{
                fontFamily: skin.fontMono,
                fontSize: 20,
                fontWeight: 900,
                color: skin.accentBright,
                padding: '6px 14px',
                borderRadius: 10,
                backgroundColor: skin.accentSoft,
              }}
            >
              FRAME #{String(frameNum).padStart(3, '0')}
            </span>
          </div>

          {/* Reactive Optical Lens Ring */}
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <svg viewBox="0 0 420 300" style={{ width: 420, height: 290 }}>
              <circle cx="210" cy="150" r={60 + val * 68} fill={skin.accentSoft} stroke={skin.accentBright} strokeWidth="3" opacity="0.6" />
              <circle cx="210" cy="150" r={38 + val * 44} fill="none" stroke={skin.secondary} strokeWidth="2.5" strokeDasharray="10 8" transform={`rotate(${(val * 160).toFixed(1)} 210 150)`} />
              <circle cx="210" cy="150" r={22 + val * 22} fill={skin.accent} opacity="0.9" />
              <line x1="120" y1="150" x2="300" y2="150" stroke={skin.borderStrong} strokeWidth="1.5" />
              <line x1="210" y1="60" x2="210" y2="240" stroke={skin.borderStrong} strokeWidth="1.5" />
            </svg>
            {locked && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 12,
                  padding: '10px 24px',
                  borderRadius: 999,
                  backgroundColor: skin.accent,
                  color: skin.accentContrastText,
                  fontSize: 20,
                  fontWeight: 900,
                  transform: `scale(${lockPop})`,
                  boxShadow: `0 12px 28px ${skin.accentGlow}`,
                }}
              >
                {config.lockBadge}
              </div>
            )}
          </div>

          {/* Live Reactive Histogram Bars */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: 128, gap: 8, paddingTop: 12, borderTop: `1px solid ${skin.border}` }}>
            {bars.map((h, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: h,
                  borderRadius: '6px 6px 2px 2px',
                  background: i > 10 ? skin.accentBright : skin.secondary,
                  opacity: 0.45 + (h / 130) * 0.55,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
