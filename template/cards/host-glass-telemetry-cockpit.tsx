import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  cockpitTag: 'SPATIAL HUD · 实时全息数据驾驶舱',
  leftTitle: '核心性能增长曲线',
  leftValuePrefix: '+',
  leftValueNum: 248,
  leftValueSuffix: '%',
  leftCaption: '跨代际吞吐量连续实测',
  rightTitle: '系统综合准确率',
  rightPercent: 99.4,
  rightStats: [
    { label: '实时帧率锁定', val: '60.0 FPS' },
    { label: '渲染延迟', val: '4.2 ms' },
    { label: '响度母带基准', val: '-15.4 LUFS' },
  ],
  hostCutoutImage: '',
  studioBackdropImage: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 192,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

export default function HostGlassTelemetryCockpit({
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
  const dataP = easeOutCubic((u - 0.16) / 0.44);

  // Subtle living cockpit parallax sway + continuous Ken Burns push
  const swayY = Math.sin(t * 1.1) * 2.2;
  const hostScale = 1.0 + u * 0.05;
  const hostFloatY = Math.sin(t * 1.15) * 4;

  // Curve drawing (strokeDashoffset) + live synchronized numeric readout
  const curveLen = 460;
  const curveDashOffset = curveLen * (1 - dataP);
  const liveLeftNum = Math.round(config.leftValueNum * dataP);

  // Radial gauge ring math
  const ringR = 72;
  const ringCirc = 2 * Math.PI * ringR;
  const ringOffset = ringCirc * (1 - (config.rightPercent / 100) * dataP);
  const liveRightPct = (config.rightPercent * dataP).toFixed(1);

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Soft Blurred Studio Environment Backdrop */}
      {config.studioBackdropImage && (
        <Img
          src={config.studioBackdropImage}
          style={{
            position: 'absolute',
            inset: -32,
            width: 'calc(100% + 64px)',
            height: 'calc(100% + 64px)',
            objectFit: 'cover',
            filter: skin.isLight ? 'blur(18px) brightness(1.06)' : 'blur(18px) brightness(0.32) saturate(1.1)',
            opacity: skin.isLight ? 0.24 : 0.85,
            transform: `scale(${(1.05 + u * 0.06).toFixed(4)})`,
          }}
        />
      )}
      <AbsoluteFill
        style={{
          backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 64px 64px, 64px 64px',
          opacity: 0.62,
        }}
      />

      {/* Top Spatial HUD Status Strip */}
      <div
        style={{
          position: 'absolute',
          top: 38,
          left: 72,
          right: 72,
          zIndex: 30,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterP,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1px solid ${skin.borderStrong}`,
            fontFamily: skin.fontMono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.16em',
            color: skin.accentBright,
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: skin.accent }} />
          {config.cockpitTag}
        </div>
        <div
          style={{
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1px solid ${skin.border}`,
            fontFamily: skin.fontMono,
            fontSize: 14,
            fontWeight: 800,
            color: skin.textSecondary,
            letterSpacing: '0.14em',
          }}
        >
          TC 00:0{Math.floor(t)}:{String(Math.floor((t % 1) * 30)).padStart(2, '0')} // LIVE TELEMETRY
        </div>
      </div>

      {/* CENTER PRESENTER (Mid-Foreground Plane z=12 — Completely Unobstructed Face!) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -20,
          width: 660,
          height: 880,
          marginLeft: -330,
          zIndex: 12,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: enterP,
          transform: `translate3d(0, ${hostFloatY.toFixed(1)}px, 0) scale(${hostScale.toFixed(4)})`,
          transformOrigin: '50% 100%',
        }}
      >
        {config.hostCutoutImage ? (
          <Img
            src={config.hostCutoutImage}
            style={{
              height: '100%',
              width: 'auto',
              objectFit: 'contain',
              filter: `drop-shadow(0 20px 44px rgba(0,0,0,0.65)) drop-shadow(0 0 26px ${skin.accentSoft})`,
            }}
          />
        ) : (
          <svg viewBox="0 0 420 560" style={{ height: '94%', width: 'auto' }}>
            <ellipse cx="210" cy="148" rx="64" ry="78" fill="#334155" stroke={skin.accent} strokeWidth="2.5" />
            <path d="M 54 560 C 60 360, 110 264, 210 264 C 310 264, 360 360, 366 560 Z" fill="#1E293B" stroke={skin.accent} strokeWidth="2.5" />
          </svg>
        )}
      </div>

      {/* LEFT CURVED TELEMETRY WING (Growth Curve & Live KPI) */}
      <div
        style={{
          position: 'absolute',
          left: 62,
          top: 152,
          width: 530,
          height: 580,
          zIndex: 22,
          borderRadius: 24,
          padding: '28px 30px',
          backgroundColor: skin.surfaceGlass,
          border: `1.5px solid ${skin.borderStrong}`,
          boxShadow: `0 28px 68px rgba(0,0,0,0.45), 0 0 30px ${skin.accentSoft}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: enterP,
          transform: `perspective(1400px) translate3d(${((1 - enterP) * -70).toFixed(1)}px, ${(Math.sin(t * 1.4) * 6).toFixed(1)}px, 0) rotateY(${(20 + swayY).toFixed(2)}deg)`,
        }}
      >
        <div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 800, letterSpacing: '0.16em', color: skin.accentBright }}>
            MODULE 01 // GROWTH CURVE
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: skin.textPrimary, marginTop: 6 }}>{config.leftTitle}</div>
        </div>

        <div style={{ fontFamily: skin.fontMono, fontSize: 88, fontWeight: 900, lineHeight: 1.0, color: skin.accentBright, letterSpacing: '-0.03em' }}>
          {config.leftValuePrefix}
          {liveLeftNum}
          {config.leftValueSuffix}
        </div>

        {/* Live Animated Bezier Growth Chart */}
        <svg viewBox="0 0 420 180" style={{ width: '100%', height: 185, overflow: 'visible' }}>
          <defs>
            <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={skin.accent} stopOpacity="0.35" />
              <stop offset="100%" stopColor={skin.accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[40, 90, 140].map((gy) => (
            <line key={gy} x1="0" y1={gy} x2="420" y2={gy} stroke={skin.border} strokeDasharray="4 6" strokeWidth="1.2" />
          ))}
          <path
            d="M 8 156 C 85 152, 130 132, 195 108 C 260 84, 325 48, 410 18 L 410 166 L 8 166 Z"
            fill="url(#areaG)"
            opacity={dataP}
          />
          <path
            d="M 8 156 C 85 152, 130 132, 195 108 C 260 84, 325 48, 410 18"
            fill="none"
            stroke={skin.accentBright}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={curveLen}
            strokeDashoffset={curveDashOffset.toFixed(1)}
          />
          <circle cx="410" cy="18" r="8" fill="#FFFFFF" opacity={dataP > 0.9 ? 1 : 0} />
        </svg>

        <div style={{ fontSize: 17, color: skin.textSecondary, borderTop: `1px solid ${skin.border}`, paddingTop: 14 }}>
          {config.leftCaption}
        </div>
      </div>

      {/* RIGHT CURVED TELEMETRY WING (Radial Ring Gauge + Live Metrics) */}
      <div
        style={{
          position: 'absolute',
          right: 62,
          top: 152,
          width: 530,
          height: 580,
          zIndex: 22,
          borderRadius: 24,
          padding: '28px 30px',
          backgroundColor: skin.surfaceGlass,
          border: `1.5px solid ${skin.borderStrong}`,
          boxShadow: `0 28px 68px rgba(0,0,0,0.45), 0 0 30px ${skin.accentSoft}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: enterP,
          transform: `perspective(1400px) translate3d(${((1 - enterP) * 70).toFixed(1)}px, ${(Math.sin(t * 1.4 + 1.6) * 6).toFixed(1)}px, 0) rotateY(${(-20 + swayY).toFixed(2)}deg)`,
        }}
      >
        <div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 800, letterSpacing: '0.16em', color: skin.secondary }}>
            MODULE 02 // PRECISION MATRIX
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: skin.textPrimary, marginTop: 6 }}>{config.rightTitle}</div>
        </div>

        {/* Animated Radial Gauge */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', height: 190 }}>
          <svg width="184" height="184" viewBox="0 0 184 184">
            <circle cx="92" cy="92" r={ringR} fill="none" stroke={skin.border} strokeWidth="14" />
            <circle
              cx="92"
              cy="92"
              r={ringR}
              fill="none"
              stroke={skin.accentBright}
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={ringCirc}
              strokeDashoffset={ringOffset.toFixed(1)}
              transform="rotate(-90 92 92)"
            />
          </svg>
          <div style={{ position: 'absolute', textAlign: 'center' }}>
            <div style={{ fontFamily: skin.fontMono, fontSize: 40, fontWeight: 900, color: skin.textPrimary }}>
              {liveRightPct}%
            </div>
            <div style={{ fontFamily: skin.fontMono, fontSize: 12, fontWeight: 800, color: skin.accentBright, letterSpacing: '0.12em' }}>
              VERIFIED
            </div>
          </div>
        </div>

        {/* 3 Staggered Status Readouts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {config.rightStats.map((st, si) => {
            const sp = easeOutCubic((u - 0.30 - si * 0.08) / 0.20);
            return (
              <div
                key={st.label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 16px',
                  borderRadius: 12,
                  backgroundColor: skin.bg,
                  border: `1px solid ${skin.border}`,
                  opacity: sp,
                  transform: `translateY(${((1 - sp) * 10).toFixed(1)}px)`,
                }}
              >
                <span style={{ fontSize: 17, fontWeight: 700, color: skin.textSecondary }}>{st.label}</span>
                <span style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 900, color: skin.accentBright }}>{st.val}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* LOWER CURVED FLOATING AUDIO SPECTRUM & SCRUBBER DOCK */}
      <div
        style={{
          position: 'absolute',
          left: 240,
          right: 240,
          bottom: 42,
          height: 112,
          zIndex: 26,
          borderRadius: 20,
          padding: '0 34px',
          backgroundColor: 'rgba(10, 14, 22, 0.84)',
          border: `1.5px solid ${skin.borderStrong}`,
          boxShadow: '0 22px 54px rgba(0,0,0,0.52)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 28,
          opacity: enterP,
          transform: `translateY(${((1 - enterP) * 30).toFixed(1)}px)`,
        }}
      >
        <div style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 900, letterSpacing: '0.16em', color: skin.accentBright, whiteSpace: 'nowrap' }}>
          ● LIVE VOICE SPECTRUM
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, height: 52 }}>
          {Array.from({ length: 24 }).map((_, bi) => {
            const h = 10 + Math.abs(Math.sin(t * 6.5 + bi * 0.55) * Math.cos(t * 2.4 + bi * 0.3)) * 38;
            return (
              <span
                key={bi}
                style={{
                  width: 6,
                  height: h,
                  borderRadius: 99,
                  background: bi % 3 === 0 ? skin.accentBright : skin.secondary,
                  opacity: 0.85,
                }}
              />
            );
          })}
        </div>
        <div style={{ width: 220, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: skin.fontMono, fontSize: 12, fontWeight: 800, color: '#CBD5E1' }}>
            <span>SYNC PROGRESS</span>
            <span>{Math.round(u * 100)}%</span>
          </div>
          <div style={{ height: 6, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.14)', overflow: 'hidden' }}>
            <div style={{ width: `${(u * 100).toFixed(1)}%`, height: '100%', backgroundColor: skin.accentBright }} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
