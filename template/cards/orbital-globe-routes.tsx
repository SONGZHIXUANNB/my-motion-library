import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'GLOBAL INFRASTRUCTURE · ORBITAL TELEMETRY',
  headline: '全球实时算力网络',
  subline: '5 大核心洲际枢纽 · 跨洋骨干毫秒级互联',
  kpis: [
    { label: 'GLOBAL NODES', value: '148+', desc: '覆盖 42 个国家与地区' },
    { label: 'AVG LATENCY', value: '18 ms', desc: '跨洲骨干智能路由' },
    { label: 'AVAILABILITY', value: '99.99%', desc: '全天候多活容灾' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 252,
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeInOutCubic = (x: number) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const HUBS = [
  { id: 'SH', name: 'SHANGHAI', lat: 31.2, lon: 121.5, ox: -138, oy: 26 },
  { id: 'TYO', name: 'TOKYO', lat: 35.7, lon: 139.7, ox: 16, oy: -28 },
  { id: 'ZRH', name: 'ZURICH', lat: 47.4, lon: 8.5, ox: 16, oy: 18 },
  { id: 'LON', name: 'LONDON', lat: 51.5, lon: -0.1, ox: -124, oy: -32 },
  { id: 'NYC', name: 'NEW YORK', lat: 40.7, lon: -74.0, ox: 16, oy: -16 },
];

const ROUTES: [number, number, number, number][] = [
  [0, 1, 0.14, 0.34],
  [0, 2, 0.24, 0.50],
  [2, 3, 0.44, 0.64],
  [3, 4, 0.54, 0.80],
];

// Deterministic stylized world landmass clusters (lat, lon)
const LAND_BOXES: [number, number, number, number, number][] = [
  // North America
  [24, 56, -126, -70, 9],
  [54, 68, -140, -90, 12],
  // South America
  [-48, 8, -76, -38, 10],
  // Europe
  [38, 62, -8, 36, 9],
  // Africa
  [-32, 32, -14, 44, 10],
  // Asia
  [12, 62, 46, 138, 9],
  // Australia
  [-36, -14, 114, 152, 10],
];

const LAND_DOTS: { lat: number; lon: number }[] = [];
for (const [lat0, lat1, lon0, lon1, step] of LAND_BOXES) {
  for (let lat = lat0; lat <= lat1; lat += step) {
    for (let lon = lon0; lon <= lon1; lon += step) {
      // Shape organic continent edges deterministically
      const h = Math.sin(lat * 0.17 + lon * 0.09) + Math.cos(lat * 0.11 - lon * 0.13);
      if (h > -0.35) LAND_DOTS.push({ lat, lon });
    }
  }
}

function latLonToVec3(latDeg: number, lonDeg: number, radius = 1): Vec3 {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: radius * Math.cos(lat) * Math.sin(lon),
    y: -radius * Math.sin(lat),
    z: radius * Math.cos(lat) * Math.cos(lon),
  };
}

function rotatePoint(p: Vec3, yaw: number, pitch: number): Vec3 {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = p.x * cy + p.z * sy;
  const z1 = -p.x * sy + p.z * cy;
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const y2 = p.y * cp - z1 * sp;
  const z2 = p.y * sp + z1 * cp;
  return { x: x1, y: y2, z: z2 };
}

function slerpArcPoint(a: Vec3, b: Vec3, t: number, lift: number): Vec3 {
  const x = a.x * (1 - t) + b.x * t;
  const y = a.y * (1 - t) + b.y * t;
  const z = a.z * (1 - t) + b.z * t;
  const len = Math.hypot(x, y, z) || 1;
  const r = 1 + Math.sin(t * Math.PI) * lift;
  return { x: (x / len) * r, y: (y / len) * r, z: (z / len) * r };
}

export default function OrbitalGlobeRoutes({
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

  const intro = easeInOutCubic(clamp(u / 0.13, 0, 1));
  // Smooth continuous rotation from Asia-Pacific (-115 deg) across Europe to Americas (+55 deg)
  const yaw = ((-118 + u * 182) * Math.PI) / 180;
  const pitch = ((22 + Math.sin(t * 0.65) * 4.5) * Math.PI) / 180;

  const cx = 680;
  const cy = 565;
  const R = 355 * (0.86 + 0.14 * intro + u * 0.05);

  const project = (v: Vec3) => {
    const r = rotatePoint(v, yaw, pitch);
    const persp = 1 / (1 - r.z * 0.16);
    return { sx: cx + r.x * R * persp, sy: cy + r.y * R * persp, z: r.z };
  };

  // Latitude & longitude wireframe lines
  const graticules: string[] = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    let d = '';
    let drawing = false;
    for (let lon = -180; lon <= 180; lon += 10) {
      const p = project(latLonToVec3(lat, lon));
      if (p.z > -0.08) {
        d += `${drawing ? 'L' : 'M'}${p.sx.toFixed(1)},${p.sy.toFixed(1)} `;
        drawing = true;
      } else {
        drawing = false;
      }
    }
    if (d) graticules.push(d);
  }
  for (let lon = -180; lon < 180; lon += 30) {
    let d = '';
    let drawing = false;
    for (let lat = -80; lat <= 80; lat += 8) {
      const p = project(latLonToVec3(lat, lon));
      if (p.z > -0.08) {
        d += `${drawing ? 'L' : 'M'}${p.sx.toFixed(1)},${p.sy.toFixed(1)} `;
        drawing = true;
      } else {
        drawing = false;
      }
    }
    if (d) graticules.push(d);
  }

  // Satellite orbit paths
  const orbitRing = (tiltX: number, tiltZ: number, radScale: number, phaseOffset: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const vx = Math.cos(a) * radScale;
      const vy = Math.sin(a) * radScale * Math.sin(tiltX);
      const vz = Math.sin(a) * radScale * Math.cos(tiltX);
      const rx = vx * Math.cos(tiltZ) - vy * Math.sin(tiltZ);
      const ry = vx * Math.sin(tiltZ) + vy * Math.cos(tiltZ);
      const persp = 1 / (1 - vz * 0.14);
      pts.push(`${i === 0 ? 'M' : 'L'}${(cx + rx * R * persp).toFixed(1)},${(cy + ry * R * persp).toFixed(1)}`);
    }
    const satA = t * 0.95 + phaseOffset;
    const svx = Math.cos(satA) * radScale;
    const svy = Math.sin(satA) * radScale * Math.sin(tiltX);
    const svz = Math.sin(satA) * radScale * Math.cos(tiltX);
    const srx = svx * Math.cos(tiltZ) - svy * Math.sin(tiltZ);
    const sry = svx * Math.sin(tiltZ) + svy * Math.cos(tiltZ);
    const spersp = 1 / (1 - svz * 0.14);
    return {
      d: pts.join(' ') + ' Z',
      sat: { x: cx + srx * R * spersp, y: cy + sry * R * spersp, z: svz },
    };
  };

  const orb1 = orbitRing(0.42, -0.34, 1.28, 0.4);
  const orb2 = orbitRing(-0.36, 0.48, 1.40, 2.7);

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
      {/* Top Pill */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 68,
          zIndex: 20,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '10px 24px',
          borderRadius: 999,
          backgroundColor: skin.surfaceGlass,
          border: `1.5px solid ${skin.borderStrong}`,
          fontFamily: skin.fontMono,
          fontSize: 18,
          fontWeight: 900,
          color: skin.accentBright,
          opacity: intro,
        }}
      >
        <span
          style={{
            width: 11,
            height: 11,
            borderRadius: 999,
            backgroundColor: skin.accentBright,
            boxShadow: `0 0 14px ${skin.accentGlow}`,
          }}
        />
        {config.eyebrow}
      </div>

      {/* Main 3D Globe SVG */}
      <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, opacity: intro }}>
        <defs>
          <radialGradient id="globeCore" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor={skin.surfaceElevated} stopOpacity="0.96" />
            <stop offset="68%" stopColor={skin.surface} stopOpacity="0.94" />
            <stop offset="100%" stopColor={skin.bg} stopOpacity="0.98" />
          </radialGradient>
          <radialGradient id="atmoGlow" cx="50%" cy="50%" r="50%">
            <stop offset="62%" stopColor={skin.accentGlow} stopOpacity="0" />
            <stop offset="86%" stopColor={skin.accentGlow} stopOpacity="0.32" />
            <stop offset="100%" stopColor={skin.accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Atmospheric Halo */}
        <circle cx={cx} cy={cy} r={R * 1.24} fill="url(#atmoGlow)" />

        {/* Orbital Rings */}
        <path d={orb1.d} fill="none" stroke={skin.borderStrong} strokeWidth="2" strokeDasharray="8 10" opacity="0.55" />
        <path d={orb2.d} fill="none" stroke={skin.secondary} strokeWidth="1.8" strokeDasharray="5 12" opacity="0.45" />

        {/* Globe Sphere Base */}
        <circle cx={cx} cy={cy} r={R} fill="url(#globeCore)" stroke={skin.borderStrong} strokeWidth="2.5" />

        {/* Graticule Lines */}
        {graticules.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={skin.border} strokeWidth="1.4" opacity="0.7" />
        ))}

        {/* Landmass 3D Dots */}
        {LAND_DOTS.map((pt, i) => {
          const p = project(latLonToVec3(pt.lat, pt.lon));
          if (p.z < -0.15) return null;
          const front = clamp((p.z + 0.15) / 1.15, 0, 1);
          return (
            <circle
              key={i}
              cx={p.sx}
              cy={p.sy}
              r={2.2 + front * 2.8}
              fill={front > 0.45 ? skin.accentBright : skin.textMuted}
              opacity={0.14 + front * 0.72}
            />
          );
        })}

        {/* Elevated Great-Circle Flight/Data Arcs */}
        {ROUTES.map(([fromIdx, toIdx, s, e], idx) => {
          const prog = easeInOutCubic(clamp((u - s) / (e - s), 0, 1));
          if (prog <= 0.005) return null;
          const vA = latLonToVec3(HUBS[fromIdx].lat, HUBS[fromIdx].lon);
          const vB = latLonToVec3(HUBS[toIdx].lat, HUBS[toIdx].lon);
          const steps = 28;
          const maxK = Math.max(1, Math.round(steps * prog));
          const pts: string[] = [];
          let head = { sx: cx, sy: cy, z: 0 };
          for (let k = 0; k <= maxK; k++) {
            const frac = (k / steps) * (prog / (maxK / steps));
            const p = project(slerpArcPoint(vA, vB, clamp(frac, 0, 1), 0.42));
            pts.push(`${k === 0 ? 'M' : 'L'}${p.sx.toFixed(1)},${p.sy.toFixed(1)}`);
            head = p;
          }
          const d = pts.join(' ');
          const arrivePulse = clamp((u - e) / 0.14, 0, 1);
          const destP = project(vB);
          return (
            <g key={idx}>
              <path d={d} fill="none" stroke={skin.accentGlow} strokeWidth="14" strokeLinecap="round" opacity="0.52" />
              <path d={d} fill="none" stroke={skin.accentBright} strokeWidth="5.2" strokeLinecap="round" />
              <path d={d} fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
              {prog < 0.99 && (
                <circle cx={head.sx} cy={head.sy} r="7.5" fill="#FFFFFF" stroke={skin.accentBright} strokeWidth="3" />
              )}
              {arrivePulse > 0 && destP.z > -0.1 && (
                <circle
                  cx={destP.sx}
                  cy={destP.sy}
                  r={10 + arrivePulse * 34}
                  fill="none"
                  stroke={skin.accentBright}
                  strokeWidth="2.8"
                  opacity={(1 - arrivePulse) * 0.85}
                />
              )}
            </g>
          );
        })}

        {/* City Hub Markers */}
        {HUBS.map((hub, i) => {
          const p = project(latLonToVec3(hub.lat, hub.lon));
          if (p.z < -0.05) return null;
          const vis = clamp((p.z + 0.05) / 0.55, 0, 1);
          const pulse = 1 + Math.sin(t * 3.2 + i * 1.4) * 0.22;
          return (
            <g key={hub.id} opacity={vis}>
              <circle cx={p.sx} cy={p.sy} r={14 * pulse} fill={skin.accentSoft} stroke={skin.accentBright} strokeWidth="1.5" />
              <circle cx={p.sx} cy={p.sy} r="5.5" fill="#FFFFFF" stroke={skin.accent} strokeWidth="2.5" />
              <rect
                x={p.sx + hub.ox}
                y={p.sy + hub.oy}
                width={124}
                height={30}
                rx={8}
                fill={skin.surfaceGlass}
                stroke={skin.borderStrong}
                strokeWidth="1.4"
              />
              <text
                x={p.sx + hub.ox + 12}
                y={p.sy + hub.oy + 20}
                fill={skin.textPrimary}
                fontFamily={skin.fontMono}
                fontSize="15"
                fontWeight="800"
              >
                {hub.name}
              </text>
            </g>
          );
        })}

        {/* Orbiting Satellites */}
        {[orb1.sat, orb2.sat].map((sat, idx) => (
          <g key={idx}>
            <circle cx={sat.x} cy={sat.y} r="12" fill={idx === 0 ? skin.accentGlow : skin.secondary} opacity="0.32" />
            <circle cx={sat.x} cy={sat.y} r="5" fill="#FFFFFF" />
          </g>
        ))}
      </svg>

      {/* Right Telemetry Tower */}
      <div
        style={{
          position: 'absolute',
          right: 84,
          top: 158,
          width: 620,
          display: 'flex',
          flexDirection: 'column',
          gap: 26,
          zIndex: 20,
          opacity: intro,
          transform: `translateY(${((1 - intro) * 30).toFixed(1)}px)`,
        }}
      >
        <div>
          <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.12, color: skin.textPrimary }}>
            {config.headline}
          </div>
          <div style={{ fontSize: 24, fontWeight: 600, color: skin.textSecondary, marginTop: 14 }}>
            {config.subline}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 12 }}>
          {config.kpis.map((kpi, idx) => {
            const kIn = easeInOutCubic(clamp((u - (0.08 + idx * 0.11)) / 0.14, 0, 1));
            const glow = 0.5 + 0.5 * Math.sin(t * 2.0 + idx * 1.1);
            return (
              <div
                key={kpi.label}
                style={{
                  padding: '24px 30px',
                  borderRadius: 22,
                  backgroundColor: skin.surfaceGlass,
                  border: `1.8px solid ${kIn > 0.6 ? skin.borderStrong : skin.border}`,
                  boxShadow: `0 18px 46px rgba(0,0,0,${skin.isLight ? '0.08' : '0.35'}), 0 0 ${(22 * kIn * glow).toFixed(1)}px ${skin.accentSoft}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  opacity: 0.35 + 0.65 * kIn,
                  transform: `translateX(${((1 - kIn) * 32).toFixed(1)}px)`,
                }}
              >
                <div>
                  <div style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 800, color: skin.accentBright, letterSpacing: '0.08em' }}>
                    {kpi.label}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 600, color: skin.textSecondary, marginTop: 8 }}>{kpi.desc}</div>
                </div>
                <div style={{ fontFamily: skin.fontMono, fontSize: 54, fontWeight: 900, color: skin.textPrimary }}>
                  {kpi.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}
