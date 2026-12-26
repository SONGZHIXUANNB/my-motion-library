import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export type CaptionWord = {
  text: string;
  startSec: number;
  endSec: number;
  emphasis?: boolean;
};

export type CaptionLine = {
  startSec: number;
  endSec: number;
  words: CaptionWord[];
};

export const CONFIG = {
  transparentBackdrop: false,
  backdropImage: '',
  onDarkFootage: true,
  bottomOffsetPx: 126,
  lensTag: 'f/1.4 · OPTICAL RACK FOCUS',
  lines: [
    {
      startSec: 0.15,
      endSec: 2.5,
      words: [
        { text: '真正高级的画面，', startSec: 0.18, endSec: 0.85 },
        { text: '从不靠堆砌特效，', startSec: 0.85, endSec: 1.52 },
        { text: '而是', startSec: 1.52, endSec: 1.76 },
        { text: '克制与呼吸', startSec: 1.76, endSec: 2.45, emphasis: true },
      ],
    },
    {
      startSec: 2.55,
      endSec: 5.2,
      words: [
        { text: '让每一帧光影，', startSec: 2.6, endSec: 3.25 },
        { text: '精准落在', startSec: 3.25, endSec: 3.68 },
        { text: '观众心拍之上', startSec: 3.68, endSec: 4.68, emphasis: true },
        { text: '。', startSec: 4.68, endSec: 5.1 },
      ],
    },
  ] as CaptionLine[],
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 156,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeOutQuart = (x: number) => 1 - Math.pow(1 - clamp01(x), 4);
const easeInOutCubic = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
};

export default function CinemaRackFocusCaption({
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
  const useLightText = config.transparentBackdrop ? config.onDarkFootage : !skin.isLight;
  const baseTextColor = useLightText ? '#F8FAFC' : '#0F172A';
  const accentTextColor = useLightText ? skin.accentBright : skin.accent;

  // Determine active line index for smooth focal scale bar
  const activeIdx = Math.max(
    0,
    config.lines.reduce((acc, ln, i) => (t >= ln.startSec - 0.12 ? i : acc), 0),
  );
  const focalProgress =
    config.lines.length <= 1
      ? u
      : clamp01(activeIdx / Math.max(1, config.lines.length - 1)) * 0.72 + u * 0.28;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: config.transparentBackdrop ? 'transparent' : skin.bg,
        fontFamily: skin.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* Optional Atmospheric Cinema Backdrop (hidden in transparent overlay mode) */}
      {!config.transparentBackdrop ? (
        <>
          {config.backdropImage ? (
            <Img
              src={config.backdropImage}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: skin.isLight
                  ? 'brightness(1.18) contrast(0.92) saturate(0.72)'
                  : 'brightness(0.54) contrast(1.06) saturate(0.95)',
                transform: `translate3d(${(-u * 14).toFixed(1)}px, 0, 0) scale(${(1.03 + u * 0.065).toFixed(4)})`,
              }}
            />
          ) : (
            <AbsoluteFill
              style={{
                background: skin.isLight
                  ? 'radial-gradient(circle at 50% 24%, #FFFFFF 0%, #E7EEF8 100%)'
                  : `radial-gradient(circle at 50% 28%, ${skin.surfaceElevated} 0%, ${skin.bg} 100%)`,
              }}
            />
          )}

          {/* Soft Cinematic Full-Height Vignette / Daylight Mist Scrim */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: skin.isLight
                ? 'linear-gradient(180deg, rgba(244,247,251,0.82) 0%, rgba(244,247,251,0.18) 22%, rgba(244,247,251,0.22) 38%, rgba(244,247,251,0.82) 62%, rgba(244,247,251,0.98) 100%)'
                : 'linear-gradient(180deg, rgba(6,8,14,0.42) 0%, rgba(6,8,14,0) 24%, rgba(6,8,14,0) 36%, rgba(6,8,14,0.72) 66%, rgba(6,8,14,0.96) 100%)',
              pointerEvents: 'none',
            }}
          />

          {/* Subtle Optical Lens Tag (Demo / Standalone Presentation Only) */}
          <div
            style={{
              position: 'absolute',
              top: 42,
              left: 72,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              fontFamily: skin.fontMono,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.22em',
              color: useLightText ? 'rgba(248,250,252,0.82)' : 'rgba(15,23,42,0.82)',
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: skin.accent,
                boxShadow: `0 0 12px ${skin.accentGlow}`,
              }}
            />
            {config.lensTag}
          </div>
        </>
      ) : (
        /* Ultra-subtle translucent feather scrim behind transparent captions for footage readability */
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 320,
            background: useLightText
              ? 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(4,6,12,0.52) 100%)'
              : 'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(244,247,251,0.68) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* DUAL-DEPTH RACK FOCUS CAPTION STAGE */}
      <div
        style={{
          position: 'absolute',
          left: 112,
          right: 112,
          bottom: config.bottomOffsetPx,
          height: 210,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {config.lines.map((line, lineIdx) => {
          const nextLine = config.lines[lineIdx + 1];
          const nextNextLine = config.lines[lineIdx + 2];

          const enterP = easeOutCubic((t - (line.startSec - 0.34)) / 0.56);
          if (enterP <= 0.001) return null;

          // When next line starts, gracefully float upward into out-of-focus bokeh plane
          const recedeStart = nextLine ? nextLine.startSec - 0.12 : line.endSec + 99;
          const recedeP = nextLine ? easeInOutCubic((t - recedeStart) / 0.62) : 0;

          // If two lines ahead arrive, dissolve gently from upper bokeh plane
          const retireStart = nextNextLine ? nextNextLine.startSec - 0.15 : 9999;
          const retireP = nextNextLine ? easeInOutCubic((t - retireStart) / 0.45) : 0;

          const breathY = Math.sin(t * 1.05 + lineIdx) * 3.0;
          const yPos = (1 - enterP) * 30 - recedeP * 88 + breathY;
          const scale = 1 - recedeP * 0.16;
          const lineBlur = (1 - enterP) * 4.5 + recedeP * 2.8;
          const lineOpacity = enterP * (1 - recedeP * 0.72) * (1 - retireP);

          if (lineOpacity <= 0.005) return null;

          return (
            <div
              key={lineIdx}
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'baseline',
                flexWrap: 'wrap',
                transform: `translate3d(0, ${yPos.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
                opacity: lineOpacity,
                filter: lineBlur > 0.08 ? `blur(${lineBlur.toFixed(2)}px)` : 'none',
                transformOrigin: 'center bottom',
              }}
            >
              {line.words.map((w, wIdx) => {
                // Smooth optical focus-pull per word (zero scale bounce!)
                const focusP = easeOutCubic((t - w.startSec) / 0.36);
                const empLineP = w.emphasis ? easeOutQuart((t - w.startSec) / 0.44) : 0;

                const wordOpacity = 0.32 + 0.68 * focusP;
                const wordBlur = (1 - focusP) * 2.2;
                const wordShiftY = (1 - focusP) * 4.5;
                const trackingEm = w.emphasis ? 0.055 * empLineP : 0.012;

                const isHighlighted = Boolean(w.emphasis && focusP > 0.06);

                return (
                  <span
                    key={wIdx}
                    style={{
                      position: 'relative',
                      display: 'inline-block',
                      fontSize: 54,
                      fontWeight: w.emphasis ? 800 : 600,
                      lineHeight: 1.38,
                      letterSpacing: `${trackingEm.toFixed(4)}em`,
                      color: isHighlighted ? accentTextColor : baseTextColor,
                      opacity: wordOpacity,
                      transform: `translate3d(0, ${wordShiftY.toFixed(1)}px, 0)`,
                      filter: wordBlur > 0.06 ? `blur(${wordBlur.toFixed(2)}px)` : 'none',
                      textShadow: useLightText
                        ? isHighlighted
                          ? `0 6px 26px rgba(0,0,0,0.72), 0 0 28px ${skin.accentGlow}`
                          : '0 6px 24px rgba(0,0,0,0.78)'
                        : 'none',
                      paddingLeft: w.emphasis ? 4 : 0,
                      paddingRight: w.emphasis ? 4 : 0,
                    }}
                  >
                    {w.text}

                    {/* Razor-thin glowing optical hairline underline on emphasis words */}
                    {w.emphasis && empLineP > 0.01 ? (
                      <span
                        style={{
                          position: 'absolute',
                          left: 4,
                          right: 4,
                          bottom: 2,
                          height: 3,
                          borderRadius: 2,
                          background: `linear-gradient(90deg, transparent 0%, ${skin.accent} 28%, ${skin.accentBright} 100%)`,
                          boxShadow: useLightText ? `0 0 14px ${skin.accentGlow}` : 'none',
                          transformOrigin: 'left center',
                          transform: `scaleX(${empLineP.toFixed(4)})`,
                          opacity: (1 - recedeP * 0.65) * Math.min(1, empLineP * 1.4),
                        }}
                      />
                    ) : null}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Subtle Bottom Optical Focus Ring Scale (Standalone / Gallery Mode Only) */}
      {!config.transparentBackdrop ? (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 42,
            transform: 'translateX(-50%)',
            width: 392,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            opacity: 0.84,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 2.5,
              backgroundColor: useLightText ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.20)',
              borderRadius: 2,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: `${(focalProgress * 100).toFixed(1)}%`,
                background: `linear-gradient(90deg, transparent, ${skin.accent})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: -4,
                left: `${(focalProgress * 100).toFixed(1)}%`,
                width: 11,
                height: 11,
                borderRadius: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: skin.accentBright,
                boxShadow: `0 0 14px ${skin.accentGlow}`,
              }}
            />
          </div>
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: skin.fontMono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.18em',
              color: useLightText ? 'rgba(255,255,255,0.62)' : 'rgba(15,23,42,0.64)',
            }}
          >
            <span>0.8m</span>
            <span>1.4m · FOCUS</span>
            <span>∞</span>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
}
