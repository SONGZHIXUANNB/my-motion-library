import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  eyebrow: 'KINETIC SPLIT-FLAP · MECHANICAL DISPLAY',
  phaseA: ['NEXT  ERA ', '10X FASTER'],
  phaseB: ['PURE CRAFT', 'ZERO LIMIT'],
  footer: [
    { label: 'PRECISION', value: '0.01 MM' },
    { label: 'DEPLOYMENT', value: '240+ CITIES' },
    { label: 'STATUS', value: 'ONLINE' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 234,
};

const ALPHABET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+×.-';
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const easeInOutQuart = (x: number) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
};

function pad10(str: string): string {
  const clean = str.toUpperCase().slice(0, 10);
  const left = Math.floor((10 - clean.length) / 2);
  return clean.padStart(left + clean.length, ' ').padEnd(10, ' ');
}

function getFlapState(u: number, row: number, col: number, charA: string, charB: string) {
  const stagger = (col * 0.014 + row * 0.045);
  // Wave 1: 0.05..0.38 -> settles onto charA after 6 mechanical flips
  const w1 = clamp((u - (0.04 + stagger)) / 0.24, 0, 1);
  // Wave 2: 0.52..0.84 -> flips 5 steps from charA to charB
  const w2 = clamp((u - (0.50 + stagger)) / 0.22, 0, 1);

  const idxA = Math.max(0, ALPHABET.indexOf(charA));
  const idxB = Math.max(0, ALPHABET.indexOf(charB));

  if (u < 0.48) {
    const steps = 6;
    const prog = easeOutCubic(w1) * steps;
    const stepIdx = Math.floor(prog);
    const frac = prog - stepIdx;
    if (stepIdx >= steps) return { cur: charA, next: charA, frac: 0, active: false };
    const cFrom = ALPHABET[(idxA - (steps - stepIdx) + ALPHABET.length * 4) % ALPHABET.length];
    const cTo = stepIdx === steps - 1 ? charA : ALPHABET[(idxA - (steps - stepIdx - 1) + ALPHABET.length * 4) % ALPHABET.length];
    return { cur: cFrom, next: cTo, frac, active: w1 > 0 && w1 < 1 };
  }

  if (charA === charB) return { cur: charB, next: charB, frac: 0, active: false };
  const steps = 5;
  const prog = easeOutCubic(w2) * steps;
  const stepIdx = Math.floor(prog);
  const frac = prog - stepIdx;
  if (stepIdx >= steps) return { cur: charB, next: charB, frac: 0, active: false };
  const cFrom = stepIdx === 0 ? charA : ALPHABET[(idxB - (steps - stepIdx) + ALPHABET.length * 4) % ALPHABET.length];
  const cTo = stepIdx === steps - 1 ? charB : ALPHABET[(idxB - (steps - stepIdx - 1) + ALPHABET.length * 4) % ALPHABET.length];
  return { cur: cFrom, next: cTo, frac, active: w2 > 0 && w2 < 1 };
}

export default function SplitFlapKineticBoard({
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

  const intro = easeInOutQuart(clamp(u / 0.10, 0, 1));
  const rowA = config.phaseA.map(pad10);
  const rowB = config.phaseB.map(pad10);

  const isPhaseB = u > 0.56;
  const camZ = -180 * (1 - intro) + u * 62 + Math.sin(t * 1.1) * 14;
  const rotY = Math.sin(t * 0.72) * 3.8 + (isPhaseB ? 2.2 : -2.2) * Math.sin(u * Math.PI);
  const rotX = 8 * (1 - intro) + 4.5 + Math.sin(t * 0.58) * 1.8;
  const sheenPos = ((u * 2.2) % 1) * 140 - 20;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
        perspective: 2000,
      }}
    >
      {/* Top HUD */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 72,
          right: 72,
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
            gap: 14,
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.borderStrong}`,
            fontFamily: skin.fontMono,
            fontSize: 18,
            fontWeight: 900,
            color: skin.accentBright,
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
        <div
          style={{
            padding: '8px 20px',
            borderRadius: 999,
            backgroundColor: skin.surfaceGlass,
            border: `1.5px solid ${skin.border}`,
            fontFamily: skin.fontMono,
            fontSize: 16,
            fontWeight: 900,
            color: skin.textSecondary,
          }}
        >
          {isPhaseB ? 'BOARD 02 / 02' : 'BOARD 01 / 02'}
        </div>
      </div>

      {/* 3D Mechanical Chassis */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformStyle: 'preserve-3d',
          opacity: intro,
        }}
      >
        <div
          style={{
            position: 'relative',
            padding: '54px 56px 42px',
            borderRadius: 34,
            backgroundColor: skin.surface,
            border: `2.5px solid ${skin.borderStrong}`,
            boxShadow: `0 42px 110px rgba(0,0,0,${skin.isLight ? '0.16' : '0.66'}), 0 0 60px ${skin.accentSoft}`,
            transformStyle: 'preserve-3d',
            transform: `translate3d(0, 14px, ${camZ.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`,
            overflow: 'hidden',
          }}
        >
          {/* Ambient Brushed Metal Sheen */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(115deg, transparent ${(sheenPos - 18).toFixed(1)}%, rgba(255,255,255,${skin.isLight ? '0.28' : '0.07'}) ${sheenPos.toFixed(1)}%, transparent ${(sheenPos + 18).toFixed(1)}%)`,
              pointerEvents: 'none',
              zIndex: 20,
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            {[0, 1].map((row) => (
              <div key={row} style={{ display: 'flex', gap: 16 }}>
                {Array.from({ length: 10 }).map((_, col) => {
                  const st = getFlapState(u, row, col, rowA[row][col], rowB[row][col]);
                  const isAccentRow = row === 1;
                  const textColor = isAccentRow ? skin.accentBright : skin.textPrimary;
                  const flipDeg = -st.frac * 180;
                  const showNextOnLeaf = st.frac > 0.5;
                  const shadowAlpha = Math.sin(st.frac * Math.PI) * 0.45;

                  return (
                    <div
                      key={col}
                      style={{
                        position: 'relative',
                        width: 132,
                        height: 184,
                        borderRadius: 16,
                        backgroundColor: skin.surfaceElevated,
                        border: `1.5px solid ${st.active ? skin.borderStrong : skin.border}`,
                        boxShadow: `inset 0 2px 12px rgba(0,0,0,${skin.isLight ? '0.08' : '0.45'})`,
                        perspective: 560,
                        fontFamily: skin.fontMono,
                        fontSize: 104,
                        fontWeight: 900,
                        color: textColor,
                      }}
                    >
                      {/* Static Top Half (reveals next char as leaf drops) */}
                      <div
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          height: '50%',
                          overflow: 'hidden',
                          borderRadius: '14px 14px 0 0',
                          backgroundColor: skin.surfaceElevated,
                        }}
                      >
                        <div style={{ height: 184, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {st.next}
                        </div>
                      </div>

                      {/* Static Bottom Half (shows current char until leaf lands) */}
                      <div
                        style={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: '50%',
                          overflow: 'hidden',
                          borderRadius: '0 0 14px 14px',
                          backgroundColor: skin.bg,
                        }}
                      >
                        <div style={{ height: 184, marginTop: -92, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {st.cur}
                        </div>
                        <div style={{ position: 'absolute', inset: 0, backgroundColor: `rgba(0,0,0,${shadowAlpha.toFixed(3)})` }} />
                      </div>

                      {/* Dynamic Folding Leaf */}
                      {st.frac > 0.005 && st.frac < 0.995 && (
                        <div
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: '50%',
                            overflow: 'hidden',
                            transformOrigin: '50% 100%',
                            transform: `rotateX(${flipDeg.toFixed(1)}deg)`,
                            borderRadius: showNextOnLeaf ? '0 0 14px 14px' : '14px 14px 0 0',
                            backgroundColor: showNextOnLeaf ? skin.bg : skin.surfaceElevated,
                            zIndex: 10,
                          }}
                        >
                          <div
                            style={{
                              height: 184,
                              marginTop: showNextOnLeaf ? -92 : 0,
                              transform: showNextOnLeaf ? 'scaleY(-1)' : 'none',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {showNextOnLeaf ? st.next : st.cur}
                          </div>
                        </div>
                      )}

                      {/* Center Mechanical Hinge Slit */}
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          right: 0,
                          top: '50%',
                          height: 4,
                          marginTop: -2,
                          backgroundColor: skin.isLight ? 'rgba(15,23,42,0.18)' : 'rgba(0,0,0,0.75)',
                          zIndex: 15,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Footer Telemetry Bar */}
          <div
            style={{
              marginTop: 34,
              paddingTop: 22,
              borderTop: `1.5px solid ${skin.border}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {config.footer.map((item, idx) => {
              const fIn = easeInOutQuart(clamp((u - (0.24 + idx * 0.14)) / 0.14, 0, 1));
              return (
                <div key={item.label} style={{ display: 'flex', alignItems: 'baseline', gap: 14, opacity: 0.3 + 0.7 * fIn }}>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 16, fontWeight: 800, color: skin.textMuted }}>
                    {item.label}
                  </span>
                  <span style={{ fontFamily: skin.fontMono, fontSize: 28, fontWeight: 900, color: idx === 2 ? skin.success : skin.textPrimary }}>
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
