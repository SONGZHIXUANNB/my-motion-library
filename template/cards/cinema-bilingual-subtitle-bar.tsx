import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export type BilingualCue = {
  startSec: number;
  endSec: number;
  zhLead: string;
  zhAccent: string;
  zhTail: string;
  en: string;
};

export const CONFIG = {
  transparentBackdrop: false,
  backdropImage: '',
  cues: [
    {
      startSec: 0.15,
      endSec: 2.50,
      zhLead: '真正的高级感，藏在',
      zhAccent: '每一帧空间呼吸',
      zhTail: '之中。',
      en: 'TRUE LUXURY LIVES IN THE BREATH BETWEEN EVERY SINGLE FRAME.',
    },
    {
      startSec: 2.65,
      endSec: 5.05,
      zhLead: '告别拼贴模板，建立属于你的',
      zhAccent: '电影级视觉秩序',
      zhTail: '。',
      en: 'BEYOND TEMPLATES — CRAFTING YOUR OWN CINEMATIC VISUAL ORDER.',
    },
  ] as BilingualCue[],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 156,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

export default function CinemaBilingualSubtitleBar({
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
  const active = config.cues.find((c) => t >= c.startSec && t <= c.endSec) || null;

  let cueOp = 0;
  let cueY = 0;
  if (active) {
    const inP = easeOutCubic((t - active.startSec) / 0.24);
    const outP = easeOutCubic((active.endSec - t) / 0.20);
    cueOp = Math.min(inP, outP);
    cueY = (1 - inP) * 14;
  }

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: config.transparentBackdrop ? 'transparent' : '#07090F',
        fontFamily: skin.fontSans,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {!config.transparentBackdrop && (
        <>
          {config.backdropImage ? (
            <Img
              src={config.backdropImage}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0.66) contrast(1.06)',
                transform: `scale(${(1.03 + u * 0.068).toFixed(4)})`,
              }}
            />
          ) : (
            <AbsoluteFill style={{ background: skin.bgRadial }} />
          )}
          {/* Subtle 2.39:1 Cinema Letterbox Bars */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 84, backgroundColor: '#04060A' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 84, backgroundColor: '#04060A' }} />
        </>
      )}

      {/* Feathered Bottom Readability Gradient */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 300,
          background: 'linear-gradient(180deg, transparent 0%, rgba(4, 6, 10, 0.86) 100%)',
        }}
      />

      {active && (
        <div
          style={{
            position: 'absolute',
            left: 120,
            right: 120,
            bottom: 108,
            textAlign: 'center',
            opacity: cueOp,
            transform: `translate3d(0, ${cueY.toFixed(1)}px, 0)`,
          }}
        >
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: '#F8FAFC',
              letterSpacing: '0.04em',
              lineHeight: 1.32,
              textShadow: '0 4px 18px rgba(0,0,0,0.88)',
            }}
          >
            {active.zhLead}
            <span style={{ color: skin.accentBright, fontWeight: 900 }}>{active.zhAccent}</span>
            {active.zhTail}
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: skin.fontMono,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: 'rgba(226, 232, 240, 0.78)',
              textShadow: '0 3px 12px rgba(0,0,0,0.88)',
            }}
          >
            {active.en}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
}
