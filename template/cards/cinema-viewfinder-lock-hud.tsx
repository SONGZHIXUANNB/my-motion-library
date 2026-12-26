import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  cameraModel: 'ARRI ALEXA 35 · 4.6K RAW',
  lensSpec: '50mm T1.4 · ISO 800 · 5600K',
  subjectLabel: 'SUBJECT LOCK · 旗舰实拍真机',
  image: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 150,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

export default function CinemaViewfinderLockHud({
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
  const enterP = easeOutCubic(u / 0.14);

  // AF-C Hunting (0 -> 0.36) then crisp lock at 0.38
  const locked = u >= 0.38;
  const lockP = easeOutCubic((u - 0.36) / 0.12);
  const huntX = locked ? 0 : Math.sin(t * 7.5) * 28 * (1 - lockP);
  const huntY = locked ? 0 : Math.cos(t * 5.8) * 16 * (1 - lockP);
  const boxW = 540 - lockP * 92 + Math.sin(t * 2.2) * 4;
  const boxH = 330 - lockP * 54 + Math.sin(t * 2.2) * 3;
  const lockColor = locked ? skin.success : skin.accentBright;

  // Living breathing camera push
  const imgScale = 1.03 + u * 0.075;
  const recBlink = Math.sin(t * 5.5) > -0.25 ? 1 : 0.25;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{ backgroundColor: '#05070B', fontFamily: skin.fontMono, overflow: 'hidden' }}
    >
      {/* Real Commercial Photography / Video Base */}
      {config.image ? (
        <Img
          src={config.image}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${imgScale.toFixed(4)})`,
          }}
        />
      ) : (
        <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${skin.surfaceElevated}, ${skin.bg})` }} />
      )}
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(5,7,12,0.58) 0%, transparent 18%, transparent 80%, rgba(5,7,12,0.72) 100%)',
        }}
      />

      {/* 4 Cinema Frame Corner Brackets */}
      {[
        { top: 48, left: 60, bt: true, bl: true },
        { top: 48, right: 60, bt: true, br: true },
        { bottom: 48, left: 60, bb: true, bl: true },
        { bottom: 48, right: 60, bb: true, br: true },
      ].map((c, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            ...(c.top !== undefined ? { top: c.top } : {}),
            ...(c.bottom !== undefined ? { bottom: c.bottom } : {}),
            ...(c.left !== undefined ? { left: c.left } : {}),
            ...(c.right !== undefined ? { right: c.right } : {}),
            width: 34,
            height: 34,
            borderTop: c.bt ? '2.5px solid rgba(248,250,252,0.7)' : 'none',
            borderBottom: c.bb ? '2.5px solid rgba(248,250,252,0.7)' : 'none',
            borderLeft: c.bl ? '2.5px solid rgba(248,250,252,0.7)' : 'none',
            borderRight: c.br ? '2.5px solid rgba(248,250,252,0.7)' : 'none',
            opacity: enterP,
          }}
        />
      ))}

      {/* Top Cinema Monitor Telemetry Strip */}
      <div
        style={{
          position: 'absolute',
          top: 52,
          left: 118,
          right: 118,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: '0.14em',
          color: '#F8FAFC',
          opacity: enterP,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#EF4444' }}>
            <span style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#EF4444', opacity: recBlink, boxShadow: '0 0 12px #EF4444' }} />
            REC
          </span>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>|</span>
          <span>{config.cameraModel}</span>
        </div>
        <div style={{ color: '#CBD5E1' }}>{config.lensSpec}</div>
      </div>

      {/* Center Dynamic Autofocus Reticle Box */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '51%',
          width: boxW,
          height: boxH,
          marginLeft: -boxW / 2,
          marginTop: -boxH / 2,
          transform: `translate3d(${huntX.toFixed(1)}px, ${huntY.toFixed(1)}px, 0)`,
          opacity: enterP,
        }}
      >
        {/* 4 AF Corner L-Ticks */}
        {[
          { top: 0, left: 0, bt: true, bl: true },
          { top: 0, right: 0, bt: true, br: true },
          { bottom: 0, left: 0, bb: true, bl: true },
          { bottom: 0, right: 0, bb: true, br: true },
        ].map((c, idx) => (
          <div
            key={`af-${idx}`}
            style={{
              position: 'absolute',
              ...(c.top !== undefined ? { top: c.top } : {}),
              ...(c.bottom !== undefined ? { bottom: c.bottom } : {}),
              ...(c.left !== undefined ? { left: c.left } : {}),
              ...(c.right !== undefined ? { right: c.right } : {}),
              width: 30,
              height: 30,
              borderTop: c.bt ? `3.5px solid ${lockColor}` : 'none',
              borderBottom: c.bb ? `3.5px solid ${lockColor}` : 'none',
              borderLeft: c.bl ? `3.5px solid ${lockColor}` : 'none',
              borderRight: c.br ? `3.5px solid ${lockColor}` : 'none',
              boxShadow: locked ? `0 0 16px ${lockColor}` : 'none',
            }}
          />
        ))}

        {/* Center Micro Crosshair */}
        <div style={{ position: 'absolute', left: '50%', top: '50%', width: 22, height: 2, marginLeft: -11, marginTop: -1, backgroundColor: lockColor, opacity: 0.9 }} />
        <div style={{ position: 'absolute', left: '50%', top: '50%', width: 2, height: 22, marginLeft: -1, marginTop: -11, backgroundColor: lockColor, opacity: 0.9 }} />

        {/* Status Pill above Reticle */}
        <div
          style={{
            position: 'absolute',
            top: -42,
            left: 0,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '5px 14px',
            borderRadius: 6,
            backgroundColor: 'rgba(10, 14, 22, 0.82)',
            border: `1.5px solid ${lockColor}`,
            fontSize: 13,
            fontWeight: 900,
            letterSpacing: '0.16em',
            color: lockColor,
          }}
        >
          <span>{locked ? '● AF-C LOCKED' : '○ AF SEEKING...'}</span>
        </div>
      </div>

      {/* Bottom Monitor Strip: Live Subject Label + Live Exposure Histogram + Timecode */}
      <div
        style={{
          position: 'absolute',
          left: 118,
          right: 118,
          bottom: 52,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          opacity: enterP,
        }}
      >
        <div>
          <div style={{ fontSize: 13, color: skin.accentBright, fontWeight: 800, letterSpacing: '0.18em' }}>
            OPTICAL TRACKING ACTIVE
          </div>
          <div style={{ fontFamily: skin.fontSans, fontSize: 28, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
            {config.subjectLabel}
          </div>
        </div>

        {/* Live Luma Histogram */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 42, padding: '6px 12px', borderRadius: 8, backgroundColor: 'rgba(10,14,22,0.72)', border: '1px solid rgba(255,255,255,0.16)' }}>
            {Array.from({ length: 16 }).map((_, bi) => {
              const bell = Math.exp(-Math.pow((bi - 7.5) / 5.2, 2));
              const h = 6 + bell * 26 + Math.sin(t * 4.5 + bi * 0.7) * 4;
              return <span key={bi} style={{ width: 5, height: Math.max(4, h), borderRadius: 2, backgroundColor: bi > 12 ? skin.accentBright : '#E2E8F0', opacity: 0.85 }} />;
            })}
          </div>
          <div style={{ fontSize: 22, fontWeight: 900, color: '#FFFFFF', letterSpacing: '0.1em' }}>
            00:00:0{Math.floor(t)}:{String(Math.floor((t % 1) * 30)).padStart(2, '0')}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
