import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { getSkin, SkinId, ThemeSkin } from '../skins';

export interface QuadSlot {
  cam: string;
  label: string;
  mediaSrc?: string;
}

export const CONFIG: {
  focusIndex: 0 | 1 | 2 | 3;
  heroHeadline: string;
  quads: [QuadSlot, QuadSlot, QuadSlot, QuadSlot];
} = {
  focusIndex: 1,
  heroHeadline: 'CAM 02 · 光学微距特写镜头',
  quads: [
    { cam: 'CAM 01', label: '上料机械臂', mediaSrc: '' },
    { cam: 'CAM 02', label: '主刀头高速穿孔', mediaSrc: '' },
    { cam: 'CAM 03', label: '双卡盘同步旋转', mediaSrc: '' },
    { cam: 'CAM 04', label: '成品无损下料', mediaSrc: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 135,
};

const isVideoPath = (src?: string) => Boolean(src && /\.(mp4|webm|mov)(\?.*)?$/i.test(src));

function LiveCamMock({ idx, frame, skin }: { idx: number; frame: number; skin: ThemeSkin }) {
  // Staggered micro-motion bursts so no two quadrants peak on the same frame
  const beatStarts = [8, 18, 28, 38];
  const localPulse = interpolate(frame, [beatStarts[idx], beatStarts[idx] + 10, beatStarts[idx] + 22], [1, 1.09, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const bgPairs = [
    ['#1B2434', '#0A0F18'],
    ['#2E1E14', '#0F0A07'],
    ['#13262B', '#081014'],
    ['#211B2E', '#0B0912'],
  ];
  const [c1, c2] = bgPairs[idx];
  const scanX = ((frame * (7 + idx * 1.5)) % 680) - 40;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: `radial-gradient(circle at ${35 + idx * 12}% 38%, ${c1} 0%, ${c2} 80%)`,
        transform: `scale(${localPulse.toFixed(4)})`,
        overflow: 'hidden',
      }}
    >
      <svg viewBox="0 0 640 360" style={{ width: '100%', height: '100%' }}>
        <line x1="0" y1="268" x2="640" y2="268" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <rect x="76" y="106" width="488" height="162" rx="14" fill="rgba(15,23,42,0.58)" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
        <line x1={scanX} y1="90" x2={scanX} y2="280" stroke={skin.accentBright} strokeWidth="2.5" opacity="0.65" />
        <circle
          cx={210 + idx * 72 + Math.sin(frame * 0.1 + idx) * 26}
          cy="186"
          r={idx === 1 ? 48 : 34}
          fill="none"
          stroke={skin.accentBright}
          strokeWidth="3.5"
        />
        <circle
          cx={210 + idx * 72 + Math.sin(frame * 0.1 + idx) * 26}
          cy="186"
          r="10"
          fill={skin.accent}
        />
      </svg>
    </div>
  );
}

export default function QuadVideoFocus({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const skin = getSkin(skinId);

  // Seamless expansion from exact 2x2 quad rect -> full 1920x1080 (f65..f86)
  const expand = interpolate(frame, [65, 86], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const heroCreep = interpolate(frame, [86, 135], [1, 1.032], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const heroTitleOp = interpolate(frame, [82, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pad = 28;
  const gap = 18;
  const cellW = (1920 - pad * 2 - gap) / 2; // 923
  const cellH = (1080 - pad * 2 - gap) / 2; // 503

  const rects = [
    { left: pad, top: pad },
    { left: pad + cellW + gap, top: pad },
    { left: pad, top: pad + cellH + gap },
    { left: pad + cellW + gap, top: pad + cellH + gap },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#07090F', fontFamily: skin.fontSans, overflow: 'hidden' }}>
      {config.quads.map((q, idx) => {
        const isFocus = idx === config.focusIndex;
        const r = rects[idx];

        const left = isFocus ? interpolate(expand, [0, 1], [r.left, 0]) : r.left;
        const top = isFocus ? interpolate(expand, [0, 1], [r.top, 0]) : r.top;
        const width = isFocus ? interpolate(expand, [0, 1], [cellW, 1920]) : cellW;
        const height = isFocus ? interpolate(expand, [0, 1], [cellH, 1080]) : cellH;
        const radius = isFocus ? interpolate(expand, [0, 1], [20, 0]) : 20;
        const otherScale = isFocus ? 1 : interpolate(expand, [0, 1], [1, 0.94]);
        const otherOp = isFocus ? 1 : interpolate(expand, [0, 1], [1, 0.15]);

        return (
          <div
            key={q.cam}
            style={{
              position: 'absolute',
              left,
              top,
              width,
              height,
              borderRadius: radius,
              overflow: 'hidden',
              zIndex: isFocus ? 20 : 5,
              opacity: otherOp,
              transform: `scale(${otherScale.toFixed(3)})`,
              border: `${isFocus ? interpolate(expand, [0, 1], [2.5, 0]) : 1.5}px solid ${isFocus ? skin.accentBright : skin.border}`,
              boxShadow: isFocus && expand > 0.05 ? '0 32px 96px rgba(0,0,0,0.65)' : 'none',
            }}
          >
            <div style={{ width: '100%', height: '100%', transform: `scale(${(isFocus ? heroCreep : 1).toFixed(4)})` }}>
              {q.mediaSrc ? (
                isVideoPath(q.mediaSrc) ? (
                  <OffthreadVideo src={q.mediaSrc} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <Img src={q.mediaSrc} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                )
              ) : (
                <LiveCamMock idx={idx} frame={frame} skin={skin} />
              )}
            </div>

            {/* Top-left REC camera badge */}
            <div
              style={{
                position: 'absolute',
                top: isFocus ? interpolate(expand, [0, 1], [20, 44]) : 20,
                left: isFocus ? interpolate(expand, [0, 1], [22, 54]) : 22,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                padding: '7px 14px',
                borderRadius: 999,
                backgroundColor: 'rgba(8,11,18,0.74)',
                border: `1px solid ${isFocus ? skin.borderStrong : 'rgba(255,255,255,0.16)'}`,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: isFocus ? skin.accent : skin.success,
                  opacity: Math.floor((frame + idx * 5) / 14) % 2 === 0 ? 1 : 0.35,
                }}
              />
              <span style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 800, color: '#F8FAFC', letterSpacing: '0.08em' }}>
                {q.cam} · {q.label}
              </span>
            </div>

            {/* Full-screen hero headline overlay */}
            {isFocus && heroTitleOp > 0.01 && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: '64px 72px 54px',
                  background: 'linear-gradient(to top, rgba(7,10,16,0.88) 0%, transparent 100%)',
                  opacity: heroTitleOp,
                  transform: `translateY(${((1 - heroTitleOp) * 20).toFixed(1)}px)`,
                }}
              >
                <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, color: skin.accentBright, letterSpacing: '0.14em', marginBottom: 10 }}>
                  FULL-FRAME FOCUS TAKEOVER
                </div>
                <div style={{ fontSize: 56, fontWeight: 900, color: '#F8FAFC', letterSpacing: '-0.02em' }}>
                  {config.heroHeadline}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
