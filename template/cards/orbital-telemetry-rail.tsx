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
  headerTag: 'COPPER CUTTING // THREE BREAKTHROUGHS',
  nodes: [
    { num: '01', title: 'EFFICIENT', sub: 'Faster copper throughput', kind: 'efficient' as const },
    { num: '02', title: 'STABLE', sub: 'Zero back-reflection halt', kind: 'stable' as const },
    { num: '03', title: 'ECONOMICAL', sub: 'Lower cost per part', kind: 'economical' as const },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 135,
};

export default function OrbitalTelemetryRail({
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

  const arcDraw = interpolate(t, [0.1, 0.9], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const windows = [
    [0.95, 2.1],
    [2.1, 3.25],
    [3.25, 5.0],
  ];
  const offsets = [
    { x: 76, y: 180 },
    { x: 0, y: 420 },
    { x: 76, y: 660 },
  ];

  const focusWeights = windows.map(([s, e]) => {
    const up =
      t >= s
        ? spring({ frame: frame - Math.round(s * fps), fps, config: { damping: 16, stiffness: 195, mass: 0.75 } })
        : 0;
    const down =
      t >= e
        ? spring({ frame: frame - Math.round(e * fps), fps, config: { damping: 18, stiffness: 170, mass: 0.8 } })
        : 0;
    return Math.max(0, Math.min(1, up - down));
  });

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Left clear presenter safe zone indicator */}
      <div
        style={{
          position: 'absolute',
          left: 84,
          top: 140,
          bottom: 140,
          width: 760,
          borderRadius: 28,
          border: `1.5px dashed ${skin.border}`,
          background: skin.surfaceGlass,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: skin.fontMono,
          fontSize: 20,
          letterSpacing: '0.16em',
          color: skin.textMuted,
        }}
      >
        CLEAR PRESENTER SAFE ZONE
      </div>

      {/* Right sweeping 3D orbital arc spine */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="orbGradCard" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skin.secondary} />
            <stop offset="50%" stopColor={skin.accent} />
            <stop offset="100%" stopColor={skin.secondary} />
          </linearGradient>
        </defs>
        <path
          d="M 1110 140 Q 960 500 1110 860"
          stroke="url(#orbGradCard)"
          strokeWidth="3.5"
          strokeDasharray="820"
          strokeDashoffset={(1 - arcDraw) * 820}
          style={{ filter: `drop-shadow(0 0 10px ${skin.accentGlow})` }}
        />
        <path
          d="M 1138 160 Q 995 500 1138 840"
          stroke={skin.border}
          strokeWidth="1.4"
          strokeDasharray="6 8"
          opacity={arcDraw}
        />
      </svg>

      {/* Top-right mono tag */}
      <div
        style={{
          position: 'absolute',
          top: 76,
          right: 84,
          fontFamily: skin.fontMono,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: '0.24em',
          color: skin.accent,
          opacity: arcDraw,
        }}
      >
        {config.headerTag}
      </div>

      {/* 3 Borderless Orbital Nodes with Animated Micro-Charts */}
      {config.nodes.map((node, idx) => {
        const enter =
          t >= 0.25 + idx * 0.14
            ? spring({
                frame: frame - Math.round((0.25 + idx * 0.14) * fps),
                fps,
                config: { damping: 18, stiffness: 220, mass: 0.8 },
              })
            : 0;
        const f = focusWeights[idx];
        const chartProg = interpolate(t, [windows[idx][0] - 0.1, windows[idx][0] + 0.65], [0.22, 1], {
          easing: Easing.bezier(0.22, 1, 0.36, 1),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const accent = f > 0.4 ? skin.accent : skin.secondary;

        return (
          <div
            key={node.num}
            style={{
              position: 'absolute',
              left: 1036 + offsets[idx].x,
              top: offsets[idx].y,
              width: 740 - offsets[idx].x,
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              opacity: enter * interpolate(f, [0, 1], [0.6, 1]),
              transform: `translateX(${interpolate(enter, [0, 1], [54, 0]) - f * 14}px) scale(${interpolate(f, [0, 1], [0.96, 1.07]).toFixed(3)})`,
              transformOrigin: 'left center',
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                flexShrink: 0,
                background: f > 0.4 ? skin.accent : skin.bg,
                border: `3px solid ${f > 0.4 ? skin.textPrimary : skin.secondary}`,
                boxShadow: `0 0 ${Math.round(10 + f * 22)}px ${accent}`,
              }}
            />
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '18px 24px 20px',
                borderBottom: `2px solid ${f > 0.4 ? skin.accent : skin.border}`,
                background: `linear-gradient(90deg, ${f > 0.4 ? skin.accentSoft : 'transparent'}, transparent 82%)`,
                borderRadius: '10px 10px 0 0',
              }}
            >
              <div>
                <div style={{ fontFamily: skin.fontMono, fontSize: 13, fontWeight: 700, letterSpacing: '0.18em', color: accent }}>
                  NODE {node.num}
                </div>
                <div style={{ fontSize: 44, fontWeight: 900, color: skin.textPrimary, lineHeight: 1.02, marginTop: 4 }}>
                  {node.title}
                </div>
                <div style={{ fontSize: 17, color: skin.textSecondary, marginTop: 4 }}>{node.sub}</div>
              </div>

              {node.kind === 'efficient' && (
                <svg width="210" height="58" viewBox="0 0 210 58" fill="none">
                  <line x1="4" y1="50" x2="206" y2="50" stroke={skin.border} strokeWidth="1" />
                  <path
                    d="M 8 47 C 55 45, 88 35, 130 22 C 160 13, 182 8, 202 6"
                    stroke={accent}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="220"
                    strokeDashoffset={(1 - chartProg) * 220}
                  />
                  {chartProg > 0.85 && <circle cx="202" cy="6" r="4.5" fill={accent} />}
                </svg>
              )}
              {node.kind === 'stable' && (
                <svg width="210" height="58" viewBox="0 0 210 58" fill="none">
                  <rect x="86" y="18" width="118" height="22" rx="5" fill={skin.accentSoft} stroke={skin.border} />
                  <path
                    d={Array.from({ length: 32 }, (_, i) => {
                      const x = 6 + i * 6.3;
                      const dec = Math.max(0, 1 - i / 12);
                      const y = 29 + Math.sin(i * 1.15 - t * 14) * 18 * dec * dec;
                      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
                    }).join(' ')}
                    stroke={accent}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeDasharray="300"
                    strokeDashoffset={(1 - chartProg) * 300}
                  />
                  {chartProg > 0.85 && <circle cx="201" cy="29" r="4.5" fill={skin.success} />}
                </svg>
              )}
              {node.kind === 'economical' && (
                <svg width="210" height="58" viewBox="0 0 210 58" fill="none">
                  <line x1="4" y1="52" x2="206" y2="52" stroke={skin.border} strokeWidth="1" />
                  {[
                    { x: 14, h: 44, hi: false },
                    { x: 60, h: 36, hi: false },
                    { x: 106, h: 26, hi: false },
                    { x: 152, h: 15, hi: true },
                  ].map((b, bi) => {
                    const bh = Math.max(2, b.h * chartProg);
                    return <rect key={bi} x={b.x} y={52 - bh} width="32" height={bh} rx="4" fill={b.hi ? accent : skin.border} />;
                  })}
                </svg>
              )}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
