import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'TOPOLOGY GRAPH · ECOSYSTEM NETWORK',
  headline: '全球 AI 算力供应链：核心枢纽与生态网络',
  hubLabel: '核心算力底座',
  nodes: ['晶圆代工', 'HBM 存储', '高速互连', '模型生态', '云端集群', '端侧终端'],
  statNodes: 1480,
  statLinks: 8620,
  statNodesLabel: '活跃生态节点',
  statLinksLabel: '实时协同关联',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 144,
};

const HUB = { x: 840, y: 310 };
const SAT_POS: [number, number][] = [
  [360, 140],
  [1290, 130],
  [260, 380],
  [1400, 360],
  [500, 520],
  [1160, 510],
];
const CROSS_EDGES: [number, number][] = [
  [0, 2],
  [1, 3],
  [2, 4],
  [3, 5],
  [4, 5],
  [0, 1],
];

export default function NetworkConstellationGraph({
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
  const hubPop = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 14, stiffness: 150 } });
  const crossP = interpolate(frame, [74, 106], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const countP = interpolate(frame, [20, 108], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const pulse = 1 + Math.sin(frame * 0.12) * 0.06;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        padding: '56px 110px 54px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', opacity: headIn }}>
        <div>
          <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, letterSpacing: '0.16em', color: skin.accentBright, marginBottom: 10 }}>
            {config.eyebrow}
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, color: skin.textPrimary, letterSpacing: '-0.02em' }}>
            {config.headline}
          </div>
        </div>
        {/* Live Topology Counter */}
        <div
          style={{
            display: 'flex',
            gap: 28,
            padding: '16px 28px',
            borderRadius: 18,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.borderStrong}`,
          }}
        >
          <div>
            <div style={{ fontFamily: skin.fontMono, fontSize: 38, fontWeight: 900, color: skin.accentBright, lineHeight: 1 }}>
              {Math.round(config.statNodes * countP).toLocaleString()}
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: skin.textSecondary, marginTop: 6 }}>{config.statNodesLabel}</div>
          </div>
          <div style={{ width: 1, backgroundColor: skin.border }} />
          <div>
            <div style={{ fontFamily: skin.fontMono, fontSize: 38, fontWeight: 900, color: skin.secondary, lineHeight: 1 }}>
              {Math.round(config.statLinks * countP).toLocaleString()}
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: skin.textSecondary, marginTop: 6 }}>{config.statLinksLabel}</div>
          </div>
        </div>
      </div>

      {/* Main Constellation SVG Canvas */}
      <div
        style={{
          flex: 1,
          marginTop: 22,
          borderRadius: 26,
          backgroundColor: skin.surfaceGlass,
          border: `1.5px solid ${skin.border}`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <svg viewBox="0 0 1680 640" style={{ width: '100%', height: '100%' }}>
          {/* Cross Ecosystem Edges */}
          {CROSS_EDGES.map(([a, b], idx) => (
            <line
              key={idx}
              x1={SAT_POS[a][0]}
              y1={SAT_POS[a][1]}
              x2={SAT_POS[b][0]}
              y2={SAT_POS[b][1]}
              stroke={skin.borderStrong}
              strokeWidth="2"
              strokeDasharray="6 8"
              opacity={crossP * 0.6}
            />
          ))}

          {/* Primary Radial Spoke Lines + Traveling Signal Packets */}
          {SAT_POS.map(([sx, sy], idx) => {
            const p = interpolate(frame, [20 + idx * 8, 46 + idx * 8], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            const cx = HUB.x + (sx - HUB.x) * p;
            const cy = HUB.y + (sy - HUB.y) * p;
            const pktT = ((frame - 20 - idx * 8) % 45) / 45;
            const px = HUB.x + (sx - HUB.x) * Math.max(0, pktT);
            const py = HUB.y + (sy - HUB.y) * Math.max(0, pktT);

            return (
              <g key={idx}>
                <line x1={HUB.x} y1={HUB.y} x2={cx} y2={cy} stroke={skin.accentBright} strokeWidth="3.5" opacity={p * 0.85} />
                {p > 0.95 && pktT >= 0 && (
                  <circle cx={px} cy={py} r="6.5" fill={skin.secondary} opacity={Math.sin(pktT * Math.PI)} />
                )}
              </g>
            );
          })}

          {/* Satellite Nodes */}
          {SAT_POS.map(([sx, sy], idx) => {
            const np = spring({ frame: Math.max(0, frame - (38 + idx * 8)), fps, config: { damping: 14, stiffness: 160 } });
            const label = config.nodes[idx] ?? `节点 ${idx + 1}`;
            return (
              <g key={idx} transform={`translate(${sx}, ${sy}) scale(${np})`} opacity={np}>
                <circle r="36" fill={skin.surfaceElevated} stroke={skin.secondary} strokeWidth="3" />
                <circle r="12" fill={skin.secondary} />
                <rect x="-86" y="46" width="172" height="44" rx="12" fill={skin.surface} stroke={skin.borderStrong} strokeWidth="1.5" />
                <text x="0" y="75" textAnchor="middle" fill={skin.textPrimary} fontSize="22" fontWeight="800" fontFamily={skin.fontSans}>
                  {label}
                </text>
              </g>
            );
          })}

          {/* Center Hub Node */}
          <g transform={`translate(${HUB.x}, ${HUB.y}) scale(${hubPop})`}>
            <circle r={98 * pulse} fill={skin.accentSoft} opacity="0.55" />
            <circle r="68" fill={skin.surfaceElevated} stroke={skin.accentBright} strokeWidth="5" />
            <circle r="18" fill={skin.accentBright} />
            <rect x="-112" y="84" width="224" height="48" rx="24" fill={skin.accent} />
            <text x="0" y="116" textAnchor="middle" fill={skin.accentContrastText} fontSize="24" fontWeight="900" fontFamily={skin.fontSans}>
              {config.hubLabel}
            </text>
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
}
