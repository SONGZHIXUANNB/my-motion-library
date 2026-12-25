import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  sheetTitle: 'STUDIO QA REPORT · SPEC VERIFICATION',
  sheetId: 'BATCH #2026-S9',
  rows: [
    { code: '01', item: '主轴最高转速', spec: '230 r/min', status: 'OK' },
    { code: '02', item: '定位重复精度', spec: '±0.02 mm', status: 'TARGET' },
    { code: '03', item: '卡盘夹持范围', spec: 'Ø10 – Ø350 mm', status: 'OK' },
    { code: '04', item: '切面粗糙度 Ra', spec: '≤ 1.6 μm', status: 'OK' },
  ],
  calloutLabel: '1.85× OPTICAL ZOOM · ZERO BURR',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 126,
};

// Exact canvas coordinates (1920x1080) with explicit fixed row heights so target box, leader line & zoomed clone stay 100% locked
// Sheet: left=110, top=146, width=1080, chrome=76, colHdr=64, 4 rows x 162px -> Row 1 center Y = 146+76+64+162+81 = 529
// Columns inside 1008px inner width (left 146): 96 + 472 + 310 (center = 146+96+472+155 = 869) + 130
const TARGET_X = 869;
const TARGET_Y = 529;
const TARGET_W = 286;
const TARGET_H = 92;
const MAG_X = 1480;
const MAG_Y = 529;
const MAG_SIZE = 440;
const MAG_R = MAG_SIZE / 2;
const ZOOM = 1.85;

export default function OpticalMagnifierDetail({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const skin = getSkin(skinId);

  // 1. Hold 0.45s (14f), then 0.30s (9f) pop-out from exact target point to side whitespace
  const pop = interpolate(frame, [14, 23], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const dimTarget = skin.isLight ? 0.78 : 0.56;
  const baseBrightness = interpolate(pop, [0, 1], [1, dimTarget]);
  const boxOp = interpolate(frame, [14, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Leader line draws AFTER loupe is almost landed (f21..f29)
  const lineP = interpolate(frame, [21, 29], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // 3. Subtle horizontal reading pan inside loupe during hold (f26+)
  const panActive = interpolate(frame, [24, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panPx = Math.sin(((Math.max(0, frame - 24) / 30) * Math.PI) / 1.4) * 14 * panActive;

  const curMagX = interpolate(pop, [0, 1], [TARGET_X, MAG_X]);
  const curMagY = interpolate(pop, [0, 1], [TARGET_Y, MAG_Y]);
  const magScale = interpolate(pop, [0, 1], [0.28, 1]);

  const lineStartX = TARGET_X + TARGET_W / 2 + 8;
  const lineStartY = TARGET_Y;
  const lineEndX = MAG_X - MAG_R - 8;
  const lineEndY = MAG_Y;
  const lineLen = Math.hypot(lineEndX - lineStartX, lineEndY - lineStartY);

  // Exact pixel-lock formula for zoomed inner clone: offset = R - zoom * target
  const cloneTx = MAG_R - ZOOM * TARGET_X + panPx;
  const cloneTy = MAG_R - ZOOM * TARGET_Y;

  const renderDocumentCanvas = () => (
    <div
      style={{
        width: 1920,
        height: 1080,
        position: 'relative',
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
      }}
    >
      {/* Inspection Report Window anchored on left-center (leaves clean right whitespace for loupe) */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 146,
          width: 1080,
          height: 788,
          borderRadius: 24,
          backgroundColor: skin.surface,
          border: `1.5px solid ${skin.border}`,
          boxShadow: '0 24px 68px rgba(0,0,0,0.28)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Window Chrome */}
        <div
          style={{
            height: 76,
            padding: '0 36px',
            borderBottom: `1px solid ${skin.border}`,
            backgroundColor: skin.surfaceElevated,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: skin.danger, opacity: 0.7 }} />
            <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: skin.accent, opacity: 0.7 }} />
            <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: skin.success, opacity: 0.7 }} />
            <span
              style={{
                marginLeft: 14,
                fontFamily: skin.fontMono,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: skin.textPrimary,
              }}
            >
              {config.sheetTitle}
            </span>
          </div>
          <span style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 700, color: skin.textMuted }}>
            {config.sheetId}
          </span>
        </div>

        {/* Column Headers (explicit 64px height for pixel-locked magnifier alignment) */}
        <div
          style={{
            height: 64,
            display: 'grid',
            gridTemplateColumns: '96px 1fr 310px 130px',
            alignItems: 'center',
            padding: '0 36px',
            borderBottom: `1px solid ${skin.border}`,
            fontFamily: skin.fontMono,
            fontSize: 15,
            fontWeight: 800,
            color: skin.textMuted,
            letterSpacing: '0.1em',
          }}
        >
          <span>NO.</span>
          <span>PARAMETER</span>
          <span style={{ textAlign: 'center' }}>MEASURED</span>
          <span style={{ textAlign: 'right' }}>STATUS</span>
        </div>

        {/* Specification Rows (4 x 162px = 648px) */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {config.rows.map((r) => {
            const isTarget = r.status === 'TARGET';
            return (
              <div
                key={r.code}
                style={{
                  height: 162,
                  display: 'grid',
                  gridTemplateColumns: '96px 1fr 310px 130px',
                  alignItems: 'center',
                  padding: '0 36px',
                  borderBottom: `1px solid ${skin.border}`,
                  backgroundColor: isTarget ? skin.accentSoft : 'transparent',
                }}
              >
                <span style={{ fontFamily: skin.fontMono, fontSize: 20, fontWeight: 700, color: skin.textMuted }}>
                  {r.code}
                </span>
                <span style={{ fontSize: 28, fontWeight: 700, color: skin.textPrimary }}>{r.item}</span>
                <span
                  style={{
                    textAlign: 'center',
                    fontFamily: skin.fontMono,
                    fontSize: isTarget ? 40 : 32,
                    fontWeight: 900,
                    color: isTarget ? skin.accentBright : skin.textSecondary,
                  }}
                >
                  {r.spec}
                </span>
                <span
                  style={{
                    textAlign: 'right',
                    fontFamily: skin.fontMono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: isTarget ? skin.accentBright : skin.success,
                  }}
                >
                  {isTarget ? 'VERIFY ●' : 'PASS'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: skin.bg }}>
      {/* Dimmed Base Layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          filter: `brightness(${baseBrightness.toFixed(3)})`,
        }}
      >
        {renderDocumentCanvas()}
      </div>

      {/* Source Highlight Reticle Box on Target */}
      <div
        style={{
          position: 'absolute',
          left: TARGET_X - TARGET_W / 2,
          top: TARGET_Y - TARGET_H / 2,
          width: TARGET_W,
          height: TARGET_H,
          borderRadius: 12,
          border: `3px solid ${skin.accentBright}`,
          boxShadow: `0 0 22px ${skin.accentGlow}`,
          opacity: boxOp,
          pointerEvents: 'none',
        }}
      />

      {/* Leader Line drawn AFTER loupe lands */}
      <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <line
          x1={lineStartX}
          y1={lineStartY}
          x2={lineEndX}
          y2={lineEndY}
          stroke={skin.accentBright}
          strokeWidth={3.5}
          strokeDasharray={lineLen}
          strokeDashoffset={(lineLen * (1 - lineP)).toFixed(1)}
          strokeLinecap="round"
        />
        {lineP > 0.05 && <circle cx={lineStartX} cy={lineStartY} r={6} fill={skin.accentBright} />}
        {lineP > 0.92 && <circle cx={lineEndX} cy={lineEndY} r={6} fill={skin.accentBright} />}
      </svg>

      {/* Circular Optical Glass Loupe (1.85x Pixel-Locked Clone) */}
      <div
        style={{
          position: 'absolute',
          left: curMagX - MAG_R,
          top: curMagY - MAG_R,
          width: MAG_SIZE,
          height: MAG_SIZE,
          borderRadius: '50%',
          overflow: 'hidden',
          border: `4px solid ${skin.accentBright}`,
          boxShadow: `0 24px 64px rgba(0,0,0,0.45), 0 0 0 1px ${skin.border}, inset 0 0 28px rgba(255,255,255,0.12)`,
          transform: `scale(${magScale.toFixed(3)})`,
          opacity: pop > 0.01 ? 1 : 0,
          backgroundColor: skin.bg,
        }}
      >
        {/* Pixel-locked zoomed clone */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            transformOrigin: '0 0',
            transform: `translate(${cloneTx.toFixed(1)}px, ${cloneTy.toFixed(1)}px) scale(${ZOOM})`,
          }}
        >
          {renderDocumentCanvas()}
        </div>

        {/* Optical glass lens reflection & hairline crosshair */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.03) 34%, transparent 56%, rgba(0,0,0,0.18) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Loupe Caption Pill beneath lens */}
      <div
        style={{
          position: 'absolute',
          left: MAG_X,
          top: MAG_Y + MAG_R + 30,
          transform: `translate(-50%, ${((1 - lineP) * 10).toFixed(1)}px)`,
          opacity: lineP,
          padding: '10px 22px',
          borderRadius: 999,
          backgroundColor: skin.surface,
          border: `1.5px solid ${skin.borderStrong}`,
          fontFamily: skin.fontMono,
          fontSize: 16,
          fontWeight: 800,
          color: skin.accentBright,
          letterSpacing: '0.08em',
          whiteSpace: 'nowrap',
        }}
      >
        {config.calloutLabel}
      </div>
    </AbsoluteFill>
  );
}
