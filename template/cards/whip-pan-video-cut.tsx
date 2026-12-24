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

export const CONFIG = {
  direction: 'left' as 'left' | 'right',
  shotATag: 'SHOT A · FACTORY FLOOR',
  shotATitle: '高速上料与双卡盘装夹',
  shotASrc: '',
  shotBTag: 'SHOT B · PRECISION MACRO',
  shotBTitle: '零毛刺镜面精切直出',
  shotBSrc: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 108,
};

const isVideoPath = (src?: string) => Boolean(src && /\.(mp4|webm|mov)(\?.*)?$/i.test(src));

function CinemaFootageMock({
  variant,
  tag,
  title,
  frame,
  skin,
}: {
  variant: 'A' | 'B';
  tag: string;
  title: string;
  frame: number;
  skin: ThemeSkin;
}) {
  const isA = variant === 'A';
  const bg = isA
    ? 'radial-gradient(circle at 30% 35%, #1F2D45 0%, #0A0F1A 78%)'
    : 'radial-gradient(circle at 68% 36%, #3A2215 0%, #110B08 78%)';
  const accent = isA ? skin.secondary : skin.accentBright;

  return (
    <div style={{ width: '100%', height: '100%', background: bg, position: 'relative', overflow: 'hidden' }}>
      <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <line x1="0" y1="780" x2="1920" y2="780" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
        <rect x="280" y="290" width="1360" height="490" rx="28" fill="rgba(15,23,42,0.55)" stroke="rgba(255,255,255,0.16)" strokeWidth="2.5" />
        {isA ? (
          <>
            <rect x="380" y="380" width="540" height="290" rx="16" fill="rgba(255,255,255,0.06)" />
            <circle cx={1260 + Math.sin(frame * 0.1) * 40} cy="525" r="130" fill="none" stroke={accent} strokeWidth="7" />
            <circle cx={1260 + Math.sin(frame * 0.1) * 40} cy="525" r="34" fill={accent} />
          </>
        ) : (
          <>
            <path d="M 380 560 Q 960 360 1540 560" fill="none" stroke={accent} strokeWidth="8" strokeLinecap="round" />
            <circle cx={960 + Math.cos(frame * 0.12) * 90} cy="468" r="108" fill="none" stroke={accent} strokeWidth="6" />
            <circle cx={960 + Math.cos(frame * 0.12) * 90} cy="468" r="24" fill={accent} />
          </>
        )}
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 220,
          bottom: 200,
          padding: '22px 34px',
          borderRadius: 18,
          backgroundColor: 'rgba(8,11,18,0.72)',
          border: `1.5px solid ${isA ? 'rgba(255,255,255,0.18)' : skin.borderStrong}`,
        }}
      >
        <div style={{ fontFamily: skin.fontMono, fontSize: 18, fontWeight: 800, color: accent, letterSpacing: '0.14em', marginBottom: 8 }}>
          {tag}
        </div>
        <div style={{ fontSize: 48, fontWeight: 900, color: '#F8FAFC' }}>{title}</div>
      </div>
    </div>
  );
}

export default function WhipPanVideoCut({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const skin = getSkin(skinId);

  // Strict same-direction sign: left whip => A leaves to -X, B enters from +X
  const dirSign = config.direction === 'right' ? 1 : -1;
  const distPx = 1120; // ~0.58 * 1920

  // Shot A: slow push f0..32 -> power3.in whip-out f32..45 -> overlap fade f43..52
  const aHoldScale = interpolate(frame, [0, 32], [1, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const aWhip = interpolate(frame, [32, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const aX = dirSign * distPx * aWhip;
  const aRot = dirSign * 1.4 * aWhip;
  const aBlur = 10 * aWhip;
  const aOp = interpolate(frame, [43, 52], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Shot B: enters at f43 from exact opposite side -> power3.out brake f43..54 -> rot-only settle f54..69 -> continuous slow push f54..108
  const bOp = interpolate(frame, [43, 47], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bBrake = interpolate(frame, [43, 54], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const bRecover = interpolate(frame, [54, 69], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.sin),
  });
  const bHoldCreep = interpolate(frame, [54, 108], [0, 0.036], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bX = -dirSign * distPx * (1 - bBrake);
  const bBlur = 10 * (1 - bBrake);
  // Brake brings rotation from -dirSign*1.4 to -dirSign*0.42, then 2nd-stage settle recovers ONLY rot -> 0
  const bRotBrake = -dirSign * interpolate(bBrake, [0, 1], [1.4, 0.42]);
  const bRot = frame < 54 ? bRotBrake : -dirSign * 0.42 * (1 - bRecover);
  const bScale = interpolate(bBrake, [0, 1], [1.06, 1.02]) + bHoldCreep;

  const renderShot = (src: string, variant: 'A' | 'B', tag: string, title: string) =>
    src ? (
      isVideoPath(src) ? (
        <OffthreadVideo src={src} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      )
    ) : (
      <CinemaFootageMock variant={variant} tag={tag} title={title} frame={frame} skin={skin} />
    );

  return (
    <AbsoluteFill style={{ backgroundColor: '#07090F', fontFamily: skin.fontSans, overflow: 'hidden' }}>
      {/* Shot A (oversized inset -14% so edges never bleed during whip) */}
      {aOp > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: '-14%',
            opacity: aOp,
            transform: `translateX(${aX.toFixed(1)}px) rotate(${aRot.toFixed(2)}deg) scale(${aHoldScale.toFixed(4)})`,
            filter: aBlur > 0.15 ? `blur(${aBlur.toFixed(1)}px)` : 'none',
          }}
        >
          {renderShot(config.shotASrc, 'A', config.shotATag, config.shotATitle)}
        </div>
      )}

      {/* Shot B */}
      {bOp > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: '-14%',
            opacity: bOp,
            transform: `translateX(${bX.toFixed(1)}px) rotate(${bRot.toFixed(2)}deg) scale(${bScale.toFixed(4)})`,
            filter: bBlur > 0.15 ? `blur(${bBlur.toFixed(1)}px)` : 'none',
          }}
        >
          {renderShot(config.shotBSrc, 'B', config.shotBTag, config.shotBTitle)}
        </div>
      )}

      {/* Top minimal phase indicator */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          right: 60,
          padding: '8px 18px',
          borderRadius: 999,
          backgroundColor: 'rgba(8,11,18,0.72)',
          border: `1px solid ${skin.borderStrong}`,
          fontFamily: skin.fontMono,
          fontSize: 15,
          fontWeight: 800,
          color: skin.accentBright,
          letterSpacing: '0.1em',
        }}
      >
        {frame < 32
          ? 'HOLD · SHOT A'
          : frame < 43
            ? 'WHIP OUT ◀◀'
            : frame < 54
              ? 'BRAKE & HANDOVER'
              : frame < 69
                ? 'SETTLE ROTATION'
                : 'HOLD · SHOT B'}
      </div>
    </AbsoluteFill>
  );
}
