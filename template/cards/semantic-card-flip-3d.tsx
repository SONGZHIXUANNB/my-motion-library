import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'IDEAL INDUSTRIES · PERFORMANCE REVEAL',
  cards: [
    {
      index: '01',
      frontTitle: 'FURNITURE',
      frontSub: 'Tubular metal frames',
      backHeadline: 'ZERO BURR',
      backSub: 'Ready-to-weld clean joints',
      flipSec: 0.65,
    },
    {
      index: '02',
      frontTitle: 'LEISURE GOODS',
      frontSub: 'Fitness & outdoor gear',
      backHeadline: 'HIGH SPEED',
      backSub: '230 r/min agile batch output',
      flipSec: 1.55,
    },
    {
      index: '03',
      frontTitle: 'JOB SHOPS',
      frontSub: 'High-mix custom orders',
      backHeadline: 'FAST SWITCH',
      backSub: '1.0s centering · zero scrap',
      flipSec: 2.45,
    },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 120,
};

export default function SemanticCardFlip3D({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const skin = getSkin(skinId);

  const getFlipAngle = (flipSec: number) => {
    const dt = t - flipSec;
    if (dt <= 0) return 0;
    const fLocal = dt * fps;
    if (fLocal < 4) {
      return interpolate(fLocal, [0, 4], [0, -10], { easing: Easing.out(Easing.cubic) });
    }
    if (fLocal < 18) {
      return interpolate(fLocal, [4, 18], [-10, 192], { easing: Easing.bezier(0.55, 0, 0.3, 1) });
    }
    const settle = spring({
      frame: Math.max(0, Math.round(fLocal - 18)),
      fps,
      config: { damping: 15, stiffness: 180, mass: 0.8 },
    });
    return interpolate(settle, [0, 1], [192, 180]);
  };

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: skin.bgRadial,
        fontFamily: skin.fontSans,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 44,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          fontFamily: skin.fontMono,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: '0.3em',
          color: skin.textSecondary,
          padding: '8px 24px',
          borderRadius: 99,
          background: skin.surfaceGlass,
          border: `1px solid ${skin.border}`,
        }}
      >
        {config.eyebrow}
      </div>

      <div style={{ display: 'flex', gap: 42, alignItems: 'center', justifyContent: 'center' }}>
        {config.cards.map((card, idx) => {
          const enter = spring({
            frame: Math.max(0, frame - idx * 3),
            fps,
            config: { damping: 18, stiffness: 220, mass: 0.8 },
          });
          const angle = getFlipAngle(card.flipSec);
          const rad = (angle * Math.PI) / 180;
          const zLift = Math.sin(Math.min(Math.PI, Math.max(0, rad))) * 62;
          const isBack = angle > 90;
          const edgeLight = Math.max(0, 1 - Math.abs(angle - 90) / 36);
          const darkTint = (1 - Math.abs(Math.cos(rad))) * 0.4;

          return (
            <div
              key={card.index}
              style={{
                position: 'relative',
                width: 410,
                height: 360,
                perspective: 1600,
                opacity: enter,
                transform: `translateY(${interpolate(enter, [0, 1], [48, 0])}px)`,
              }}
            >
              {/* True preserve-3d node: NEVER put filter/opacity here! */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  transformStyle: 'preserve-3d',
                  transform: `translateZ(${zLift.toFixed(1)}px) rotateY(${angle.toFixed(2)}deg)`,
                }}
              >
                {/* Front Face: Matte Dark */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 24,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    opacity: isBack ? 0 : 1,
                    background: `linear-gradient(155deg, ${skin.surfaceElevated} 0%, ${skin.surface} 100%)`,
                    border: `1.5px solid ${skin.border}`,
                    boxShadow: '0 28px 64px rgba(0,0,0,0.62)',
                    padding: '34px 32px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: skin.accentSoft, border: `1px solid ${skin.borderStrong}` }} />
                    <span style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 700, color: skin.textMuted }}>
                      {card.index}
                    </span>
                  </div>
                  <div>
                    <div style={{ fontSize: 36, fontWeight: 900, color: skin.textPrimary, letterSpacing: '0.03em' }}>
                      {card.frontTitle}
                    </div>
                    <div style={{ fontSize: 18, color: skin.textSecondary, marginTop: 8 }}>{card.frontSub}</div>
                  </div>
                  {darkTint > 0.01 && <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${darkTint.toFixed(2)})` }} />}
                  {edgeLight > 0.02 && (
                    <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(105deg, transparent 20%, rgba(255,255,255,${(edgeLight * 0.45).toFixed(2)}) 50%, transparent 80%)` }} />
                  )}
                </div>

                {/* Back Face: High-Contrast Porcelain Ivory */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 24,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    opacity: isBack ? 1 : 0,
                    transform: 'rotateY(180deg)',
                    background: 'linear-gradient(160deg, #FFFFFF 0%, #F1F5F9 100%)',
                    border: '1.5px solid rgba(255,255,255,0.95)',
                    boxShadow: '0 32px 72px rgba(0,0,0,0.68)',
                    padding: '32px 32px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        padding: '6px 14px',
                        borderRadius: 99,
                        background: '#0F172A',
                        fontFamily: skin.fontMono,
                        fontSize: 12,
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        color: '#FFFFFF',
                      }}
                    >
                      {card.frontTitle}
                    </span>
                    <span style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 800, color: skin.accent }}>
                      {card.index}
                    </span>
                  </div>
                  <div>
                    <div style={{ fontSize: 50, fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 0.98, color: '#0F172A' }}>
                      {card.backHeadline}
                    </div>
                    <div style={{ width: 58, height: 4, borderRadius: 4, background: skin.accent, marginTop: 14, marginBottom: 12 }} />
                    <div style={{ fontSize: 18, fontWeight: 600, color: '#475569' }}>{card.backSub}</div>
                  </div>
                  {darkTint > 0.01 && <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${(darkTint * 0.7).toFixed(2)})` }} />}
                  {edgeLight > 0.02 && (
                    <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(105deg, transparent 20%, rgba(255,255,255,${(edgeLight * 0.55).toFixed(2)}) 50%, transparent 80%)` }} />
                  )}
                </div>
              </div>

              <div
                style={{
                  position: 'absolute',
                  left: '8%',
                  right: '8%',
                  bottom: -24,
                  height: 16,
                  borderRadius: '50%',
                  background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.72) 0%, transparent 72%)',
                  transform: `scaleX(${Math.max(0.25, Math.abs(Math.cos(rad))).toFixed(3)})`,
                }}
              />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
