import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  oldBadge: 'ACT I · 建筑纵深',
  oldTitle: 'OUTGOING SCENE',
  oldImage: '',
  eyebrow: 'ZERO-WAIT SYNCHRONIZED PIPELINE',
  headlineLead: '无缝衔接，',
  headlineAccent: '全速推进',
  newImage: '',
  trackALabel: 'STREAM 01 · 实时 4K 画面渲染',
  trackBLabel: 'STREAM 02 · 电影母带同步输出',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 108,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

export default function BottomPushStackWipe({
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

  // Heavy hydraulic ease-out vertical stack push
  const push = interpolate(u, [0.16, 0.50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.14, 0.92, 0.22, 1),
  });
  const seamOp = push > 0.01 && push < 0.99 ? Math.sin(push * Math.PI) : 0;
  const seamGlintX = -20 + push * 140;

  // Living breathing camera motion on BOTH scenes (never dead-clamps)
  const oldImgScale = 1.03 + u * 0.06 - push * 0.06;
  const newSettle = easeOutCubic(push);
  const newImgScale = 1.12 - newSettle * 0.08 + u * 0.055;

  const contentP = easeOutCubic((u - 0.36) / 0.24);
  const contentFloatY = Math.sin(t * 1.45) * 4 * contentP;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: skin.bg, fontFamily: skin.fontSans, overflow: 'hidden' }}
    >
      {/* OUTGOING SCENE (ACT I) — Rigidly Pushed Upward & Recessed into Depth */}
      {push < 0.999 && (
        <AbsoluteFill
          style={{
            transform: `translate3d(0, ${(-push * 1080).toFixed(1)}px, 0)`,
            backgroundColor: skin.surface,
            overflow: 'hidden',
          }}
        >
          {config.oldImage ? (
            <Img
              src={config.oldImage}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'saturate(0.78) brightness(0.66)',
                transform: `scale(${oldImgScale.toFixed(4)})`,
              }}
            />
          ) : (
            <AbsoluteFill
              style={{
                background: `radial-gradient(ellipse at 50% 45%, ${skin.surfaceElevated} 0%, ${skin.bg} 82%)`,
              }}
            />
          )}
          {/* Dynamic push shadow veil darkening Scene A as it recedes */}
          <AbsoluteFill
            style={{
              background: `linear-gradient(180deg, rgba(6,9,15,0.28) 0%, rgba(6,9,15,${(0.42 + push * 0.48).toFixed(2)}) 100%)`,
            }}
          />
          <div style={{ position: 'absolute', left: 96, bottom: 96 }}>
            <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 800, letterSpacing: '0.2em', color: '#CBD5E1' }}>
              {config.oldBadge}
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: '#F8FAFC', letterSpacing: '0.06em', marginTop: 8 }}>
              {config.oldTitle}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* INCOMING SCENE (ACT II) — Heavy Hydraulic Push From Bottom Edge */}
      <AbsoluteFill
        style={{
          transform: `translate3d(0, ${((1 - push) * 1080).toFixed(1)}px, 0)`,
          backgroundColor: skin.bg,
          overflow: 'visible',
        }}
      >
        {/* 96px Physical Contact Shadow Cast Upward onto Outgoing Scene */}
        <div
          style={{
            position: 'absolute',
            top: -96,
            left: 0,
            right: 0,
            height: 96,
            background: 'linear-gradient(180deg, transparent 0%, rgba(3, 5, 10, 0.84) 100%)',
            opacity: seamOp,
            pointerEvents: 'none',
          }}
        />
        {/* 2.5px Lit Specular Bevel Seam with Gliding Optical Highlight */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: `linear-gradient(90deg, ${skin.accentSoft}, rgba(255,255,255,0.72), ${skin.accentSoft})`,
            opacity: seamOp,
            zIndex: 30,
            overflow: 'hidden',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${seamGlintX.toFixed(1)}%`,
              width: '28%',
              background: `linear-gradient(90deg, transparent, #FFFFFF, ${skin.accentBright}, transparent)`,
            }}
          />
        </div>

        {/* Clipped Incoming Scene Frame */}
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          {config.newImage ? (
            <Img
              src={config.newImage}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: skin.isLight ? 'saturate(1.06) brightness(0.84)' : 'saturate(1.15) brightness(0.46) contrast(1.08)',
                transform: `scale(${newImgScale.toFixed(4)})`,
              }}
            />
          ) : (
            <AbsoluteFill
              style={{
                background: `linear-gradient(160deg, ${skin.surfaceElevated} 0%, ${skin.bg} 100%)`,
              }}
            />
          )}

          {/* Atmospheric Scrim & Accent Halo */}
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at 50% 42%, ${skin.accentSoft} 0%, transparent 56%), linear-gradient(180deg, rgba(6,9,15,0.42) 0%, rgba(6,9,15,0.78) 100%)`,
            }}
          />

          {/* Centered Editorial Headline + Dual Live Luminous Stream Dock */}
          <div
            style={{
              position: 'absolute',
              left: 160,
              right: 160,
              top: 0,
              bottom: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 36,
              opacity: contentP,
              transform: `translate3d(0, ${((1 - contentP) * 44 + contentFloatY).toFixed(1)}px, 0)`,
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 20px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(10, 14, 22, 0.72)',
                  border: `1px solid ${skin.borderStrong}`,
                  fontFamily: skin.fontMono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: '0.22em',
                  color: skin.accentBright,
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: skin.accent }} />
                {config.eyebrow}
              </div>
              <div
                style={{
                  fontSize: 78,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: '0.02em',
                  marginTop: 22,
                  textShadow: '0 12px 36px rgba(0,0,0,0.48)',
                }}
              >
                {config.headlineLead}
                <span style={{ color: skin.accentBright }}>{config.headlineAccent}</span>
              </div>
            </div>

            {/* Dual Parallel Luminous Pipeline Modules */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
              {[
                { label: config.trackALabel, color: skin.accent, status: 'SYNCED · 60FPS', phase: 0 },
                { label: config.trackBLabel, color: skin.secondary, status: 'LOCKED · -15.4 LUFS', phase: 0.45 },
              ].map((stream, si) => {
                const sp = easeOutCubic((u - 0.44 - si * 0.06) / 0.22);
                const pulsePos = (((t * 0.58 + stream.phase) % 1) * 140) - 20;
                return (
                  <div
                    key={stream.label}
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: 20,
                      padding: '26px 30px',
                      backgroundColor: 'rgba(11, 15, 24, 0.78)',
                      border: `1.5px solid ${si === 0 ? skin.borderStrong : 'rgba(255,255,255,0.18)'}`,
                      boxShadow: '0 20px 48px rgba(0,0,0,0.42)',
                      opacity: sp,
                      transform: `translateY(${((1 - sp) * 24).toFixed(1)}px)`,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <span style={{ fontFamily: skin.fontSans, fontSize: 21, fontWeight: 800, color: '#F8FAFC' }}>
                        {stream.label}
                      </span>
                      <span style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 800, letterSpacing: '0.12em', color: stream.color }}>
                        {stream.status}
                      </span>
                    </div>
                    <div style={{ position: 'relative', height: 8, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
                      <div style={{ width: `${(52 + sp * 46).toFixed(1)}%`, height: '100%', borderRadius: 999, background: `linear-gradient(90deg, ${stream.color}, #FFFFFF)` }} />
                      <div
                        style={{
                          position: 'absolute',
                          top: 0,
                          bottom: 0,
                          left: `${pulsePos.toFixed(1)}%`,
                          width: '28%',
                          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
