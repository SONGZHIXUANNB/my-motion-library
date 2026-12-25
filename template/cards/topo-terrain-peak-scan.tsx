import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'TOPOGRAPHIC TELEMETRY · 3D TERRAIN SCAN',
  headline: '三轮增长主峰全景',
  peaks: [
    { id: 'PEAK 01', value: '+340%', label: '首季爆发增速', gx: 7, gy: 11 },
    { id: 'PEAK 02', value: '1.2M', label: '核心生态规模', gx: 15, gy: 8 },
    { id: 'PEAK 03', value: '99.8%', label: '峰值稳定性', gx: 22, gy: 12 },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 246,
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);

const COLS = 28;
const ROWS = 18;

function sampleHeight(gx: number, gy: number, t: number, peaks: typeof CONFIG.peaks): number {
  let h = Math.sin(gx * 0.34 + t * 0.55) * 14 + Math.cos(gy * 0.42 - t * 0.4) * 12;
  const peakAmps = [175, 235, 195];
  peaks.forEach((pk, idx) => {
    const dx = gx - pk.gx;
    const dy = gy - pk.gy;
    const d2 = dx * dx * 0.11 + dy * dy * 0.14;
    h += peakAmps[idx % 3] * Math.exp(-d2);
  });
  return h;
}

export default function TopoTerrainPeakScan({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const u = clamp(frame / Math.max(1, durationInFrames - 1), 0, 1);
  const skin = getSkin(skinId);

  const intro = easeOutCubic(clamp(u / 0.11, 0, 1));
  const yaw = ((-16 + u * 24 + Math.sin(t * 0.55) * 3) * Math.PI) / 180;
  const pitch = (31 * Math.PI) / 180;
  const scanX = -3 + u * (COLS + 7);

  const project = (gx: number, gy: number, h: number) => {
    const wx = (gx - COLS / 2) * 58;
    const wz = (gy - ROWS / 2) * 64;
    const wy = -h * (0.25 + 0.75 * intro);
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const rx = wx * cy + wz * sy;
    const rz = -wx * sy + wz * cy;
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const ry = wy * cp - rz * sp;
    const pz = wy * sp + rz * cp;
    const persp = 1520 / (1520 - pz * 0.75);
    return {
      sx: 960 + rx * persp,
      sy: 665 + ry * persp,
      depth: pz,
    };
  };

  // Precompute grid projected points
  const grid: { sx: number; sy: number; h: number }[][] = [];
  for (let r = 0; r <= ROWS; r++) {
    const row: { sx: number; sy: number; h: number }[] = [];
    for (let c = 0; c <= COLS; c++) {
      const h = sampleHeight(c, r, t, config.peaks);
      const p = project(c, r, h);
      row.push({ sx: p.sx, sy: p.sy, h });
    }
    grid.push(row);
  }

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
      {/* Top HUD */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 68,
          right: 68,
          zIndex: 25,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: intro,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.borderStrong}`,
            fontFamily: skin.fontMono,
            fontSize: 17,
            fontWeight: 900,
            color: skin.accentBright,
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: skin.accentBright, boxShadow: `0 0 12px ${skin.accentGlow}` }} />
          {config.eyebrow}
        </div>
        <div style={{ fontSize: 34, fontWeight: 900, color: skin.textPrimary }}>{config.headline}</div>
      </div>

      {/* 3D Topographic Wireframe Terrain */}
      <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, opacity: 0.2 + 0.8 * intro }}>
        {/* Longitudinal depth ribs */}
        {Array.from({ length: COLS + 1 }).map((_, c) => {
          const distScan = Math.abs(c - scanX);
          const scanGlow = clamp(1 - distScan / 3.2, 0, 1);
          const d = grid.map((row, r) => `${r === 0 ? 'M' : 'L'}${row[c].sx.toFixed(1)},${row[c].sy.toFixed(1)}`).join(' ');
          return (
            <path
              key={`c-${c}`}
              d={d}
              fill="none"
              stroke={scanGlow > 0.25 ? skin.accentBright : skin.border}
              strokeWidth={1.2 + scanGlow * 3.0}
              opacity={0.28 + scanGlow * 0.72}
            />
          );
        })}

        {/* Latitudinal glowing ridge lines */}
        {grid.map((row, r) => {
          const maxH = row.reduce((m, p) => Math.max(m, p.h), 0);
          const ridgeHot = clamp((maxH - 80) / 140, 0, 1);
          const d = row.map((p, c) => `${c === 0 ? 'M' : 'L'}${p.sx.toFixed(1)},${p.sy.toFixed(1)}`).join(' ');
          return (
            <path
              key={`r-${r}`}
              d={d}
              fill="none"
              stroke={ridgeHot > 0.35 ? skin.accentBright : skin.secondary}
              strokeWidth={1.4 + ridgeHot * 2.2}
              opacity={0.24 + ridgeHot * 0.68}
            />
          );
        })}

        {/* 3 Peak Beacons & Floating Telemetry Pins */}
        {config.peaks.map((pk, idx) => {
          const h = sampleHeight(pk.gx, pk.gy, t, config.peaks);
          const base = project(pk.gx, pk.gy, h);
          const top = project(pk.gx, pk.gy, h + 150);
          const trigU = 0.16 + idx * 0.22;
          const pIn = easeOutCubic(clamp((u - trigU) / 0.15, 0, 1));
          if (pIn <= 0.01) return null;
          const pinY = base.sy + (top.sy - base.sy) * pIn;
          const pulse = (t * 0.9 + idx * 0.33) % 1;

          return (
            <g key={pk.id} opacity={pIn}>
              {/* Pulse Ring on Peak Summit */}
              <ellipse
                cx={base.sx}
                cy={base.sy}
                rx={12 + pulse * 44}
                ry={(12 + pulse * 44) * 0.42}
                fill="none"
                stroke={skin.accentBright}
                strokeWidth="2.4"
                opacity={(1 - pulse) * 0.85}
              />
              {/* Vertical Beam Stem */}
              <line x1={base.sx} y1={base.sy} x2={base.sx} y2={pinY} stroke={skin.accentBright} strokeWidth="3" strokeDasharray="6 6" />
              <circle cx={base.sx} cy={base.sy} r="7" fill="#FFFFFF" stroke={skin.accent} strokeWidth="3" />
              {/* Floating Glass Metric Badge */}
              <g transform={`translate(${(base.sx - 122).toFixed(1)}, ${(pinY - 116).toFixed(1)})`}>
                <rect width="244" height="106" rx="18" fill={skin.surfaceGlass} stroke={skin.borderStrong} strokeWidth="2" />
                <text x="20" y="30" fill={skin.accentBright} fontFamily={skin.fontMono} fontSize="15" fontWeight="900">
                  {pk.id}
                </text>
                <text x="20" y="72" fill={skin.textPrimary} fontFamily={skin.fontMono} fontSize="38" fontWeight="900">
                  {pk.value}
                </text>
                <text x="20" y="95" fill={skin.textSecondary} fontFamily={skin.fontSans} fontSize="16" fontWeight="700">
                  {pk.label}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
}
