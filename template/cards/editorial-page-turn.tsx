import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame } from 'remotion';
import { getSkin, SkinId, ThemeSkin } from '../skins';

export interface EditorialSpread {
  chapter: string;
  title: string;
  caption: string;
  imageSrc?: string;
}

export const CONFIG: {
  issue: string;
  pageA: EditorialSpread;
  pageB: EditorialSpread;
} = {
  issue: 'MONOGRAPH · ISSUE 04',
  pageA: {
    chapter: '01 · KYOTO TIMBER',
    title: '光影与木构的静谧秩序',
    caption: '自然采光穿过多层格栅，在室内投出随时间游走的几何节律',
    imageSrc: '',
  },
  pageB: {
    chapter: '02 · NORDIC GLASS',
    title: '海岸极简玻璃悬挑宅',
    caption: '大跨度超白玻消弭建筑与海平线的边界，留白即风景',
    imageSrc: '',
  },
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 120,
};

function ArchitecturalPhoto({ variant, skin }: { variant: 'A' | 'B'; skin: ThemeSkin }) {
  const isA = variant === 'A';
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: isA
          ? 'linear-gradient(145deg, #2D221B 0%, #5B4332 45%, #1D1510 100%)'
          : 'linear-gradient(155deg, #1E3242 0%, #3E6074 48%, #101E28 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg viewBox="0 0 880 620" style={{ width: '100%', height: '100%' }}>
        {isA ? (
          <>
            {/* Kyoto Warm Timber Slats & Sunbeam */}
            <polygon points="0,0 560,0 880,620 260,620" fill="rgba(255,224,178,0.16)" />
            {[110, 185, 260, 335, 410, 485, 560, 635, 710].map((x) => (
              <rect key={x} x={x} y="60" width="22" height="500" fill="rgba(28,18,12,0.58)" />
            ))}
            <rect x="0" y="470" width="880" height="150" fill="rgba(20,14,10,0.48)" />
            <circle cx="690" cy="175" r="76" fill="rgba(255,232,190,0.22)" />
          </>
        ) : (
          <>
            {/* Nordic Glass Cliff House over Sea Horizon */}
            <rect x="0" y="385" width="880" height="235" fill="rgba(14,28,38,0.68)" />
            <line x1="0" y1="385" x2="880" y2="385" stroke="rgba(255,255,255,0.34)" strokeWidth="2" />
            <rect x="130" y="210" width="540" height="145" fill="rgba(241,245,249,0.16)" stroke="rgba(255,255,255,0.55)" strokeWidth="3" />
            <rect x="96" y="196" width="620" height="18" fill="#E2E8F0" />
            <line x1="310" y1="210" x2="310" y2="355" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" />
            <line x1="495" y1="210" x2="495" y2="355" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" />
            <rect x="148" y="275" width="144" height="72" fill={skin.accentSoft} />
          </>
        )}
      </svg>
    </div>
  );
}

function EditorialPage({
  spread,
  variant,
  issue,
  skin,
  zoom,
}: {
  spread: EditorialSpread;
  variant: 'A' | 'B';
  issue: string;
  skin: ThemeSkin;
  zoom: number;
}) {
  // Paper-inspired warm editorial card surface that harmonizes with both light & dark skins
  const paperBg = variant === 'A' ? '#F6F1E9' : '#EEF3F7';
  const inkMain = '#14171F';
  const inkSub = '#475569';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: paperBg,
        color: inkMain,
        padding: '62px 84px',
        display: 'grid',
        gridTemplateColumns: '1.15fr 0.85fr',
        gap: 64,
        alignItems: 'stretch',
      }}
    >
      {/* Left Architectural Photo Plate */}
      <div style={{ borderRadius: 12, overflow: 'hidden', position: 'relative', boxShadow: '0 18px 44px rgba(15,23,42,0.16)' }}>
        <div style={{ width: '100%', height: '100%', transform: `scale(${zoom.toFixed(4)})` }}>
          {spread.imageSrc ? (
            <Img src={spread.imageSrc} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <ArchitecturalPhoto variant={variant} skin={skin} />
          )}
        </div>
      </div>

      {/* Right Editorial Typography Column */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '14px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(20,23,31,0.16)', paddingBottom: 18 }}>
          <span style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: inkSub }}>
            {issue}
          </span>
          <span style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 900, color: skin.accent }}>
            {variant === 'A' ? 'P. 01' : 'P. 02'}
          </span>
        </div>

        <div>
          <div
            style={{
              fontFamily: skin.fontMono,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: '0.14em',
              color: skin.accent,
              marginBottom: 20,
            }}
          >
            {spread.chapter}
          </div>
          <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.15, letterSpacing: '-0.025em', color: inkMain }}>
            {spread.title}
          </div>
          <div style={{ width: 64, height: 4, backgroundColor: skin.accent, margin: '30px 0' }} />
          <div style={{ fontSize: 24, lineHeight: 1.65, color: inkSub, fontWeight: 500 }}>
            {spread.caption}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: skin.fontMono, fontSize: 14, color: '#64748B', borderTop: '1px solid rgba(20,23,31,0.12)', paddingTop: 18 }}>
          <span>EDITORIAL SPREAD</span>
          <span>ARCHIVAL PRINT · 35MM</span>
        </div>
      </div>
    </div>
  );
}

export default function EditorialPageTurn({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const skin = getSkin(skinId);

  // Page turn from 0deg -> -180deg over f33..f68
  const turnP = interpolate(frame, [33, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.45, 0.02, 0.2, 1),
  });
  const angleDeg = -180 * turnP; // 0 -> -180
  const rad = Math.abs(angleDeg) * (Math.PI / 180);
  const foldMid = Math.sin(rad); // peaks at 90deg = 1.0

  const zoomA = interpolate(frame, [0, 45], [1, 1.04], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const zoomB = interpolate(frame, [52, 120], [1, 1.045], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Under-page cast shadow sweeps left as turning leaf lifts away
  const shadowSweepPct = interpolate(turnP, [0, 1], [100, 0]);
  const shadowOpacity = foldMid * 0.45;
  const showFront = Math.abs(angleDeg) < 90;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: skin.bgRadial,
        fontFamily: skin.fontSans,
        padding: '62px 92px',
        perspective: 2200,
      }}
    >
      {/* Book Spread Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: 18,
          overflow: 'hidden',
          boxShadow: '0 36px 96px rgba(0,0,0,0.48)',
          border: `1.5px solid ${skin.border}`,
        }}
      >
        {/* Bottom Layer: Page B revealed underneath */}
        <EditorialPage spread={config.pageB} variant="B" issue={config.issue} skin={skin} zoom={zoomB} />

        {/* Dynamic Cast Shadow projected by the turning leaf onto Page B */}
        {turnP > 0.01 && turnP < 0.99 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(90deg, rgba(10,14,22,${shadowOpacity.toFixed(2)}) 0%, rgba(10,14,22,${(shadowOpacity * 0.6).toFixed(2)}) ${shadowSweepPct.toFixed(1)}%, transparent ${Math.min(100, shadowSweepPct + 24).toFixed(1)}%)`,
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Top Turning Leaf: Page A rotating cleanly around left spine (NO filter on preserve-3d wrapper!) */}
        {turnP < 0.995 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
              transform: `rotateY(${angleDeg.toFixed(2)}deg)`,
            }}
          >
            {showFront ? (
              <div style={{ position: 'absolute', inset: 0 }}>
                <EditorialPage spread={config.pageA} variant="A" issue={config.issue} skin={skin} zoom={zoomA} />
                {/* Specular paper fold sheen & spine crease shading */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(90deg, rgba(0,0,0,${(foldMid * 0.22).toFixed(2)}) 0%, rgba(255,255,255,${(foldMid * 0.24).toFixed(2)}) 46%, rgba(0,0,0,${(foldMid * 0.32).toFixed(2)}) 100%)`,
                    pointerEvents: 'none',
                  }}
                />
              </div>
            ) : (
              /* Back side of turned paper leaf */
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  transform: 'rotateY(180deg)',
                  background: 'linear-gradient(90deg, #E3DCD2 0%, #F1ECE3 68%, #D6CEC3 100%)',
                }}
              />
            )}
          </div>
        )}

        {/* Subtle Book Spine Gutter Highlight on Left Edge */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 24,
            background: 'linear-gradient(90deg, rgba(0,0,0,0.22), transparent)',
            pointerEvents: 'none',
          }}
        />
      </div>
    </AbsoluteFill>
  );
}
