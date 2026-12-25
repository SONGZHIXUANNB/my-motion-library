import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  headerTag: 'INDUSTRY APPLICATIONS · 行业精切应用',
  brandBadge: 'NOVA · PRO SERIES',
  items: [
    { index: '01', en: 'FURNITURE', zh: '家具制造', spec: '金属椅架 · 镂空装饰板精切' },
    { index: '02', en: 'JOB SHOPS', zh: '钣金加工坊', spec: '多品种小批量 · 极速换产排料' },
    { index: '03', en: 'INTERIOR', zh: '现代空间', spec: '轻奢空间美学 · 精密结构设计' },
    { index: '04', en: 'ELEVATORS', zh: '电梯制造', spec: '镜面轿厢板 · 零毛刺高光切面' },
  ],
  finaleTitle: '全场景核心应用 · 一站式覆盖',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 144,
};

export default function RackFocusSectorFan({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const slotLen = 25;
  const startOffset = 12;
  const finaleStart = startOffset + config.items.length * slotLen;
  const isFinale = frame >= finaleStart;
  const activeIdx = isFinale
    ? -1
    : config.items.findIndex((_, i) => frame >= startOffset + i * slotLen && frame < startOffset + (i + 1) * slotLen);
  const current = activeIdx >= 0 ? config.items[activeIdx] : null;

  return (
    <AbsoluteFill
      translate="no"
      className="notranslate"
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        color: skin.textPrimary,
      }}
    >
      {/* Header */}
      <div style={{ position: 'absolute', top: 48, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, backgroundColor: skin.surfaceGlass, border: `1px solid ${skin.border}`, padding: '8px 18px', borderRadius: 8 }}>
          <div style={{ width: 9, height: 9, borderRadius: 2, backgroundColor: skin.accent }} />
          <span style={{ fontFamily: skin.fontMono, fontSize: 15, letterSpacing: '0.16em', fontWeight: 700 }}>{config.headerTag}</span>
        </div>
        <span style={{ fontFamily: skin.fontMono, fontSize: 14, color: skin.accent, border: `1px solid ${skin.borderStrong}`, backgroundColor: skin.surfaceGlass, padding: '7px 16px', borderRadius: 6 }}>
          {config.brandBadge}
        </span>
      </div>

      {/* 4 Fanned Cards with Zoom & Yield */}
      <div style={{ position: 'absolute', left: 88, right: 88, top: 140, height: 590, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, perspective: 1500 }}>
        {config.items.map((item, idx) => {
          const itemStart = startOffset + idx * slotLen;
          const appeared = frame >= itemStart - 4;
          const revealP = spring({ frame: frame - (itemStart - 4), fps, config: { damping: 18, stiffness: 220 } });
          const isFocused = activeIdx === idx;
          const focusP = spring({ frame: isFocused ? frame - itemStart : 0, fps, config: { damping: 18, stiffness: 220 } });

          let shiftX = 0;
          if (activeIdx >= 0 && !isFocused) shiftX = idx < activeIdx ? -28 : 28;
          const fanRot = (idx - 1.5) * 3;
          const tiltY = isFocused ? 0 : (idx - 1.5) * -4;
          const liftY = isFocused ? -24 * focusP : isFinale ? -6 : appeared ? 6 : 40;
          const scale = isFocused ? 1 + 0.16 * focusP : isFinale ? 1.02 : appeared ? 0.94 : 0.86;
          const op = isFinale ? 1 : isFocused ? 1 : appeared ? interpolate(revealP, [0, 1], [0, 0.52]) : 0;
          const activeColor = isFocused || isFinale ? skin.accent : skin.secondary;

          return (
            <div
              key={item.index}
              style={{
                width: 390,
                height: 465,
                backgroundColor: isFocused || isFinale ? skin.surfaceElevated : skin.surfaceGlass,
                border: `1.5px solid ${isFocused || isFinale ? skin.accent : skin.border}`,
                borderRadius: 18,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: op,
                zIndex: isFocused ? 15 : 5,
                transform: `translate3d(${shiftX}px, ${liftY}px, ${isFocused ? 40 : 0}px) rotate(${isFocused || isFinale ? 0 : fanRot}deg) rotateY(${tiltY}deg) scale(${scale})`,
                boxShadow: isFocused || isFinale ? `0 28px 64px rgba(0,0,0,0.5), 0 0 34px ${skin.accentSoft}` : '0 16px 36px rgba(0,0,0,0.35)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 800, color: activeColor, backgroundColor: skin.bg, padding: '5px 12px', borderRadius: 5 }}>
                  SECTOR {item.index}
                </span>
                <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: isFocused || isFinale ? skin.accent : skin.textMuted }} />
              </div>

              <div style={{ height: 190, borderRadius: 12, backgroundColor: skin.bg, border: `1px solid ${isFocused || isFinale ? skin.borderStrong : skin.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: skin.fontMono, fontSize: 54, fontWeight: 900, color: activeColor }}>{item.index}</span>
              </div>

              <div>
                <div style={{ fontSize: 32, fontWeight: 900 }}>{item.en}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: isFocused || isFinale ? skin.accent : skin.textSecondary, marginTop: 4 }}>{item.zh}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Synced Bottom Detail Bar */}
      <div style={{ position: 'absolute', left: 88, right: 88, bottom: 90, height: 112, backgroundColor: skin.surfaceGlass, border: `1px solid ${current || isFinale ? skin.borderStrong : skin.border}`, borderRadius: 14, padding: '0 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <span style={{ fontFamily: skin.fontMono, fontSize: 15, fontWeight: 800, color: skin.accentContrastText, backgroundColor: skin.accent, padding: '7px 16px', borderRadius: 6 }}>
            {current ? `SECTOR ${current.index}` : 'ALL SECTORS'}
          </span>
          <span style={{ fontSize: 28, fontWeight: 900 }}>
            {current ? `${current.en} · ${current.zh}` : config.finaleTitle}
          </span>
        </div>
        <span style={{ fontSize: 20, color: skin.textSecondary }}>
          {current ? current.spec : config.items.map((x) => x.zh).join(' · ')}
        </span>
      </div>
    </AbsoluteFill>
  );
}
