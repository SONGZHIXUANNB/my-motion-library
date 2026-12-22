import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  kicker: 'ONE-SECOND BURST · 一秒极速出件',
  headline: 'MULTI-PART OUTPUT',
  durationTargetSec: 1.0,
  count: 6,
  itemLabel: 'PART',
  summaryBadge: '1.00s · 6+ PARTS FINISHED',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 120,
};

export default function BeatBurstCounter({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const burstStart = 16;
  const elapsed = Math.max(0, frame - burstStart);
  const timerVal = Math.min(config.durationTargetSec, (elapsed / 32) * config.durationTargetSec);
  const completed = Math.min(config.count, Math.floor(elapsed / 5));

  const sweepX = interpolate(frame, [52, 74], [-20, 120], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sweepOp = interpolate(frame, [52, 58, 68, 75], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        color: skin.textPrimary,
        padding: '84px 104px',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          backgroundColor: skin.surface,
          border: `1.5px solid ${completed >= config.count ? skin.accent : skin.borderStrong}`,
          borderRadius: 20,
          padding: '38px 44px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: `0 28px 70px rgba(0,0,0,0.45)`,
          overflow: 'hidden',
        }}
      >
        {/* Top Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 800, letterSpacing: '0.18em', color: skin.accent }}>
              {config.kicker}
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, marginTop: 6 }}>{config.headline}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: skin.fontMono, fontSize: 15, color: skin.textMuted }}>ELAPSED TIME</div>
            <div
              style={{
                fontFamily: skin.fontMono,
                fontSize: 96,
                fontWeight: 900,
                lineHeight: 0.92,
                color: timerVal >= config.durationTargetSec ? skin.accent : skin.textPrimary,
                textShadow: timerVal >= config.durationTargetSec ? `0 0 28px ${skin.accentGlow}` : 'none',
              }}
            >
              {timerVal.toFixed(2)}s
            </div>
          </div>
        </div>

        {/* Beat Cells Row */}
        <div style={{ position: 'relative', display: 'flex', gap: 20, height: 480, alignItems: 'stretch' }}>
          {Array.from({ length: config.count }).map((_, i) => {
            const dealStart = burstStart + i * 5;
            const p = spring({ frame: frame - dealStart, fps, config: { damping: 16, stiffness: 250, mass: 0.7 } });
            const lit = frame >= dealStart;
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  borderRadius: 16,
                  backgroundColor: lit ? skin.accentSoft : skin.bg,
                  border: `1.5px solid ${lit ? skin.accent : skin.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '26px 14px',
                  boxShadow: lit ? `0 12px 30px ${skin.accentSoft}` : 'none',
                }}
              >
                <span style={{ fontFamily: skin.fontMono, fontSize: 17, fontWeight: 800, color: lit ? skin.accent : skin.textMuted }}>
                  #{String(i + 1).padStart(2, '0')}
                </span>

                <div
                  style={{
                    width: 118,
                    height: 118,
                    borderRadius: 18,
                    border: `2.5px solid ${lit ? skin.accent : skin.border}`,
                    backgroundColor: skin.surfaceElevated,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    opacity: lit ? p : 0.2,
                    transform: lit
                      ? `translate3d(${(1 - p) * -150}px, ${(1 - p) * -80}px, 0) rotate(${(1 - p) * -14}deg) scale(${0.7 + p * 0.3})`
                      : 'scale(0.84)',
                  }}
                >
                  <span style={{ fontFamily: skin.fontMono, fontSize: 28, fontWeight: 900, color: lit ? skin.accent : skin.textMuted }}>
                    0{i + 1}
                  </span>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 12, color: skin.textSecondary }}>
                    {config.itemLabel}
                  </span>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 800, color: lit ? skin.success : skin.textMuted }}>
                    {lit ? '✓ DONE' : 'WAIT'}
                  </div>
                  <div style={{ fontFamily: skin.fontMono, fontSize: 13, color: skin.textMuted, marginTop: 4 }}>
                    {(((i + 1) / config.count) * config.durationTargetSec).toFixed(2)}s
                  </div>
                </div>
              </div>
            );
          })}

          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${sweepX}%`,
              width: 140,
              background: `linear-gradient(90deg, transparent, ${skin.accentGlow}, transparent)`,
              opacity: sweepOp,
            }}
          />
        </div>

        {/* Bottom Summary */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: skin.surfaceElevated,
            border: `1px solid ${completed >= config.count ? skin.borderStrong : skin.border}`,
            borderRadius: 12,
            padding: '16px 26px',
          }}
        >
          <span style={{ fontFamily: skin.fontMono, fontSize: 20, color: skin.textSecondary }}>
            COMPLETED: <strong style={{ color: skin.textPrimary, fontSize: 26 }}>{completed} / {config.count}</strong>
          </span>
          <span
            style={{
              fontFamily: skin.fontMono,
              fontSize: 18,
              fontWeight: 800,
              color: completed >= config.count ? skin.accentContrastText : skin.textMuted,
              backgroundColor: completed >= config.count ? skin.accent : skin.bg,
              padding: '9px 22px',
              borderRadius: 8,
            }}
          >
            {config.summaryBadge}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
}
