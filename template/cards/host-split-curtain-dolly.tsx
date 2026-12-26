import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  hostName: '林致远 · 创意总监',
  hostRole: 'LIVE KEYNOTE COMMENTARY',
  hostImage: '',
  reels: [
    { index: '01', tag: 'ARCHITECTURAL STAGE', title: '空间秩序与光影张力', desc: '建筑级景深构图，赋予镜头呼吸感', image: '' },
    { index: '02', tag: 'FLAGSHIP MOBILITY', title: '空气动力流体美学', desc: '高反差商业布光，直出影院级质感', image: '' },
    { index: '03', tag: 'PRECISION CRAFT', title: '微米级雕塑细节', desc: '钛金属与光学棱镜的真实物理反射', image: '' },
  ],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 192,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutQuart = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 8 * v * v * v * v : 1 - Math.pow(-2 * v + 2, 4) / 2;
};

export default function HostSplitCurtainDolly({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const skin = getSkin(skinId);

  const t = frame / fps;
  const u = clamp01(frame / Math.max(1, durationInFrames - 1));

  // Smooth curtain split: Host fills 100% -> glides gracefully into Left 38% dignified portrait window
  const splitP = easeInOutQuart((u - 0.14) / 0.22);
  const hostWidthPct = 100 - splitP * 62; // 100% -> 38%
  const hostScale = 1.02 + u * 0.06;

  // Right 62% Cinema Reel progression across 3 acts
  const reelCount = Math.max(1, config.reels.length);
  const reelU = clamp01((u - 0.26) / 0.72);
  const reelPos = reelU * (reelCount - 1);
  const activeIdx = Math.min(reelCount - 1, Math.round(reelPos));
  const activeReel = config.reels[activeIdx] || config.reels[0];
  const captionIn = easeOutCubic((u - 0.30) / 0.14);

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* RIGHT 62% CINEMA SHOWCASE REEL (Revealed behind sliding curtain) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${hostWidthPct.toFixed(2)}%`,
          right: 0,
          overflow: 'hidden',
          backgroundColor: skin.bg,
        }}
      >
        {config.reels.map((reel, idx) => {
          const dist = Math.abs(reelPos - idx);
          const w = Math.exp(-(dist * dist) / 0.26);
          const localScale = 1.04 + u * 0.07 + (1 - w) * 0.04;
          return (
            <AbsoluteFill key={reel.index} style={{ opacity: clamp01(w) }}>
              {reel.image ? (
                <Img
                  src={reel.image}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: `scale(${localScale.toFixed(4)})`,
                  }}
                />
              ) : (
                <AbsoluteFill
                  style={{
                    background: `radial-gradient(circle at 60% 40%, ${skin.accentSoft}, ${skin.bg})`,
                  }}
                />
              )}
            </AbsoluteFill>
          );
        })}

        {/* Cinema scrim for readable editorial caption */}
        <AbsoluteFill
          style={{
            background: 'linear-gradient(180deg, rgba(6,9,15,0.42) 0%, transparent 40%, rgba(6,9,15,0.84) 100%)',
          }}
        />

        {/* Top 3-Segment Story Progress Bar */}
        <div
          style={{
            position: 'absolute',
            top: 38,
            left: 48,
            right: 48,
            display: 'flex',
            gap: 10,
            opacity: splitP,
          }}
        >
          {config.reels.map((r, i) => {
            const segFill = clamp01(reelPos - i + 0.5);
            return (
              <div key={`p-${r.index}`} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.22)', overflow: 'hidden' }}>
                <div style={{ width: `${(segFill * 100).toFixed(1)}%`, height: '100%', backgroundColor: skin.accentBright }} />
              </div>
            );
          })}
        </div>

        {/* Bottom Floating Editorial Card */}
        <div
          style={{
            position: 'absolute',
            left: 48,
            right: 48,
            bottom: 48,
            padding: '28px 34px',
            borderRadius: 22,
            backgroundColor: 'rgba(10, 14, 22, 0.78)',
            border: `1px solid ${skin.borderStrong}`,
            opacity: captionIn * splitP,
            transform: `translateY(${((1 - captionIn) * 26).toFixed(1)}px)`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 900, letterSpacing: '0.18em', color: skin.accentBright }}>
              SCENE {activeReel.index} · {activeReel.tag}
            </span>
            <span style={{ fontFamily: skin.fontMono, fontSize: 14, fontWeight: 700, color: '#94A3B8' }}>
              0{activeIdx + 1} / 0{reelCount}
            </span>
          </div>
          <div style={{ fontSize: 44, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.12 }}>
            {activeReel.title}
          </div>
          <div style={{ fontSize: 20, color: '#CBD5E1', marginTop: 10 }}>
            {activeReel.desc}
          </div>
        </div>
      </div>

      {/* LEFT FULL-HEIGHT PRESENTER CURTAIN PANEL (100% -> 38%) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: `${hostWidthPct.toFixed(2)}%`,
          overflow: 'hidden',
          backgroundColor: '#0E121B',
          boxShadow: splitP > 0.02 ? '24px 0 68px rgba(0, 0, 0, 0.65)' : 'none',
          zIndex: 10,
        }}
      >
        {config.hostImage ? (
          <Img
            src={config.hostImage}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 22%',
              transform: `scale(${hostScale.toFixed(4)})`,
            }}
          />
        ) : (
          <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 30%, ${skin.surfaceElevated}, ${skin.bg})` }} />
        )}

        {/* Warm Editorial Bottom Vignette */}
        <AbsoluteFill
          style={{
            background: 'linear-gradient(180deg, rgba(8,10,16,0.16) 0%, transparent 45%, rgba(8,10,16,0.86) 100%)',
          }}
        />

        {/* Live Voice Waveform + Speaker Nameplate */}
        <div
          style={{
            position: 'absolute',
            left: 40,
            right: 40,
            bottom: 48,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              alignSelf: 'flex-start',
              padding: '6px 14px',
              borderRadius: 999,
              backgroundColor: 'rgba(10, 14, 22, 0.78)',
              border: `1px solid ${skin.borderStrong}`,
            }}
          >
            {[0, 1, 2, 3, 4].map((b) => {
              const bh = 6 + Math.abs(Math.sin(t * 7.5 + b * 1.15)) * 14;
              return (
                <span
                  key={b}
                  style={{
                    width: 4,
                    height: bh,
                    borderRadius: 99,
                    backgroundColor: skin.accentBright,
                  }}
                />
              );
            })}
            <span style={{ fontFamily: skin.fontMono, fontSize: 12, fontWeight: 800, color: '#F8FAFC', letterSpacing: '0.1em', marginLeft: 6 }}>
              {config.hostRole}
            </span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF', textShadow: '0 6px 20px rgba(0,0,0,0.6)' }}>
            {config.hostName}
          </div>
        </div>

        {/* Glowing Lit Curtain Seam Rail along Right Edge */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 0,
            width: 3,
            background: `linear-gradient(180deg, transparent, ${skin.accentBright} 30%, #FFFFFF 50%, ${skin.accentBright} 70%, transparent)`,
            boxShadow: `0 0 24px ${skin.accentGlow}`,
            opacity: splitP,
          }}
        />
      </div>
    </AbsoluteFill>
  );
}
