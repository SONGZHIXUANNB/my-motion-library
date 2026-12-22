import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  headerTag: 'MAX CUTTING SPEED · 切割速度量比',
  brandBadge: 'BODOR · P-SERIES',
  leftLabel: 'STANDARD',
  rightLabel: 'NEW P-SERIES',
  gainPercent: 15,
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 126,
};

export default function SplitSpeedSurge({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const splitP = interpolate(frame, [0, 20], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fill1 = interpolate(frame, [14, 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fill2 = interpolate(frame, [19, 27], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fill3 = interpolate(frame, [24, 32], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // 100% synchronized bar + multiplier + big readout
  const baseFill = interpolate(frame, [32, 66], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const boostP = interpolate(frame, [66, 92], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const climaxPop = spring({ frame: frame - 70, fps, config: { damping: 16, stiffness: 220 } });

  const gain = config.gainPercent;
  const leftBar = 74 * baseFill;
  const rightBar = 74 * baseFill + Math.min(22, (gain / 15) * 18) * boostP;
  const leftNum = Math.round(100 * baseFill);
  const rightNum = Math.round(100 * baseFill + gain * boostP);
  const rightMult = (1 * baseFill + (gain / 100) * boostP).toFixed(2);
  const deltaNum = Math.round(gain * boostP);

  const panelLeft = interpolate(splitP, [0, 1], [1920, 720]);

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        fontFamily: skin.fontSans,
        color: skin.textPrimary,
      }}
    >
      {/* Left 40% Full-Height Live Presenter Slot */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: interpolate(splitP, [0, 1], [1920, 720]),
          height: 1080,
          background: `radial-gradient(circle at 50% 35%, ${skin.surfaceElevated}, ${skin.bg})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
        }}
      >
        <div style={{ width: 160, height: 160, borderRadius: '50%', border: `2px dashed ${skin.borderStrong}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: skin.fontMono, fontSize: 18, color: skin.textMuted }}>
          40% HOST
        </div>
        <div style={{ fontFamily: skin.fontMono, fontSize: 16, letterSpacing: '0.14em', color: skin.textMuted }}>
          FULL-HEIGHT PRESENTER SLOT
        </div>
      </div>

      {/* Right 60% Panel */}
      <div
        style={{
          position: 'absolute',
          left: panelLeft,
          top: 0,
          width: 1200,
          height: 1080,
          backgroundColor: skin.bg,
          backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 56px 56px, 56px 56px',
          borderLeft: `2px solid ${skin.accent}`,
          boxShadow: `-20px 0 55px rgba(0,0,0,0.6), -2px 0 22px ${skin.accentGlow}`,
        }}
      >
        <div style={{ position: 'absolute', top: 48, left: 48, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: skin.fontMono, fontSize: 16, letterSpacing: '0.16em', color: skin.textSecondary, fontWeight: 700 }}>
            ● {config.headerTag}
          </span>
          <span style={{ fontFamily: skin.fontMono, fontSize: 14, color: skin.accent, border: `1px solid ${skin.borderStrong}`, backgroundColor: skin.accentSoft, padding: '5px 12px', borderRadius: 4 }}>
            {config.brandBadge}
          </span>
        </div>

        <div style={{ position: 'absolute', left: 48, right: 56, top: 120, bottom: 110, display: 'flex', gap: 28, perspective: 1400 }}>
          {/* Baseline Card */}
          <div style={{ flex: 1, backgroundColor: skin.surface, border: `1px solid ${skin.border}`, borderRadius: 16, padding: 30, transform: 'rotateY(5deg)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            {fill1 < 0.45 ? (
              <div style={{ height: 54, borderRadius: 8, backgroundColor: skin.surfaceElevated, border: `1px dashed ${skin.border}` }} />
            ) : (
              <div style={{ opacity: fill1 }}>
                <div style={{ fontFamily: skin.fontMono, fontSize: 14, color: skin.secondary, letterSpacing: '0.16em', fontWeight: 700 }}>BASELINE · 01</div>
                <div style={{ fontSize: 34, fontWeight: 900, marginTop: 4 }}>{config.leftLabel}</div>
              </div>
            )}
            <div style={{ height: 290, borderRadius: 12, backgroundColor: skin.bg, border: `1px solid ${skin.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: fill2 }}>
              <span style={{ fontFamily: skin.fontMono, fontSize: 22, color: skin.secondary }}>1.00x BENCHMARK</span>
            </div>
            <div style={{ opacity: fill3 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontFamily: skin.fontMono, fontSize: 15 }}>
                <span style={{ color: skin.textMuted }}>SCALE</span>
                <span style={{ color: skin.secondary }}>{(1 * baseFill).toFixed(2)}x</span>
              </div>
              <div style={{ height: 24, backgroundColor: skin.bg, borderRadius: 6, overflow: 'hidden', border: `1px solid ${skin.border}` }}>
                <div style={{ width: `${leftBar}%`, height: '100%', backgroundColor: skin.secondary }} />
              </div>
              <div style={{ fontFamily: skin.fontMono, fontSize: 72, fontWeight: 900, color: skin.secondary, marginTop: 18, lineHeight: 1 }}>
                {leftNum}%
              </div>
            </div>
          </div>

          {/* Upgraded Card */}
          <div style={{ flex: 1, backgroundColor: skin.surfaceElevated, border: `1.5px solid ${boostP > 0.05 ? skin.accent : skin.borderStrong}`, borderRadius: 16, padding: 30, transform: `rotateY(-5deg) scale(${1 + climaxPop * 0.02})`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: `0 22px 54px rgba(0,0,0,0.45), 0 0 ${14 + climaxPop * 26}px ${skin.accentSoft}` }}>
            {fill2 < 0.45 ? (
              <div style={{ height: 54, borderRadius: 8, backgroundColor: skin.surface, border: `1px dashed ${skin.borderStrong}` }} />
            ) : (
              <div style={{ opacity: fill2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontFamily: skin.fontMono, fontSize: 14, color: skin.accent, letterSpacing: '0.16em', fontWeight: 700 }}>UPGRADED · 02</div>
                  <div style={{ fontSize: 34, fontWeight: 900, marginTop: 4 }}>{config.rightLabel}</div>
                </div>
                {boostP > 0.05 && (
                  <span style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 800, color: skin.accentContrastText, backgroundColor: skin.accent, padding: '6px 12px', borderRadius: 5 }}>
                    FASTER
                  </span>
                )}
              </div>
            )}
            <div style={{ height: 290, borderRadius: 12, backgroundColor: skin.bg, border: `1px solid ${skin.borderStrong}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: fill3 }}>
              <span style={{ fontFamily: skin.fontMono, fontSize: 24, fontWeight: 800, color: skin.accent }}>{rightMult}x SURGE</span>
            </div>
            <div style={{ opacity: fill3 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontFamily: skin.fontMono, fontSize: 15 }}>
                <span style={{ color: skin.textSecondary }}>UPGRADED SCALE</span>
                <span style={{ color: skin.accent, fontWeight: 700 }}>{rightMult}x</span>
              </div>
              <div style={{ position: 'relative', height: 24, backgroundColor: skin.bg, borderRadius: 6, overflow: 'hidden', border: `1px solid ${skin.borderStrong}` }}>
                <div style={{ position: 'absolute', left: '74%', top: 0, bottom: 0, width: 2, backgroundColor: skin.secondary, zIndex: 2 }} />
                <div style={{ width: `${rightBar}%`, height: '100%', backgroundColor: skin.accent }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 18 }}>
                <span style={{ fontFamily: skin.fontMono, fontSize: 72, fontWeight: 900, color: skin.accent, lineHeight: 1 }}>
                  {rightNum}%
                </span>
                {boostP > 0.05 && (
                  <span style={{ fontFamily: skin.fontMono, fontSize: 28, fontWeight: 900, color: skin.accentContrastText, backgroundColor: skin.accent, padding: '6px 14px', borderRadius: 8 }}>
                    +{deltaNum}%
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
