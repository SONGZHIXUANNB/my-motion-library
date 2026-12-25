import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'UNIFIED ARCHITECTURE · 4-IN-1 CONVERGENCE',
  sources: ['智能感知输入', '实时渲染引擎', '云端协同调度', '电影级画质输出'],
  hubTitle: 'ONE',
  hubSubtitle: 'INTEGRATED CORE',
  endCaption: '四路工序归于一套智能架构',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 156,
};

type Pt = { x: number; y: number };

const START_X = -60;
const NODE_REST_X = 330;
const HUB_X = 1360;
const HUB_Y = 520;
const LANE_YS = [230, 424, 616, 810];

function evalLanePoint(laneY: number, frac: number): Pt {
  const straightLen = NODE_REST_X - START_X; // 390
  const curveSpan = HUB_X - NODE_REST_X; // 1030
  const approxCurveLen = Math.hypot(curveSpan, HUB_Y - laneY) * 1.07;
  const totalLen = straightLen + approxCurveLen;
  const dist = Math.max(0, Math.min(1, frac)) * totalLen;
  if (dist <= straightLen) {
    return { x: START_X + dist, y: laneY };
  }
  const u = (dist - straightLen) / approxCurveLen;
  const inv = 1 - u;
  const p0x = NODE_REST_X;
  const p0y = laneY;
  const p1x = NODE_REST_X + 460;
  const p1y = laneY;
  const p2x = HUB_X - 440;
  const p2y = HUB_Y;
  const p3x = HUB_X;
  const p3y = HUB_Y;
  const x =
    inv * inv * inv * p0x +
    3 * inv * inv * u * p1x +
    3 * inv * u * u * p2x +
    u * u * u * p3x;
  const y =
    inv * inv * inv * p0y +
    3 * inv * inv * u * p1y +
    3 * inv * u * u * p2y +
    u * u * u * p3y;
  return { x, y };
}

function approxPathLen(laneY: number): number {
  let len = 0;
  let prev = evalLanePoint(laneY, 0);
  const steps = 60;
  for (let i = 1; i <= steps; i++) {
    const cur = evalLanePoint(laneY, i / steps);
    len += Math.hypot(cur.x - prev.x, cur.y - prev.y);
    prev = cur;
  }
  return len;
}

export default function BezierSourceConverge({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const skin = getSkin(skinId);
  const p = Math.max(0, Math.min(1, frame / durationInFrames));

  const seg = (start: number, end: number, easing = Easing.out(Easing.quad)) =>
    interpolate(p, [start, end], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing,
    });

  const hubEnter = seg(0.14, 0.25, Easing.out(Easing.cubic));
  const pulseUp = seg(0.7, 0.78, Easing.out(Easing.back(1.8)));
  const pulseDown = seg(0.78, 0.87, Easing.out(Easing.quad));
  const hubScale = interpolate(hubEnter, [0, 1], [0.74, 1]) * (1 + 0.13 * pulseUp - 0.13 * pulseDown);

  const ripple1 = seg(0.71, 0.92, Easing.out(Easing.cubic));
  const ripple2 = seg(0.75, 0.96, Easing.out(Easing.cubic));
  const erase = seg(0.78, 0.9, Easing.out(Easing.quad));
  const endCapOp = seg(0.83, 0.93, Easing.out(Easing.cubic));
  const endCapY = interpolate(endCapOp, [0, 1], [18, 0]);

  const sources = config.sources.slice(0, 4);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Top eyebrow */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 88,
          fontFamily: skin.fontMono,
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: '0.14em',
          color: skin.accentBright,
          opacity: seg(0.02, 0.12),
        }}
      >
        {config.eyebrow}
      </div>

      {/* SVG Bezier Conduits + Data Packets + Ripples */}
      <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {LANE_YS.map((laneY, i) => {
          const d = `M ${START_X} ${laneY} L ${NODE_REST_X} ${laneY} C ${NODE_REST_X + 460} ${laneY} ${HUB_X - 440} ${HUB_Y} ${HUB_X} ${HUB_Y}`;
          const totalLen = approxPathLen(laneY);
          const drawOn = seg(0.04 + i * 0.045, 0.21 + i * 0.045, Easing.out(Easing.quad));
          const dashOffset = erase > 0 ? -erase * totalLen : totalLen * (1 - drawOn);

          // Luminous packet: 2 integer cycles from p=0.10 to p=0.74
          const rawPk = interpolate(p, [0.1, 0.74], [0, 2], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const pkCycle = (rawPk + i * 0.13) % 1;
          const pkActive = p >= 0.1 && p <= 0.74;
          const pkPt = evalLanePoint(laneY, pkCycle);
          const pkOp = pkActive ? Math.max(0, 1 - Math.abs(pkCycle - 0.5) * 1.85) : 0;

          return (
            <g key={laneY}>
              <path
                d={d}
                fill="none"
                stroke={skin.isLight ? 'rgba(15,23,42,0.18)' : 'rgba(203,213,225,0.22)'}
                strokeWidth={3}
                strokeDasharray={totalLen}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
              {pkOp > 0.02 && (
                <>
                  <circle cx={pkPt.x} cy={pkPt.y} r={14} fill={skin.accentGlow} opacity={pkOp * 0.5} />
                  <circle cx={pkPt.x} cy={pkPt.y} r={6} fill={skin.accentBright} opacity={pkOp} />
                </>
              )}
            </g>
          );
        })}

        {/* Concentric absorption ripples */}
        {ripple1 > 0 && ripple1 < 1 && (
          <circle
            cx={HUB_X}
            cy={HUB_Y}
            r={126 + ripple1 * 170}
            fill="none"
            stroke={skin.accent}
            strokeWidth={3.5 * (1 - ripple1)}
            opacity={(1 - ripple1) * 0.85}
          />
        )}
        {ripple2 > 0 && ripple2 < 1 && (
          <circle
            cx={HUB_X}
            cy={HUB_Y}
            r={126 + ripple2 * 250}
            fill="none"
            stroke={skin.accentBright}
            strokeWidth={2 * (1 - ripple2)}
            opacity={(1 - ripple2) * 0.55}
          />
        )}
      </svg>

      {/* 4 Traveling Source Chips */}
      {sources.map((label, i) => {
        const laneY = LANE_YS[i];
        const totalLen = approxPathLen(laneY);
        const f0 = (NODE_REST_X - START_X) / totalLen;
        const conv = seg(0.34, 0.74, Easing.inOut(Easing.cubic));
        const nodeFrac = f0 + (1 - f0) * conv;
        const pt = evalLanePoint(laneY, nodeFrac);

        const nodeAppear = seg(0.08 + i * 0.045, 0.18 + i * 0.045, Easing.out(Easing.back(1.4)));
        // 3-stage suction shrink: slow shrink 1.0 -> 0.34 until conv=0.75, then rapid 0.34 -> 0
        const scaleShrink =
          conv < 0.75
            ? interpolate(conv, [0, 0.75], [1, 0.34])
            : interpolate(conv, [0.75, 1], [0.34, 0]);
        const finalScale = nodeAppear * scaleShrink;
        const nodeOp = conv > 0.94 ? interpolate(conv, [0.94, 1], [1, 0]) : nodeAppear;

        if (finalScale <= 0.01) return null;

        return (
          <div
            key={label}
            style={{
              position: 'absolute',
              left: pt.x,
              top: pt.y,
              transform: `translate(-50%, -50%) scale(${finalScale.toFixed(3)})`,
              opacity: nodeOp,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '18px 28px',
              borderRadius: 999,
              backgroundColor: skin.surface,
              border: `1.5px solid ${skin.border}`,
              boxShadow: '0 14px 36px rgba(0,0,0,0.28)',
              whiteSpace: 'nowrap',
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                backgroundColor: skin.surfaceElevated,
                border: `1.5px solid ${skin.borderStrong}`,
                color: skin.accentBright,
                fontFamily: skin.fontMono,
                fontSize: 15,
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              0{i + 1}
            </div>
            <span style={{ fontSize: 24, fontWeight: 800, color: skin.textPrimary }}>{label}</span>
          </div>
        );
      })}

      {/* Right Opaque Unified Flagship Hub */}
      <div
        style={{
          position: 'absolute',
          left: HUB_X,
          top: HUB_Y,
          width: 268,
          height: 268,
          borderRadius: '50%',
          transform: `translate(-50%, -50%) scale(${hubScale.toFixed(4)})`,
          opacity: hubEnter,
          backgroundColor: skin.surface,
          border: `3px solid ${skin.accent}`,
          boxShadow: `0 24px 70px rgba(0,0,0,0.42), 0 0 42px ${skin.accentGlow}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: 20,
        }}
      >
        <div
          style={{
            fontFamily: skin.fontMono,
            fontSize: 72,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            color: skin.accentBright,
            lineHeight: 1,
          }}
        >
          {config.hubTitle}
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: skin.fontMono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '0.14em',
            color: skin.textSecondary,
          }}
        >
          {config.hubSubtitle}
        </div>
      </div>

      {/* Bottom convergence conclusion */}
      <div
        style={{
          position: 'absolute',
          left: HUB_X,
          top: HUB_Y + 196,
          transform: `translate(-50%, ${endCapY.toFixed(1)}px)`,
          opacity: endCapOp,
          textAlign: 'center',
          fontSize: 32,
          fontWeight: 800,
          color: skin.textPrimary,
          letterSpacing: '0.02em',
          whiteSpace: 'nowrap',
        }}
      >
        {config.endCaption}
      </div>
    </AbsoluteFill>
  );
}
