---
name: kinetic-typography-ribbon-3d
标题: 3D 空间交错巨字光带立体宣言
项目: 通用商业
类别: 字幕花字
输入: 文
语义: 品牌宣言, 卖点连切, 钩子开场, 立体排版
能量: 高
时长: 7.8s (234 frames)
创建时间: 2026-12-25 12:08
一句话: 远景上下两条反方向匀速滑行的超大镂空巨字光带构建强烈动能空间，居中 3D 立体宣言滚筒随镜头俯仰连续翻滚切换三组核心品牌金句，伴随斜向金属扫光与无重影中文副标
适用: 商业大片纯文字高燃开场钩子、品牌态度宣言、发布会三连核心卖点强击、高潮纯排版金句压轴
代码: template/cards/kinetic-typography-ribbon-3d.tsx
---

## 视觉与动作
1. 舞台在 3D 纵深空间中构建三层交错排版结构：远景上下两条倾斜 `-6° / +6°` 的巨型轮廓描边文字光带（Stroke Typography）朝相反方向持续匀速流淌，赋予纯排版画面电影级动能。
2. 舞台正中悬浮 3D 立体翻滚宣言牌，三组核心口号通过顺滑的 X 轴立体翻滚（`-90° → 0° → +90°`）无缝交替亮相，每次落定都有一道柔和金属镜面光带斜掠而过。
3. 底部配备严格无重叠窗口的中文核心释义与顶部进度标尺，全程纯 GPU 合成层驱动、零死帧呼吸，并按 `durationInFrames` 自适应任意口播时长。

## 节拍时序
- `0.00s–0.70s`（0–21f）：3D 空间巨字光带 `easeOutCubic` 滑入，第一组核心宣言（`DESIGN BEYOND`）稳健落位。
- `0.70s–2.60s`（21–78f）：第一组宣言呼吸停驻，远景双光带反向流淌。
- `2.60s–5.20s`（78–156f）：居中立体宣言丝滑 3D 翻滚切入第二组宣言（`SPEED REDEFINED`），镜面高光斜扫。
- `5.20s–7.80s`（156–234f）：再次立体翻滚锁定终极宣言（`FUTURE IS NOW`），镜头极缓推近呼吸收束。

## 可替换 CONFIG
```ts
{
  eyebrow: "KINETIC SPATIAL TYPOGRAPHY · 3D RIBBON",
  topMarquee: "PRECISION · ARCHITECTURE · INNOVATION · FORM · LIGHT · ",
  bottomMarquee: "ENGINEERED FOR TOMORROW · BEYOND BOUNDARIES · PURE CRAFT · ",
  slides: [
    { index: "01", main: "DESIGN BEYOND", zh: "突破既定边界的美学重构" },
    { index: "02", main: "SPEED REDEFINED", zh: "毫秒级响应的次世代效能" },
    { index: "03", main: "FUTURE IS NOW", zh: "此刻即见未来的商业范式" },
  ],
}
```

## AI 点名调用词
> 请用「3D 空间交错巨字光带立体宣言（`kinetic-typography-ribbon-3d`）」呈现我的三句品牌口号，把 `slides` 的主标和中文释义替换成我的核心文案。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/kinetic-typography-ribbon-3d.tsx`，替换 `CONFIG.slides`、`topMarquee` 与 `bottomMarquee` 即可直接渲染高燃品牌宣言。
