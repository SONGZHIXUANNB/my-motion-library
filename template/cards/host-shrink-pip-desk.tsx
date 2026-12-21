import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  chapterNum: '01',
  deskTitle: '桌面活屏联动',
  deskBullets: ['人物居右 40% 安全区', '左 60% 显示器切提纲', '讲到重点自动缩角'],
  pipHeadline: '人物已让位至左下角 · 主画布全屏展示证据',
  hostVideoSrc: '',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 135,
};

export default function HostShrinkPipDesk({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);

  const morph =
    frame < 60
      ? 0
      : spring({ frame: frame - 60, fps, config: { damping: 18, stiffness: 150, mass: 0.9 } });

  const left = interpolate(morph, [0, 1], [0, 44]);
  const top = interpolate(morph, [0, 1], [0, 882]);
  const width = interpolate(morph, [0, 1], [1920, 156]);
  const height = interpolate(morph, [0, 1], [1080, 156]);
  const radius = interpolate(morph, [0, 1], [0, 78]);
  const innerScale = interpolate(morph, [0, 1], [1, 0.34]);
  const innerTx = interpolate(morph, [0, 1], [0, -432]);
  const innerTy = interpolate(morph, [0, 1], [0, -76]);

  const resolved = config.hostVideoSrc
    ? config.hostVideoSrc.startsWith('http') || config.hostVideoSrc.startsWith('/')
      ? config.hostVideoSrc
      : staticFile(config.hostVideoSrc)
    : '';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: `${skin.bgRadial}, linear-gradient(to right, ${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${skin.gridLine} 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
      }}
    >
      {/* 让位后的全屏主展示区 */}
      <div
        style={{
          position: 'absolute',
          inset: '110px 96px 140px 230px',
          borderRadius: 28,
          backgroundColor: skin.surface,
          border: `2px solid ${skin.borderStrong}`,
          padding: '48px 54px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 18,
          opacity: morph,
        }}
      >
        <div style={{ fontSize: 16, fontFamily: skin.fontMono, color: skin.accentBright }}>
          FULL-STAGE CONTENT MODE
        </div>
        <div style={{ fontSize: 46, fontWeight: 900, color: skin.textPrimary }}>{config.pipHeadline}</div>
        <div style={{ fontSize: 22, color: skin.textSecondary }}>
          核心画布已腾出约 88% 空间，人物保留在左下角持续建立真人信任感
        </div>
      </div>

      {/* 人物 + 桌面背景层（平滑形变至左下角 PiP） */}
      <div
        style={{
          position: 'absolute',
          left,
          top,
          width,
          height,
          borderRadius: radius,
          overflow: 'hidden',
          border: morph > 0.15 ? `3px solid ${skin.accent}` : 'none',
          boxShadow: morph > 0.15 ? `0 12px 32px rgba(0,0,0,0.55), 0 0 24px ${skin.accentGlow}` : 'none',
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: 1920,
            height: 1080,
            transformOrigin: '0 0',
            transform: `translate(${innerTx}px, ${innerTy}px) scale(${innerScale})`,
            position: 'relative',
          }}
        >
          {resolved ? (
            <OffthreadVideo src={resolved} style={{ width: 1920, height: 1080, objectFit: 'cover' }} />
          ) : (
            <AbsoluteFill
              style={{
                background: 'linear-gradient(120deg, #2C221A 0%, #3E2F23 42%, #8C7F72 42.5%, #BEB5AA 100%)',
              }}
            >
              {/* 左侧桌面显示器 */}
              <div
                style={{
                  position: 'absolute',
                  left: 78,
                  top: 108,
                  width: 780,
                  height: 468,
                  borderRadius: 14,
                  backgroundColor: '#0F161D',
                  border: `10px solid #14171D`,
                  padding: '28px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span
                    style={{
                      padding: '6px 14px',
                      borderRadius: 10,
                      backgroundColor: skin.accent,
                      color: skin.accentContrastText,
                      fontWeight: 900,
                      fontSize: 24,
                      fontFamily: skin.fontMono,
                    }}
                  >
                    {config.chapterNum}
                  </span>
                  <span style={{ fontSize: 30, fontWeight: 800, color: '#F8FAFC' }}>{config.deskTitle}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {config.deskBullets.map((b, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '12px 16px',
                        borderRadius: 10,
                        backgroundColor: i === 2 ? skin.accentSoft : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${i === 2 ? skin.accent : 'rgba(255,255,255,0.1)'}`,
                        color: '#E2E8F0',
                        fontSize: 21,
                      }}
                    >
                      0{i + 1} · {b}
                    </div>
                  ))}
                </div>
              </div>

              {/* 右侧 40% 人物占位 */}
              <div
                style={{
                  position: 'absolute',
                  right: 110,
                  bottom: 0,
                  width: 620,
                  height: 920,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                }}
              >
                <div
                  style={{
                    width: 210,
                    height: 245,
                    borderRadius: '105px 105px 88px 88px',
                    background: '#272220',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      width: 146,
                      height: 178,
                      marginTop: 18,
                      borderRadius: '72px 72px 66px 66px',
                      background: '#F2CEB8',
                    }}
                  />
                </div>
                <div
                  style={{
                    width: 470,
                    height: 510,
                    marginTop: -24,
                    borderRadius: '140px 140px 20px 20px',
                    background: '#414B46',
                  }}
                />
              </div>
            </AbsoluteFill>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
}
