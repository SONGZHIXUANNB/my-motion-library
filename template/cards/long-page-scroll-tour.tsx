import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  url: 'app.workspace.ai/studio',
  heroTitle: 'Automate Every Creative Flow',
  heroSub: '统一创意工作台 · 实时协作、版本追踪与一键发布',
  featureTitle: '智能工作流引擎',
  highlightCard: 'Auto-Sync Pipeline',
  highlightMetric: '3.8× FASTER',
  screenshotSrc: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 156,
};

export default function LongPageScrollTour({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const enter = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Scroll smoothly from hero top (0) -> feature deck (-440px) over f26..f62
  const scrollP = interpolate(frame, [26, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const scrollY = -440 * scrollP;

  // Camera subtle 3D orbit + push onto highlighted module
  const rotY = interpolate(scrollP, [0, 1], [-6, 3.5]);
  const pushIn = interpolate(frame, [82, 112], [1, 1.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const pushShiftY = interpolate(frame, [82, 112], [0, -32], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Cursor flight f60..f80 -> click at f82 -> ripple f82..f98
  const cursorP = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const cursorOp = interpolate(frame, [56, 64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const curX = interpolate(cursorP, [0, 1], [1160, 748]);
  const curY = interpolate(cursorP, [0, 1], [670, 456]) - Math.sin(cursorP * Math.PI) * 70;
  const clickPress = interpolate(frame, [80, 83, 87], [1, 0.84, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isClicked = frame >= 83;
  const activePop = spring({
    frame: Math.max(0, frame - 83),
    fps,
    config: { damping: 14, stiffness: 200 },
  });
  const ripple = interpolate(frame, [82, 98], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: 1800,
        overflow: 'hidden',
      }}
    >
      {/* Floating 3D Tilted Browser Frame */}
      <div
        style={{
          width: 1480,
          height: 860,
          borderRadius: 24,
          overflow: 'hidden',
          backgroundColor: skin.surface,
          border: `1.5px solid ${skin.borderStrong}`,
          boxShadow: '0 40px 110px rgba(0,0,0,0.48)',
          opacity: enter,
          transform: `translateY(${((1 - enter) * 44 + pushShiftY).toFixed(1)}px) rotateX(${(6.5 - scrollP * 3).toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${pushIn.toFixed(4)})`,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        {/* Browser Chrome Bar */}
        <div
          style={{
            height: 62,
            padding: '0 26px',
            backgroundColor: skin.surfaceElevated,
            borderBottom: `1px solid ${skin.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', gap: 10 }}>
            <span style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#EF4444', opacity: 0.8 }} />
            <span style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#F59E0B', opacity: 0.8 }} />
            <span style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#22C55E', opacity: 0.8 }} />
          </div>
          <div
            style={{
              padding: '7px 36px',
              borderRadius: 10,
              backgroundColor: skin.bg,
              border: `1px solid ${skin.border}`,
              fontFamily: skin.fontMono,
              fontSize: 15,
              color: skin.textSecondary,
            }}
          >
            https://{config.url}
          </div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 800, color: skin.accentBright }}>
            v2.4 LIVE
          </div>
        </div>

        {/* Scrollable Long-Page Viewport */}
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
          <div style={{ transform: `translateY(${scrollY.toFixed(1)}px)` }}>
            {config.screenshotSrc ? (
              <Img src={config.screenshotSrc} style={{ width: '100%', display: 'block' }} />
            ) : (
              <div style={{ padding: '56px 76px 120px', display: 'flex', flexDirection: 'column', gap: 68 }}>
                {/* Section 1: SaaS Hero */}
                <div
                  style={{
                    padding: '62px 58px',
                    borderRadius: 22,
                    background: `radial-gradient(circle at 82% 24%, ${skin.accentSoft} 0%, transparent 56%), ${skin.surfaceElevated}`,
                    border: `1px solid ${skin.border}`,
                  }}
                >
                  <div style={{ display: 'inline-block', padding: '6px 14px', borderRadius: 999, backgroundColor: skin.accentSoft, color: skin.accentBright, fontFamily: skin.fontMono, fontSize: 14, fontWeight: 800, marginBottom: 20 }}>
                    WORKSPACE STUDIO · 2026 RELEASE
                  </div>
                  <div style={{ fontSize: 64, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.03em', lineHeight: 1.08 }}>
                    {config.heroTitle}
                  </div>
                  <div style={{ fontSize: 24, color: skin.textSecondary, marginTop: 18, fontWeight: 500 }}>
                    {config.heroSub}
                  </div>
                </div>

                {/* Section 2: Interactive Feature Modules (Scrolled Into Focus) */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 26 }}>
                    <div style={{ fontSize: 34, fontWeight: 900, color: skin.textPrimary }}>{config.featureTitle}</div>
                    <div style={{ fontFamily: skin.fontMono, fontSize: 15, color: skin.textMuted }}>SELECT MODULE TO ENABLE</div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.18fr 1fr', gap: 26 }}>
                    {[
                      { name: 'Asset Indexing', tag: 'LIBRARY', val: '12ms', target: false },
                      { name: config.highlightCard, tag: 'RECOMMENDED', val: config.highlightMetric, target: true },
                      { name: 'Cloud Render', tag: 'EXPORT', val: '4K 60fps', target: false },
                    ].map((mod) => {
                      const active = mod.target && isClicked;
                      return (
                        <div
                          key={mod.name}
                          style={{
                            padding: '34px 30px',
                            borderRadius: 20,
                            backgroundColor: active ? skin.surfaceElevated : skin.bg,
                            border: `2px solid ${active ? skin.accentBright : skin.border}`,
                            boxShadow: active ? `0 20px 54px rgba(0,0,0,0.34), 0 0 28px ${skin.accentGlow}` : 'none',
                            transform: active ? `scale(${(1 + 0.035 * activePop).toFixed(3)})` : 'scale(1)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: 276,
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 800, color: active ? skin.accentBright : skin.textMuted }}>
                              {mod.tag}
                            </span>
                            {/* Live Toggle Switch */}
                            <div
                              style={{
                                width: 48,
                                height: 26,
                                borderRadius: 99,
                                padding: 3,
                                backgroundColor: active ? skin.accent : 'rgba(148,163,184,0.24)',
                                display: 'flex',
                                justifyContent: active ? 'flex-end' : 'flex-start',
                              }}
                            >
                              <span style={{ width: 20, height: 20, borderRadius: '50%', backgroundColor: '#FFFFFF' }} />
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: 28, fontWeight: 900, color: skin.textPrimary, marginBottom: 10 }}>
                              {mod.name}
                            </div>
                            <div style={{ fontFamily: skin.fontMono, fontSize: 34, fontWeight: 900, color: active ? skin.accentBright : skin.textSecondary }}>
                              {mod.val}
                            </div>
                          </div>
                          <div style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 800, color: active ? skin.success : skin.textMuted }}>
                            {active ? '● ENABLED · ACTIVE' : 'STANDBY'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Click Ripple */}
          {ripple > 0 && ripple < 1 && (
            <div
              style={{
                position: 'absolute',
                left: 748,
                top: 456,
                width: 24 + ripple * 110,
                height: 24 + ripple * 110,
                borderRadius: '50%',
                transform: 'translate(-50%, -50%)',
                border: `3px solid ${skin.accentBright}`,
                opacity: 1 - ripple,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Crisp Vector Mouse Cursor */}
          {cursorOp > 0.01 && (
            <svg
              viewBox="0 0 36 36"
              style={{
                position: 'absolute',
                left: curX,
                top: curY,
                width: 38,
                height: 38,
                opacity: cursorOp,
                transform: `scale(${clickPress.toFixed(3)})`,
                filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.45))',
                pointerEvents: 'none',
                zIndex: 30,
              }}
            >
              <path
                d="M 5 3 L 5 30 L 13 23 L 18 33 L 22 31 L 17 21 L 28 21 Z"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
}
