import React from 'react';
import {
  AbsoluteFill,
  Easing,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  chapterNum: '01',
  deskTitle: '桌面活屏联动',
  deskBullets: ['人物居右 40% 安全区', '左 60% 显示器切提纲', '讲到重点自动缩角'],
  pipHeadline: '人物已让位至左下角 · 主画布全屏展示证据',
  hostVideoSrc: '',
  returnToFull: true,
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 192,
};

const BEZIER_MAIN = Easing.bezier(0.42, 0, 0.42, 1);
const BEZIER_X = Easing.bezier(0.36, 0.02, 0.36, 1);
const BEZIER_Y = Easing.bezier(0.46, 0, 0.46, 1);
const FACE_X = 1500;
const FACE_Y = 472;
const PIP_SIZE = 164;
const PIP_LEFT = 44;
const PIP_TOP = 872;
const PIP_CX = PIP_LEFT + PIP_SIZE / 2;
const PIP_CY = PIP_TOP + PIP_SIZE / 2;
const PIP_SCALE = 0.35;

export default function HostShrinkPipDesk({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const skin = getSkin(skinId);

  // 0–36f (0–1.20s) 全屏 -> 36–87f (1.70s) 光学等速漂移缩角 -> 87–137f 稳态 -> 137–185f (1.60s) 可选展开 -> 185–192f 收尾
  let u = 0;
  if (frame >= 36 && frame < 87) {
    u = (frame - 36) / 51;
  } else if (frame >= 87 && frame < 137) {
    u = 1;
  } else if (frame >= 137 && frame < 185) {
    u = config.returnToFull ? 1 - (frame - 137) / 48 : 1;
  } else if (frame >= 185) {
    u = config.returnToFull ? 0 : 1;
  }

  const m = BEZIER_MAIN(u);
  const mx = BEZIER_X(u);
  const my = BEZIER_Y(u);

  const mBoard = Easing.out(Easing.cubic)(interpolate(m, [0.12, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  // 指数等比缩放 + 中心锚定浮动轨迹
  const width = 1920 * Math.pow(PIP_SIZE / 1920, m);
  const height = 1080 * Math.pow(PIP_SIZE / 1080, m);
  const cx = 960 + (PIP_CX - 960) * mx;
  const cy = 540 + (PIP_CY - 540) * my;
  const left = cx - width / 2;
  const top = cy - height / 2;
  const radius = Math.min(width, height) * 0.5 * Math.pow(m, 1.35);

  // 镜头级人脸锁定缩放：指数同步缩放，全程锁住圆心
  const innerScale = Math.pow(PIP_SCALE, m);
  const targetFaceX = width * interpolate(m, [0, 1], [FACE_X / 1920, 0.5]);
  const targetFaceY = height * interpolate(m, [0, 1], [FACE_Y / 1080, 0.524]);
  const innerTx = targetFaceX - FACE_X * innerScale;
  const innerTy = targetFaceY - FACE_Y * innerScale;

  const ringAlpha = interpolate(m, [0.22, 0.94], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const breath = frame >= 87 && frame < 137 ? 0.5 + 0.5 * Math.sin(((frame - 87) / 50) * Math.PI * 2) : 0.4;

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
          opacity: mBoard,
          transform: `translateY(${(1 - mBoard) * 36}px) scale(${0.955 + mBoard * 0.045})`,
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

      {/* 独立外发光层（透明度渐变，避免硬跳变） */}
      <div
        style={{
          position: 'absolute',
          left,
          top,
          width,
          height,
          borderRadius: radius,
          boxShadow: `0 24px 56px rgba(0,0,0,0.55), 0 0 44px ${skin.accentGlow}`,
          opacity: ringAlpha * (0.72 + 0.28 * breath),
          pointerEvents: 'none',
          zIndex: 18,
        }}
      />

      {/* 人物 + 桌面背景层（丝滑弧线形变至左下角 PiP） */}
      <div
        style={{
          position: 'absolute',
          left,
          top,
          width,
          height,
          borderRadius: radius,
          overflow: 'hidden',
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
        {/* 叠加式发光边框（无布局抖动、无硬切换） */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            border: `4px solid ${skin.accent}`,
            opacity: ringAlpha * (0.85 + 0.15 * breath),
            pointerEvents: 'none',
            zIndex: 5,
          }}
        />
      </div>
    </AbsoluteFill>
  );
}
