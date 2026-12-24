import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'MARKET INTELLIGENCE · GROWTH TRAJECTORY',
  headline: 'AI 原生工具企业渗透率拐点',
  heroNumber: 312,
  heroPrefix: '+',
  heroSuffix: '%',
  heroLabel: '两年累计复合增幅',
  milestoneLabel: 'Q2 2025 · 关键拐点突破',
  milestoneValue: '48.6%',
  xLabels: ['2023', '2024 H1', '2024 H2', '2025 Q2', '2025 Q4', '2026 Q2', '2026 Q4'],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 144,
};

// Chart coordinate space inside SVG viewBox 1680 x 560
const POINTS: [number, number][] = [
  [60, 470],
  [320, 452],
  [580, 424],
  [840, 354], // Inflection milestone index = 3 (50% X)
  [1100, 232],
  [1360, 134],
  [1620, 68],
];

function sampleCurveAtX(targetX: number): { x: number; y: number } {
  for (let i = 0; i < POINTS.length - 1; i++) {
    const [x0, y0] = POINTS[i];
    const [x1, y1] = POINTS[i + 1];
    if (targetX <= x1 || i === POINTS.length - 2) {
      const u = Math.max(0, Math.min(1, (targetX - x0) / (x1 - x0)));
      // Smoothstep interpolation between control knots for gentle curve feel
      const s = u * u * (3 - 2 * u);
      return { x: targetX, y: y0 + (y1 - y0) * s };
    }
  }
  return { x: POINTS[POINTS.length - 1][0], y: POINTS[POINTS.length - 1][1] };
}

function buildSmoothPath(): { lineD: string; areaD: string } {
  const samples = 120;
  const xMin = POINTS[0][0];
  const xMax = POINTS[POINTS.length - 1][0];
  const coords: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples;
    const pt = sampleCurveAtX(x);
    coords.push(`${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
  }
  const lineD = coords.join(' ');
  const areaD = `${lineD} L ${xMax} 510 L ${xMin} 510 Z`;
  return { lineD, areaD };
}

const { lineD, areaD } = buildSmoothPath();

export default function StoryLineChartDraw({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const gridIn = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Two-stage narrative draw: steady climb to inflection (f12..60) -> slight breath -> sprint to peak (f64..102)
  const segA = interpolate(frame, [12, 60], [0, 0.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });
  const segB = interpolate(frame, [62, 102], [0, 0.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const drawP = segA + segB; // 0 -> 1

  const xMin = POINTS[0][0];
  const xMax = POINTS[POINTS.length - 1][0];
  const headX = xMin + (xMax - xMin) * drawP;
  const headPt = sampleCurveAtX(headX);

  // Inflection milestone triggers right as beacon reaches x = 840 (f56)
  const milePop = spring({
    frame: Math.max(0, frame - 56),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const peakPop = spring({
    frame: Math.max(0, frame - 98),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const liveVal = Math.round(config.heroNumber * drawP);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        padding: '64px 110px 58px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Top Editorial Header + Synchronized Hero Metric */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', opacity: gridIn }}>
        <div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, letterSpacing: '0.14em', color: skin.accentBright, marginBottom: 10 }}>
            {config.eyebrow}
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.025em' }}>
            {config.headline}
          </div>
        </div>
        <div
          style={{
            textAlign: 'right',
            padding: '18px 30px',
            borderRadius: 20,
            backgroundColor: skin.surface,
            border: `1.5px solid ${drawP > 0.95 ? skin.accentBright : skin.border}`,
            boxShadow: drawP > 0.95 ? `0 18px 46px rgba(0,0,0,0.3), 0 0 28px ${skin.accentGlow}` : 'none',
          }}
        >
          <div style={{ fontFamily: skin.fontMono, fontSize: 74, fontWeight: 900, lineHeight: 1, color: skin.accentBright }}>
            {config.heroPrefix}
            {liveVal}
            {config.heroSuffix}
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: skin.textSecondary, marginTop: 8 }}>
            {config.heroLabel}
          </div>
        </div>
      </div>

      {/* Main Chart Card */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          marginTop: 32,
          borderRadius: 26,
          backgroundColor: skin.surface,
          border: `1.5px solid ${skin.border}`,
          padding: '36px 24px 28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '0 24px 64px rgba(0,0,0,0.24)',
        }}
      >
        <svg viewBox="0 0 1680 560" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          <defs>
            <linearGradient id="storyAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={skin.accent} stopOpacity="0.34" />
              <stop offset="100%" stopColor={skin.accent} stopOpacity="0.01" />
            </linearGradient>
            <clipPath id="storyRevealClip">
              <rect x="0" y="0" width={headX.toFixed(1)} height="560" />
            </clipPath>
          </defs>

          {/* Horizontal Gridlines */}
          {[90, 200, 310, 420, 510].map((gy, idx) => (
            <g key={gy} opacity={gridIn}>
              <line
                x1="60"
                y1={gy}
                x2="1620"
                y2={gy}
                stroke={idx === 4 ? skin.borderStrong : skin.border}
                strokeWidth={idx === 4 ? 2 : 1.5}
                strokeDasharray={idx === 4 ? 'none' : '6 8'}
              />
            </g>
          ))}

          {/* Clipped Gradient Area + Main Story Curve */}
          <g clipPath="url(#storyRevealClip)">
            <path d={areaD} fill="url(#storyAreaGrad)" />
            <path d={lineD} fill="none" stroke={skin.accentBright} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Inflection Milestone Pin & Floating Callout */}
          {milePop > 0.01 && (
            <g opacity={Math.min(1, milePop)}>
              <line
                x1={POINTS[3][0]}
                y1={POINTS[3][1]}
                x2={POINTS[3][0]}
                y2="510"
                stroke={skin.accent}
                strokeWidth="2.5"
                strokeDasharray="7 6"
              />
              <circle cx={POINTS[3][0]} cy={POINTS[3][1]} r={11 * milePop} fill={skin.surface} stroke={skin.accentBright} strokeWidth="4.5" />
              <g transform={`translate(${POINTS[3][0]}, ${(POINTS[3][1] - 92 - (1 - milePop) * 18).toFixed(1)})`}>
                <rect x="-152" y="-36" width="304" height="72" rx="14" fill={skin.surfaceElevated} stroke={skin.borderStrong} strokeWidth="2" />
                <text x="0" y="-6" textAnchor="middle" fill={skin.accentBright} fontSize="16" fontWeight="800" fontFamily={skin.fontMono}>
                  {config.milestoneLabel}
                </text>
                <text x="0" y="22" textAnchor="middle" fill={skin.textPrimary} fontSize="24" fontWeight="900" fontFamily={skin.fontMono}>
                  {config.milestoneValue}
                </text>
              </g>
            </g>
          )}

          {/* Leading Glowing Beacon Dot */}
          {drawP > 0.01 && (
            <g>
              <circle cx={headPt.x} cy={headPt.y} r="22" fill={skin.accentGlow} opacity="0.48" />
              <circle cx={headPt.x} cy={headPt.y} r="9" fill={skin.accentBright} stroke="#FFFFFF" strokeWidth="3" />
            </g>
          )}

          {/* Peak Summit Tag */}
          {peakPop > 0.02 && (
            <g transform={`translate(${POINTS[6][0] - 110}, ${(POINTS[6][1] - 44).toFixed(1)})`} opacity={Math.min(1, peakPop)}>
              <rect x="-78" y="-22" width="156" height="44" rx="22" fill={skin.accent} />
              <text x="0" y="7" textAnchor="middle" fill={skin.accentContrastText} fontSize="20" fontWeight="900" fontFamily={skin.fontMono}>
                PEAK {config.heroPrefix}{config.heroNumber}{config.heroSuffix}
              </text>
            </g>
          )}

          {/* X-Axis Labels */}
          {config.xLabels.slice(0, 7).map((lbl, idx) => (
            <text
              key={lbl}
              x={POINTS[idx][0]}
              y="546"
              textAnchor="middle"
              fill={idx === 3 && milePop > 0.3 ? skin.accentBright : skin.textMuted}
              fontSize="18"
              fontWeight={idx === 3 ? '900' : '700'}
              fontFamily={skin.fontMono}
              opacity={gridIn}
            >
              {lbl}
            </text>
          ))}
        </svg>
      </div>
    </AbsoluteFill>
  );
}
