// Universal Cinema-Grade Sound Design Recipes for All 51 Motion Cards
// Uses 100% royalty-free stereo SFX in demos/_lib/sfx/ (Whoosh / Riser / Doppler / Tactile Foley / Impacts / Chords)
(function (global) {
  const CATALOG = {
    "craft_whoosh_velvet_lr.mp3":     { name: "丝绒柔风 Whoosh (L→R)", layer: "L1 空间转场" },
    "craft_whoosh_velvet_rl.mp3":     { name: "丝绒柔风 Whoosh (R→L)", layer: "L1 空间转场" },
    "craft_whoosh_whip_fast.mp3":     { name: "高速甩镜气刃 Whip-Pan", layer: "L1 空间转场" },
    "craft_whoosh_monolith_deep.mp3": { name: "巨型雕塑低频推气 Whoosh", layer: "L1 空间转场" },
    "craft_doppler_portal_pass.mp3":  { name: "多普勒光门飞掠 Doppler", layer: "L1 空间转场" },
    "craft_speed_ramp_brake.mp3":     { name: "Speed-Ramp 慢放降调刹车", layer: "L1 空间转场" },
    "craft_riser_reverse_cymbal.mp3": { name: "立体声反放铜钹 Riser", layer: "L1 情绪推升" },
    "craft_riser_tension_swell.mp3":  { name: "电影和声张力爬升 Riser", layer: "L1 情绪推升" },
    "craft_riser_gravity_implode.mp3":{ name: "引力坍缩倒吸汇聚 Riser", layer: "L1 情绪推升" },
    "craft_velvet_iris.mp3":          { name: "光学光圈柔光绽放 Swell", layer: "L1 情绪推升" },
    "craft_warm_subdrop.mp3":         { name: "丝绒电影 Sub-Drop", layer: "L3 情绪落点" },
    "craft_cinema_hit_tight.mp3":     { name: "紧致电影重音 Tight Hit", layer: "L3 情绪落点" },
    "craft_singularity_boom.mp3":     { name: "奇点低频震荡波 Boom", layer: "L3 情绪落点" },
    "craft_finale_chord.mp3":         { name: "旗舰发布会 Cmaj9 和弦", layer: "L3 情绪落点" },
    "craft_satin_glint.mp3":          { name: "丝绸镜面斜掠高光 Glint", layer: "L4 氛围光泽" },
    "craft_glass_pop_1.mp3":          { name: "Keynote 玻璃轻弹 C5", layer: "L2 精密触感" },
    "craft_glass_pop_2.mp3":          { name: "Keynote 玻璃轻弹 E5", layer: "L2 精密触感" },
    "craft_glass_pop_3.mp3":          { name: "Keynote 玻璃轻弹 G5", layer: "L2 精密触感" },
    "craft_liquid_glass_tap.mp3":     { name: "VisionOS 液态玻璃折射轻触", layer: "L2 精密触感" },
    "craft_origami_fold.mp3":         { name: "厚卡纸建筑折艺展开 Fold", layer: "L2 精密触感" },
    "craft_split_flap_cascade.mp3":   { name: "瑞士机械翻页瀑布连音", layer: "L2 精密触感" },
    "craft_shutter_wave_lr.mp3":      { name: "12切片光学百叶波浪 (L→R)", layer: "L2 精密触感" },
    "craft_orbital_ping.mp3":         { name: "全息星轨雷达清音 Ping", layer: "L4 氛围光泽" },
    "craft_precision_tick.mp3":       { name: "瑞士陶瓷精密刻度 Tick", layer: "L2 精密触感" },
    "craft_line_glide.mp3":           { name: "建筑标尺丝滑走线 Glide", layer: "L2 精密触感" },
    "fs-701104.mp3":                  { name: "真实录音 · 立体声空气 Whoosh", layer: "L1 空间转场" },
    "fs-742833.mp3":                  { name: "真实录音 · 慢速丝绒风声", layer: "L1 空间转场" },
    "fs-82379.mp3":                   { name: "真实录音 · 纸页清脆翻动", layer: "L2 精密触感" },
    "fs-615337.mp3":                  { name: "真实录音 · 卡牌干脆翻面", layer: "L2 精密触感" },
    "fs-878249.mp3":                  { name: "真实录音 · 玻璃马林巴余韵", layer: "L2 精密触感" },
    "fs-858810.mp3":                  { name: "真实录音 · 晶莹空气铺垫", layer: "L4 氛围光泽" },
    "tc_cam_click.mp3":               { name: "真实录音 · 电影镜头快门合焦", layer: "L2 精密触感" },
    "tc_air_whoosh.mp3":              { name: "真实录音 · 自然宽幅气流", layer: "L1 空间转场" },
    "tc_deep_whoosh_hit.mp3":         { name: "电影低频过门撞击", layer: "L3 情绪落点" },
    "fs-511867.mp3":                  { name: "电影大师 · 史诗 Riser→重击", layer: "L3 情绪落点" },
    "fs-812685.mp3":                  { name: "电影大师 · 深沉影院 Whoosh", layer: "L1 空间转场" },
    "fs-812663.mp3":                  { name: "电影大师 · 锐利光学 Whoosh", layer: "L1 空间转场" },
    "fs-859482.mp3":                  { name: "电影大师 · 细腻张力 Riser", layer: "L1 情绪推升" },
    "fs-817574.mp3":                  { name: "真实录音 · 机械硬卡连翻瀑布", layer: "L2 精密触感" },
  };

  // at: normalized timeline progress (0.0 .. 1.0)
  const RECIPES = {
    "origami-folding-stage-reveal": {
      summary: "建筑折纸仪式感配声：折匣入画 → 十字主翼卡纸脆展 → 四角盛放空气舒展 → 三折屏风和弦落定",
      cues: [
        { at: 0.02, file: "craft_whoosh_velvet_lr.mp3", gain: 0.55, pan: -0.25 },
        { at: 0.16, file: "craft_origami_fold.mp3",     gain: 0.85, pan: -0.35, rate: 0.96 },
        { at: 0.27, file: "craft_origami_fold.mp3",     gain: 0.85, pan:  0.35, rate: 1.04 },
        { at: 0.44, file: "craft_velvet_iris.mp3",      gain: 0.72, pan:  0.00 },
        { at: 0.67, file: "craft_finale_chord.mp3",     gain: 0.68, pan:  0.00 },
      ],
    },
    "gravity-vortex-particle-morph": {
      summary: "粒子动力学声场：星云微风 → 引力坍缩倒吸 Riser → 奇点低频震荡波 → 100× 标牌三阶轻弹",
      cues: [
        { at: 0.02, file: "fs-858810.mp3",                    gain: 0.45, pan:  0.00 },
        { at: 0.16, file: "craft_riser_gravity_implode.mp3",  gain: 0.85, pan:  0.00 },
        { at: 0.39, file: "craft_singularity_boom.mp3",       gain: 0.88, pan:  0.00 },
        { at: 0.55, file: "craft_warm_subdrop.mp3",           gain: 0.72, pan:  0.00 },
        { at: 0.67, file: "craft_glass_pop_1.mp3",            gain: 0.62, pan: -0.38 },
        { at: 0.73, file: "craft_glass_pop_2.mp3",            gain: 0.60, pan:  0.00 },
        { at: 0.79, file: "craft_glass_pop_3.mp3",            gain: 0.58, pan:  0.38 },
      ],
    },
    "kinetic-typography-ribbon-3d": {
      summary: "高燃立体排版配声：干脆重音开场 → 两次 3D 翻滚配甩镜气刃 + 丝绸扫光 → 终句定音",
      cues: [
        { at: 0.02, file: "craft_cinema_hit_tight.mp3",  gain: 0.78, pan:  0.00 },
        { at: 0.28, file: "craft_whoosh_whip_fast.mp3",  gain: 0.78, pan: -0.35 },
        { at: 0.36, file: "craft_cinema_hit_tight.mp3",  gain: 0.72, pan:  0.00, rate: 1.06 },
        { at: 0.46, file: "craft_satin_glint.mp3",       gain: 0.52, pan:  0.00 },
        { at: 0.62, file: "craft_whoosh_whip_fast.mp3",  gain: 0.78, pan:  0.35, rate: 1.05 },
        { at: 0.71, file: "craft_warm_subdrop.mp3",      gain: 0.80, pan:  0.00 },
      ],
    },
    "cinema-filmstrip-parallax-wall": {
      summary: "影展多轨流光墙配声：宽幅空气入场 → 两次俯冲锁焦重推 Whoosh + 镜头快门合焦 → 拉远呼吸",
      cues: [
        { at: 0.02, file: "fs-701104.mp3",                 gain: 0.60, pan:  0.00 },
        { at: 0.14, file: "craft_whoosh_monolith_deep.mp3",gain: 0.78, pan: -0.20 },
        { at: 0.22, file: "tc_cam_click.mp3",              gain: 0.65, pan:  0.00 },
        { at: 0.46, file: "craft_whoosh_velvet_lr.mp3",    gain: 0.78, pan:  0.15 },
        { at: 0.58, file: "craft_liquid_glass_tap.mp3",    gain: 0.72, pan:  0.00 },
        { at: 0.82, file: "craft_whoosh_velvet_rl.mp3",    gain: 0.58, pan:  0.00 },
      ],
    },
    "topo-terrain-peak-scan": {
      summary: "数字孪生沙盘配声：空间氛围起手 → 扫描光波掠过 → 三座主峰依次响起上行全息雷达清音",
      cues: [
        { at: 0.02, file: "craft_velvet_iris.mp3",   gain: 0.58, pan:  0.00 },
        { at: 0.17, file: "craft_orbital_ping.mp3",  gain: 0.76, pan: -0.52, rate: 0.92 },
        { at: 0.39, file: "craft_orbital_ping.mp3",  gain: 0.80, pan:  0.00, rate: 1.00 },
        { at: 0.61, file: "craft_orbital_ping.mp3",  gain: 0.82, pan:  0.52, rate: 1.12 },
        { at: 0.72, file: "craft_satin_glint.mp3",   gain: 0.54, pan:  0.00 },
      ],
    },
    "liquid-glass-refraction-cards": {
      summary: "VisionOS 空间玻璃配声：三块玻璃板左→中→右柔和视差切换，配液态玻璃轻触与丝绸折射光",
      cues: [
        { at: 0.02, file: "craft_velvet_iris.mp3",       gain: 0.56, pan:  0.00 },
        { at: 0.14, file: "craft_liquid_glass_tap.mp3",  gain: 0.74, pan: -0.55, rate: 0.95 },
        { at: 0.38, file: "craft_whoosh_velvet_lr.mp3",  gain: 0.62, pan:  0.00 },
        { at: 0.42, file: "craft_liquid_glass_tap.mp3",  gain: 0.78, pan:  0.00, rate: 1.04 },
        { at: 0.62, file: "craft_satin_glint.mp3",       gain: 0.60, pan:  0.45 },
        { at: 0.66, file: "craft_glass_pop_3.mp3",       gain: 0.64, pan:  0.55 },
      ],
    },
    "architectural-depth-portal": {
      summary: "好莱坞级光廊穿越配声：连续 3 道多普勒破门 → Speed-Ramp 慢放降调刹车 → Sub-Drop 与旗舰和弦揭幕",
      cues: [
        { at: 0.04, file: "craft_doppler_portal_pass.mp3", gain: 0.72, pan: -0.28, rate: 1.08 },
        { at: 0.16, file: "craft_doppler_portal_pass.mp3", gain: 0.78, pan:  0.28, rate: 1.00 },
        { at: 0.28, file: "craft_doppler_portal_pass.mp3", gain: 0.82, pan: -0.15, rate: 0.92 },
        { at: 0.40, file: "craft_speed_ramp_brake.mp3",    gain: 0.86, pan:  0.00 },
        { at: 0.56, file: "craft_warm_subdrop.mp3",        gain: 0.85, pan:  0.00 },
        { at: 0.60, file: "craft_finale_chord.mp3",        gain: 0.68, pan:  0.00 },
      ],
    },
    "split-flap-kinetic-board": {
      summary: "瑞士机械翻页屏配声：两轮真实错峰机械翻页瀑布连音 + 金属光泽扫过 + 状态定音",
      cues: [
        { at: 0.04, file: "craft_split_flap_cascade.mp3", gain: 0.86, pan:  0.00, rate: 1.00 },
        { at: 0.34, file: "craft_satin_glint.mp3",        gain: 0.56, pan:  0.00 },
        { at: 0.50, file: "craft_split_flap_cascade.mp3", gain: 0.88, pan:  0.00, rate: 1.06 },
        { at: 0.80, file: "craft_cinema_hit_tight.mp3",   gain: 0.66, pan:  0.00 },
      ],
    },
    "bentogrid-spotlight-cinema": {
      summary: "Apple 发布会便当盒巡航配声：全景柔风入场 → 三次俯冲特写配重物推气 + 阶梯玻璃轻弹 → 拉远收束",
      cues: [
        { at: 0.02, file: "craft_whoosh_velvet_lr.mp3",    gain: 0.58, pan:  0.00 },
        { at: 0.18, file: "craft_whoosh_monolith_deep.mp3",gain: 0.74, pan: -0.38 },
        { at: 0.24, file: "craft_glass_pop_1.mp3",         gain: 0.68, pan: -0.35 },
        { at: 0.42, file: "craft_whoosh_velvet_lr.mp3",    gain: 0.68, pan:  0.10 },
        { at: 0.48, file: "craft_glass_pop_2.mp3",         gain: 0.68, pan:  0.05 },
        { at: 0.64, file: "craft_whoosh_monolith_deep.mp3",gain: 0.72, pan:  0.00 },
        { at: 0.70, file: "craft_glass_pop_3.mp3",         gain: 0.68, pan:  0.00 },
        { at: 0.86, file: "craft_whoosh_velvet_rl.mp3",    gain: 0.58, pan:  0.00 },
      ],
    },
    "cinema-shutter-slice-morph": {
      summary: "3D 百叶切片重构配声：两轮 12 切片左↔右立体声波浪翻转 + 低频空气落位",
      cues: [
        { at: 0.02, file: "fs-701104.mp3",              gain: 0.55, pan:  0.00 },
        { at: 0.21, file: "craft_shutter_wave_lr.mp3",  gain: 0.88, pan:  0.00, rate: 1.00 },
        { at: 0.36, file: "craft_cinema_hit_tight.mp3", gain: 0.64, pan:  0.00 },
        { at: 0.57, file: "craft_shutter_wave_lr.mp3",  gain: 0.88, pan:  0.00, rate: 0.94 },
        { at: 0.73, file: "craft_warm_subdrop.mp3",     gain: 0.72, pan:  0.00 },
      ],
    },
    "orbital-globe-routes": {
      summary: "全球航线 3D 地球配声：星轨空间光圈入场 → 4 条跨洋航线飞射与全息节点水滴清音连发",
      cues: [
        { at: 0.02, file: "craft_velvet_iris.mp3",     gain: 0.60, pan:  0.00 },
        { at: 0.16, file: "craft_orbital_ping.mp3",    gain: 0.72, pan: -0.40, rate: 0.94 },
        { at: 0.30, file: "craft_line_glide.mp3",      gain: 0.56, pan: -0.15 },
        { at: 0.44, file: "craft_orbital_ping.mp3",    gain: 0.74, pan:  0.05, rate: 1.04 },
        { at: 0.58, file: "craft_orbital_ping.mp3",    gain: 0.76, pan:  0.35, rate: 1.14 },
        { at: 0.76, file: "craft_finale_chord.mp3",    gain: 0.58, pan:  0.00 },
      ],
    },
    "kinetic-prism-monolith": {
      summary: "3D 巨型棱柱雕塑配声：三次沉稳空间翻面配重物低频推气 Whoosh + 镜面高光扫掠",
      cues: [
        { at: 0.02, file: "craft_velvet_iris.mp3",          gain: 0.56, pan:  0.00 },
        { at: 0.19, file: "craft_whoosh_monolith_deep.mp3", gain: 0.82, pan: -0.20, rate: 0.98 },
        { at: 0.31, file: "craft_satin_glint.mp3",          gain: 0.54, pan:  0.20 },
        { at: 0.45, file: "craft_whoosh_monolith_deep.mp3", gain: 0.82, pan:  0.20, rate: 1.03 },
        { at: 0.57, file: "craft_satin_glint.mp3",          gain: 0.54, pan: -0.20 },
        { at: 0.71, file: "craft_whoosh_monolith_deep.mp3", gain: 0.84, pan:  0.00, rate: 0.95 },
        { at: 0.84, file: "craft_finale_chord.mp3",         gain: 0.58, pan:  0.00 },
      ],
    },
    "cinematic-z-corridor": {
      summary: "3D 纵深画廊穿梭配声：多普勒穿梭掠过 + 终镜柔稳落定",
      cues: [
        { at: 0.05, file: "craft_doppler_portal_pass.mp3", gain: 0.74, pan: -0.35, rate: 1.06 },
        { at: 0.28, file: "craft_doppler_portal_pass.mp3", gain: 0.78, pan:  0.35, rate: 0.98 },
        { at: 0.52, file: "craft_doppler_portal_pass.mp3", gain: 0.78, pan: -0.25, rate: 0.92 },
        { at: 0.74, file: "craft_speed_ramp_brake.mp3",    gain: 0.76, pan:  0.00 },
      ],
    },
    "photo-loupe-inspection": {
      summary: "光学镜片巡航特写配声：镜头对焦合焦声 + 丝绒平移风声 + 玻璃质感轻触",
      cues: [
        { at: 0.05, file: "tc_cam_click.mp3",           gain: 0.68, pan: -0.30 },
        { at: 0.30, file: "craft_whoosh_velvet_lr.mp3", gain: 0.60, pan:  0.00 },
        { at: 0.42, file: "tc_cam_click.mp3",           gain: 0.68, pan:  0.25, rate: 1.06 },
        { at: 0.68, file: "craft_whoosh_velvet_rl.mp3", gain: 0.58, pan:  0.00 },
        { at: 0.78, file: "craft_liquid_glass_tap.mp3", gain: 0.65, pan:  0.00 },
      ],
    },
    "editorial-fan-spotlight": {
      summary: "扇形发牌聚光轮播配声：真实卡牌发牌声 + 三次聚光抽卡轻弹",
      cues: [
        { at: 0.04, file: "fs-615337.mp3",              gain: 0.78, pan: -0.30 },
        { at: 0.24, file: "craft_whoosh_velvet_lr.mp3", gain: 0.58, pan: -0.15 },
        { at: 0.30, file: "craft_glass_pop_1.mp3",      gain: 0.64, pan: -0.20 },
        { at: 0.52, file: "craft_whoosh_velvet_lr.mp3", gain: 0.58, pan:  0.15 },
        { at: 0.58, file: "craft_glass_pop_2.mp3",      gain: 0.64, pan:  0.15 },
        { at: 0.78, file: "craft_glass_pop_3.mp3",      gain: 0.64, pan:  0.30 },
      ],
    },
    "world-canvas-rail": {
      summary: "3D 世界画布分站滑移配声：光丝走线引领 + 三次平滑横移丝绒 Whoosh",
      cues: [
        { at: 0.04, file: "craft_line_glide.mp3",       gain: 0.62, pan: -0.35 },
        { at: 0.16, file: "craft_whoosh_velvet_lr.mp3", gain: 0.72, pan: -0.20 },
        { at: 0.42, file: "craft_whoosh_velvet_lr.mp3", gain: 0.72, pan:  0.00, rate: 1.04 },
        { at: 0.69, file: "craft_whoosh_velvet_lr.mp3", gain: 0.74, pan:  0.25, rate: 0.96 },
        { at: 0.84, file: "craft_liquid_glass_tap.mp3", gain: 0.62, pan:  0.00 },
      ],
    },
    "network-constellation-graph": {
      summary: "星链拓扑图谱配声：三阶全息雷达节点点亮 + 光丝脉冲汇流",
      cues: [
        { at: 0.08, file: "craft_orbital_ping.mp3",  gain: 0.68, pan: -0.45, rate: 0.92 },
        { at: 0.28, file: "craft_line_glide.mp3",    gain: 0.56, pan:  0.00 },
        { at: 0.44, file: "craft_orbital_ping.mp3",  gain: 0.72, pan:  0.00, rate: 1.04 },
        { at: 0.68, file: "craft_orbital_ping.mp3",  gain: 0.74, pan:  0.45, rate: 1.15 },
      ],
    },
    "problem-fix-callout": {
      summary: "病灶标红→一键修正配声：痛点锁定紧致重音 → 丝绸扫光修复 → 清脆玻璃绿勾确认",
      cues: [
        { at: 0.08, file: "craft_cinema_hit_tight.mp3", gain: 0.72, pan: -0.20, rate: 0.90 },
        { at: 0.44, file: "craft_satin_glint.mp3",      gain: 0.74, pan:  0.00 },
        { at: 0.60, file: "craft_glass_pop_3.mp3",      gain: 0.76, pan:  0.15 },
      ],
    },
    "interactive-param-mapping": {
      summary: "交互参数映射联动配声：精密陶瓷旋钮刻度连跳 + 液态玻璃同步响应",
      cues: [
        { at: 0.10, file: "craft_precision_tick.mp3",   gain: 0.68, pan: -0.40, rate: 0.94 },
        { at: 0.24, file: "craft_precision_tick.mp3",   gain: 0.68, pan: -0.35, rate: 1.00 },
        { at: 0.38, file: "craft_precision_tick.mp3",   gain: 0.70, pan: -0.30, rate: 1.08 },
        { at: 0.54, file: "craft_liquid_glass_tap.mp3", gain: 0.72, pan:  0.30 },
        { at: 0.72, file: "craft_satin_glint.mp3",      gain: 0.58, pan:  0.30 },
      ],
    },
    "dual-metric-scorecard": {
      summary: "双栏 3D 评测进度卡配声：双卡滑入 + 三阶玻璃轻弹拉满 + 胜出光晕",
      cues: [
        { at: 0.05, file: "craft_whoosh_velvet_lr.mp3", gain: 0.62, pan:  0.00 },
        { at: 0.24, file: "craft_glass_pop_1.mp3",      gain: 0.64, pan: -0.30 },
        { at: 0.42, file: "craft_glass_pop_2.mp3",      gain: 0.64, pan:  0.30 },
        { at: 0.62, file: "craft_glass_pop_3.mp3",      gain: 0.72, pan:  0.30 },
        { at: 0.74, file: "craft_satin_glint.mp3",      gain: 0.54, pan:  0.25 },
      ],
    },
    "balance-scale-verdict": {
      summary: "物理杠杆天平秤配声：两端落砝码 + 沉稳重心倾斜低频回落 + 结论定音",
      cues: [
        { at: 0.12, file: "craft_glass_pop_1.mp3",          gain: 0.66, pan: -0.45 },
        { at: 0.32, file: "craft_glass_pop_2.mp3",          gain: 0.66, pan:  0.45 },
        { at: 0.52, file: "craft_whoosh_monolith_deep.mp3", gain: 0.72, pan:  0.00 },
        { at: 0.72, file: "craft_cinema_hit_tight.mp3",     gain: 0.68, pan:  0.25 },
      ],
    },
    "layered-stack-explode": {
      summary: "3D 多层拆解栈配声：聚合弹性拆开 Whoosh + 三阶玻璃分层点亮",
      cues: [
        { at: 0.08, file: "craft_velvet_iris.mp3",      gain: 0.72, pan:  0.00 },
        { at: 0.30, file: "craft_glass_pop_1.mp3",      gain: 0.62, pan: -0.20 },
        { at: 0.50, file: "craft_glass_pop_2.mp3",      gain: 0.64, pan:  0.00 },
        { at: 0.70, file: "craft_glass_pop_3.mp3",      gain: 0.66, pan:  0.20 },
      ],
    },
    "long-page-scroll-tour": {
      summary: "长页视差巡航配声：3D 画框入画 + 顺滑滚动风声 + 光标轻触特写",
      cues: [
        { at: 0.04, file: "craft_whoosh_velvet_lr.mp3", gain: 0.60, pan:  0.00 },
        { at: 0.32, file: "fs-742833.mp3",              gain: 0.52, pan:  0.00 },
        { at: 0.58, file: "craft_liquid_glass_tap.mp3", gain: 0.70, pan:  0.15 },
      ],
    },
    "story-line-chart-draw": {
      summary: "叙事折线生长配声：线条丝滑绘制 Glide + 关键拐点雷达清音 + 峰值揭秘",
      cues: [
        { at: 0.08, file: "craft_line_glide.mp3",   gain: 0.68, pan: -0.35 },
        { at: 0.42, file: "craft_orbital_ping.mp3", gain: 0.72, pan:  0.00, rate: 0.96 },
        { at: 0.70, file: "craft_orbital_ping.mp3", gain: 0.76, pan:  0.38, rate: 1.14 },
      ],
    },
    "editorial-page-turn": {
      summary: "杂志折页立体翻页配声：真实书页脆响 + 建筑厚卡纸折合空气感",
      cues: [
        { at: 0.08, file: "fs-82379.mp3",           gain: 0.82, pan: -0.25 },
        { at: 0.32, file: "craft_origami_fold.mp3", gain: 0.84, pan:  0.15 },
        { at: 0.68, file: "craft_satin_glint.mp3",  gain: 0.52, pan:  0.00 },
      ],
    },
    "vertical-word-roll-hero": {
      summary: "垂直滚轮金句配声：高速滚动刻度连响 + 最终金句紧致重音落定",
      cues: [
        { at: 0.08, file: "craft_whoosh_whip_fast.mp3",  gain: 0.70, pan:  0.00 },
        { at: 0.28, file: "craft_precision_tick.mp3",    gain: 0.68, pan:  0.00, rate: 0.95 },
        { at: 0.46, file: "craft_precision_tick.mp3",    gain: 0.70, pan:  0.00, rate: 1.08 },
        { at: 0.64, file: "craft_cinema_hit_tight.mp3",  gain: 0.82, pan:  0.00 },
      ],
    },
    "carousel-3d-showcase": {
      summary: "3D 弧面产品轮转配声：两次弧面轮转丝绒 Whoosh + 焦点卡玻璃轻弹",
      cues: [
        { at: 0.04, file: "craft_whoosh_velvet_lr.mp3", gain: 0.64, pan: -0.25 },
        { at: 0.32, file: "craft_glass_pop_1.mp3",      gain: 0.66, pan:  0.00 },
        { at: 0.54, file: "craft_whoosh_velvet_lr.mp3", gain: 0.66, pan:  0.25, rate: 1.05 },
        { at: 0.72, file: "craft_glass_pop_2.mp3",      gain: 0.68, pan:  0.00 },
      ],
    },
    "whip-pan-video-cut": {
      summary: "双视频动量横甩转场配声：高速甩镜气刃 Whip-Pan 精准压在最糊交接帧",
      cues: [
        { at: 0.36, file: "craft_whoosh_whip_fast.mp3", gain: 0.90, pan:  0.00 },
        { at: 0.52, file: "craft_cinema_hit_tight.mp3", gain: 0.56, pan:  0.20 },
      ],
    },
    "gallery-wall-dolly": {
      summary: "3D 展墙三机位推轨配声：全景入画 → 三机位丝绒巡航横移与镜头合焦",
      cues: [
        { at: 0.04, file: "fs-701104.mp3",              gain: 0.58, pan:  0.00 },
        { at: 0.22, file: "craft_whoosh_velvet_lr.mp3", gain: 0.68, pan: -0.35 },
        { at: 0.48, file: "craft_whoosh_velvet_lr.mp3", gain: 0.68, pan:  0.00, rate: 1.04 },
        { at: 0.72, file: "craft_whoosh_velvet_rl.mp3", gain: 0.64, pan:  0.30 },
      ],
    },
    "quad-video-focus": {
      summary: "四分屏切全屏配声：四路错拍亮起 + 爆发推全屏重音",
      cues: [
        { at: 0.06, file: "craft_glass_pop_1.mp3",          gain: 0.58, pan: -0.40 },
        { at: 0.16, file: "craft_glass_pop_2.mp3",          gain: 0.58, pan:  0.40 },
        { at: 0.46, file: "craft_whoosh_monolith_deep.mp3", gain: 0.80, pan:  0.00 },
        { at: 0.58, file: "craft_cinema_hit_tight.mp3",     gain: 0.72, pan:  0.00 },
      ],
    },
    "optical-magnifier-detail": {
      summary: "光学放大镜特写配声：镜片对焦咔哒 + 柔和空气移动",
      cues: [
        { at: 0.12, file: "tc_cam_click.mp3",           gain: 0.72, pan: -0.20 },
        { at: 0.40, file: "craft_whoosh_velvet_lr.mp3", gain: 0.58, pan:  0.00 },
        { at: 0.66, file: "craft_liquid_glass_tap.mp3", gain: 0.68, pan:  0.20 },
      ],
    },
    "host-shrink-pip": {
      summary: "人物缩角让位配声：柔风收束停泊 + 右侧主舞台清脆展开",
      cues: [
        { at: 0.14, file: "craft_whoosh_velvet_rl.mp3", gain: 0.66, pan: -0.35 },
        { at: 0.34, file: "craft_glass_pop_2.mp3",      gain: 0.64, pan:  0.35 },
      ],
    },
    "host-orbital-callout-ring": {
      summary: "人物居中 3D 环绕浮卡配声：空间轨道展开柔风 + 3 轮环绕切位玻璃轻弹 + 光丝定音",
      cues: [
        { at: 0.04, file: "craft_whoosh_velvet_lr.mp3", gain: 0.64, pan:  0.00 },
        { at: 0.22, file: "craft_whoosh_velvet_rl.mp3", gain: 0.56, pan:  0.25 },
        { at: 0.30, file: "craft_glass_pop_1.mp3",      gain: 0.64, pan:  0.35 },
        { at: 0.48, file: "craft_whoosh_velvet_rl.mp3", gain: 0.56, pan:  0.25 },
        { at: 0.54, file: "craft_glass_pop_2.mp3",      gain: 0.66, pan:  0.35 },
        { at: 0.72, file: "craft_glass_pop_3.mp3",      gain: 0.68, pan:  0.35 },
        { at: 0.84, file: "craft_satin_glint.mp3",      gain: 0.54, pan:  0.00 },
      ],
    },
    "host-split-curtain-dolly": {
      summary: "人物推轨分屏画卷拉开配声：丝滑推轨拉幕气浪 + 三幕实拍轮播微触与余韵",
      cues: [
        { at: 0.16, file: "craft_whoosh_velvet_lr.mp3", gain: 0.74, pan:  0.15 },
        { at: 0.32, file: "craft_liquid_glass_tap.mp3", gain: 0.64, pan:  0.30 },
        { at: 0.58, file: "craft_glass_pop_2.mp3",      gain: 0.60, pan:  0.30 },
        { at: 0.82, file: "craft_satin_glint.mp3",      gain: 0.58, pan:  0.25 },
      ],
    },
    "host-shoulder-hologram-deck": {
      summary: "人物肩侧 3D 悬浮抛牌剧场配声：悬浮入场轻触 + 两轮 3D 抛牌气浪与前涌玻璃音",
      cues: [
        { at: 0.06, file: "craft_liquid_glass_tap.mp3", gain: 0.64, pan:  0.25 },
        { at: 0.30, file: "craft_whoosh_whip_fast.mp3", gain: 0.62, pan:  0.20 },
        { at: 0.40, file: "craft_glass_pop_2.mp3",      gain: 0.68, pan:  0.30 },
        { at: 0.62, file: "craft_whoosh_whip_fast.mp3", gain: 0.64, pan:  0.20 },
        { at: 0.72, file: "craft_glass_pop_3.mp3",      gain: 0.70, pan:  0.30 },
      ],
    },
    "host-cinema-keynote-backdrop": {
      summary: "发布会巨幕投影联动配声：开场丝绒低音追光 + 两幕巨幕切换张力重音 + 终章旗舰和弦",
      cues: [
        { at: 0.04, file: "craft_warm_subdrop.mp3",         gain: 0.66, pan:  0.00 },
        { at: 0.31, file: "craft_whoosh_monolith_deep.mp3", gain: 0.72, pan:  0.00 },
        { at: 0.38, file: "craft_cinema_hit_tight.mp3",     gain: 0.66, pan:  0.00 },
        { at: 0.65, file: "craft_whoosh_monolith_deep.mp3", gain: 0.74, pan:  0.00 },
        { at: 0.74, file: "craft_finale_chord.mp3",         gain: 0.68, pan:  0.00 },
      ],
    },
    "host-portal-frame-stepout": {
      summary: "人物裸眼 3D 破框相框配声：相框旋入柔风 + 杂志排印轻触 + 镜面扫光余韵",
      cues: [
        { at: 0.05, file: "craft_whoosh_velvet_lr.mp3", gain: 0.66, pan: -0.25 },
        { at: 0.24, file: "craft_glass_pop_2.mp3",      gain: 0.62, pan:  0.30 },
        { at: 0.42, file: "craft_satin_glint.mp3",      gain: 0.58, pan: -0.15 },
      ],
    },
    "host-dual-wing-versus-panel": {
      summary: "人物双翼对称 PK 裁决台配声：双翼展开气浪 + 对比拉条微触 + 胜出侧清脆加冕和弦",
      cues: [
        { at: 0.08, file: "craft_whoosh_velvet_lr.mp3", gain: 0.68, pan:  0.00 },
        { at: 0.24, file: "craft_precision_tick.mp3",   gain: 0.58, pan: -0.25, rate: 0.96 },
        { at: 0.38, file: "craft_precision_tick.mp3",   gain: 0.60, pan:  0.25, rate: 1.06 },
        { at: 0.56, file: "craft_liquid_glass_tap.mp3", gain: 0.76, pan:  0.35 },
        { at: 0.66, file: "craft_finale_chord.mp3",     gain: 0.58, pan:  0.00 },
      ],
    },
    "host-glass-telemetry-cockpit": {
      summary: "3D 全息数据驾驶舱配声：座舱丝绒展屏 + 曲线绘制微音 + 精准锁定清音",
      cues: [
        { at: 0.05, file: "craft_velvet_iris.mp3",      gain: 0.68, pan:  0.00 },
        { at: 0.20, file: "craft_line_glide.mp3",       gain: 0.56, pan: -0.35 },
        { at: 0.42, file: "craft_orbital_ping.mp3",     gain: 0.64, pan:  0.35 },
        { at: 0.58, file: "craft_liquid_glass_tap.mp3", gain: 0.62, pan:  0.00 },
      ],
    },
    "host-spotlight-quote-cinema": {
      summary: "暗场追光电影金句配声：深沉丝绒追光点亮 + 书签柔光划过 + 温暖电影尾音",
      cues: [
        { at: 0.04, file: "craft_warm_subdrop.mp3", gain: 0.60, pan: -0.20 },
        { at: 0.20, file: "craft_satin_glint.mp3",  gain: 0.54, pan:  0.15 },
        { at: 0.54, file: "craft_finale_chord.mp3", gain: 0.52, pan:  0.10 },
      ],
    },
    "ar-spatial-callout-pin": {
      summary: "实景 3D 空间锚点标尺配声：三点精密标尺走线 + 依次上行玻璃锚定",
      cues: [
        { at: 0.14, file: "craft_line_glide.mp3",   gain: 0.58, pan: -0.35 },
        { at: 0.24, file: "craft_glass_pop_1.mp3",  gain: 0.62, pan: -0.35 },
        { at: 0.36, file: "craft_line_glide.mp3",   gain: 0.58, pan:  0.30 },
        { at: 0.46, file: "craft_glass_pop_2.mp3",  gain: 0.64, pan:  0.30 },
        { at: 0.66, file: "craft_glass_pop_3.mp3",  gain: 0.66, pan:  0.35 },
      ],
    },
    "cinema-viewfinder-lock-hud": {
      summary: "电影监视器追焦锁框配声：微调刻度搜寻 + 真实机械合焦快门确认",
      cues: [
        { at: 0.12, file: "craft_precision_tick.mp3", gain: 0.54, pan: -0.15, rate: 0.96 },
        { at: 0.24, file: "craft_precision_tick.mp3", gain: 0.56, pan:  0.15, rate: 1.06 },
        { at: 0.38, file: "tc_cam_click.mp3",         gain: 0.78, pan:  0.00 },
        { at: 0.44, file: "craft_orbital_ping.mp3",   gain: 0.54, pan:  0.00 },
      ],
    },
    "live-floating-social-toast": {
      summary: "实景爆款口碑胶囊群配声：4 枚立体声错峰液态玻璃轻弹 + 汇总确认",
      cues: [
        { at: 0.12, file: "craft_glass_pop_1.mp3",      gain: 0.62, pan: -0.40 },
        { at: 0.25, file: "craft_glass_pop_2.mp3",      gain: 0.64, pan:  0.40 },
        { at: 0.38, file: "craft_glass_pop_3.mp3",      gain: 0.66, pan: -0.30 },
        { at: 0.51, file: "craft_liquid_glass_tap.mp3", gain: 0.68, pan:  0.35 },
      ],
    },
    "product-xray-blueprint-ring": {
      summary: "实拍 3D 环形全息标尺配声：光学展开柔风 + 三项参数依次雷达清音",
      cues: [
        { at: 0.04, file: "craft_velvet_iris.mp3",    gain: 0.68, pan:  0.00 },
        { at: 0.18, file: "craft_orbital_ping.mp3",   gain: 0.60, pan: -0.35 },
        { at: 0.36, file: "craft_orbital_ping.mp3",   gain: 0.62, pan:  0.35, rate: 1.08 },
        { at: 0.54, file: "craft_satin_glint.mp3",    gain: 0.58, pan:  0.30 },
      ],
    },
    "editorial-highlighter-sweep": {
      summary: "杂志荧光高光与手绘圈注配声：纸页展开柔风 + 标尺划亮 + 手绘圈数落笔微触",
      cues: [
        { at: 0.04, file: "craft_origami_fold.mp3",     gain: 0.56, pan:  0.00 },
        { at: 0.20, file: "craft_line_glide.mp3",       gain: 0.64, pan: -0.15 },
        { at: 0.44, file: "craft_satin_glint.mp3",      gain: 0.60, pan:  0.20 },
        { at: 0.58, file: "craft_liquid_glass_tap.mp3", gain: 0.66, pan:  0.10 },
      ],
    },
    "verdict-stamp-evidence-board": {
      summary: "三维证据链拍板印章配声：三项证据依次轻弹核验 + 结论印章紧致重锤落定",
      cues: [
        { at: 0.12, file: "craft_glass_pop_1.mp3",      gain: 0.58, pan: -0.35 },
        { at: 0.23, file: "craft_glass_pop_2.mp3",      gain: 0.60, pan:  0.00 },
        { at: 0.34, file: "craft_glass_pop_3.mp3",      gain: 0.62, pan:  0.35 },
        { at: 0.54, file: "craft_cinema_hit_tight.mp3", gain: 0.82, pan:  0.00 },
        { at: 0.64, file: "craft_finale_chord.mp3",     gain: 0.56, pan:  0.00 },
      ],
    },
    "myth-vs-reality-flip-strip": {
      summary: "误区划除真相逆转配声：利落气刃划穿误区 + 真相前涌丝绒低频与亮光确认",
      cues: [
        { at: 0.26, file: "craft_whoosh_whip_fast.mp3", gain: 0.78, pan: 0.00 },
        { at: 0.42, file: "craft_warm_subdrop.mp3",     gain: 0.72, pan: 0.00 },
        { at: 0.54, file: "craft_satin_glint.mp3",      gain: 0.62, pan: 0.15 },
      ],
    },
    "metric-callout-magnify-ribbon": {
      summary: "战绩数字破屏缎带配声：丝绒缎带展卷 + 奇点数字爆发 + 温暖和声延展",
      cues: [
        { at: 0.04, file: "craft_whoosh_velvet_lr.mp3", gain: 0.70, pan: 0.00 },
        { at: 0.22, file: "craft_singularity_boom.mp3", gain: 0.76, pan: 0.00 },
        { at: 0.48, file: "craft_finale_chord.mp3",     gain: 0.62, pan: 0.00 },
      ],
    },
    "cinema-rack-focus-caption": {
      summary: "电影光学推焦字幕配声：极轻丝绒拉焦与光丝微响，绝不干扰人声",
      cues: [
        { at: 0.05, file: "craft_satin_glint.mp3",      gain: 0.36, pan: 0.00 },
        { at: 0.34, file: "craft_line_glide.mp3",       gain: 0.42, pan: 0.00 },
        { at: 0.50, file: "craft_whoosh_velvet_lr.mp3", gain: 0.38, pan: 0.00 },
        { at: 0.72, file: "craft_satin_glint.mp3",      gain: 0.40, pan: 0.00 },
      ],
    },
    "cinema-bilingual-subtitle-bar": {
      summary: "电影级双语字幕条配声：极轻丝绸柔风承接换句，绝不干扰人声",
      cues: [
        { at: 0.04, file: "craft_satin_glint.mp3",      gain: 0.42, pan: 0.00 },
        { at: 0.52, file: "craft_whoosh_velvet_lr.mp3", gain: 0.40, pan: 0.00 },
      ],
    },
    "chapter-numeral-curtain-title": {
      summary: "巨型章节编号开篇幕配声：沉稳丝绒低音铺底 + 细金线轻划展开",
      cues: [
        { at: 0.04, file: "craft_warm_subdrop.mp3", gain: 0.70, pan: 0.00 },
        { at: 0.14, file: "craft_line_glide.mp3",   gain: 0.56, pan: 0.00 },
        { at: 0.36, file: "craft_satin_glint.mp3",  gain: 0.52, pan: 0.00 },
      ],
    },
    "cinema-brand-outro-lockup": {
      summary: "片尾品牌定版收束配声：汇聚柔风 → 徽标点亮清音 → 标志性 Cmaj9 旗舰尾音和弦",
      cues: [
        { at: 0.04, file: "craft_riser_tension_swell.mp3", gain: 0.56, pan: 0.00 },
        { at: 0.22, file: "craft_liquid_glass_tap.mp3",    gain: 0.72, pan: 0.00 },
        { at: 0.26, file: "craft_finale_chord.mp3",        gain: 0.80, pan: 0.00 },
      ],
    },
    "title-demote-label": {
      summary: "大标题退居眉标配声：大字亮相定音 + 轻柔上推退位 Whoosh + 主内容弹入",
      cues: [
        { at: 0.04, file: "craft_cinema_hit_tight.mp3", gain: 0.70, pan:  0.00 },
        { at: 0.38, file: "craft_whoosh_velvet_lr.mp3", gain: 0.64, pan:  0.00 },
        { at: 0.54, file: "craft_glass_pop_2.mp3",      gain: 0.66, pan:  0.00 },
      ],
    },
    "bezier-source-converge": {
      summary: "多源光丝汇流合一配声：标尺走线汇聚 → 引力倒吸 Riser → 中心核心爆发落定",
      cues: [
        { at: 0.08, file: "craft_line_glide.mp3",            gain: 0.62, pan: -0.35 },
        { at: 0.30, file: "craft_riser_gravity_implode.mp3", gain: 0.78, pan:  0.00 },
        { at: 0.66, file: "craft_singularity_boom.mp3",      gain: 0.76, pan:  0.00 },
      ],
    },
    "before-after-slider": {
      summary: "前后对比拉杆清扫配声：蓄力快甩气刃 + 慢速精密回扫柔风 + 影院定格微音",
      cues: [
        { at: 0.14, file: "craft_whoosh_whip_fast.mp3", gain: 0.80, pan:  0.00 },
        { at: 0.46, file: "craft_whoosh_velvet_rl.mp3", gain: 0.58, pan:  0.00 },
        { at: 0.76, file: "craft_precision_tick.mp3",   gain: 0.62, pan: -0.12 },
      ],
    },
    "bottom-push-stack-wipe": {
      summary: "刚性底边顶推换幕配声：沉稳液压推气 Whoosh + 顶推落定紧致重音 + 丝绸光边余韵",
      cues: [
        { at: 0.16, file: "craft_whoosh_monolith_deep.mp3", gain: 0.82, pan: 0.00 },
        { at: 0.42, file: "craft_cinema_hit_tight.mp3",     gain: 0.72, pan: 0.00 },
        { at: 0.54, file: "craft_satin_glint.mp3",          gain: 0.54, pan: 0.12 },
      ],
    },
    "optical-iris-reveal": {
      summary: "光学圆孔光圈展开配声：丝绒光学光圈 Swell + 镜头合焦",
      cues: [
        { at: 0.08, file: "craft_velvet_iris.mp3", gain: 0.84, pan: 0.00 },
        { at: 0.56, file: "tc_cam_click.mp3",      gain: 0.62, pan: 0.00 },
      ],
    },
    "behind-text-parallax": {
      summary: "人后大字 3D 视差配声：反放铜钹推升 + 温暖电影 Sub-Drop",
      cues: [
        { at: 0.05, file: "craft_riser_reverse_cymbal.mp3", gain: 0.72, pan: 0.00 },
        { at: 0.42, file: "craft_warm_subdrop.mp3",         gain: 0.82, pan: 0.00 },
      ],
    },
    "semantic-card-flip-3d": {
      summary: "3D 深转白语义翻牌配声：真实翻牌脆响 + 90° 受光丝绸扫掠 + 结论落定",
      cues: [
        { at: 0.24, file: "fs-615337.mp3",          gain: 0.84, pan: 0.00 },
        { at: 0.40, file: "craft_satin_glint.mp3",  gain: 0.66, pan: 0.00 },
        { at: 0.58, file: "craft_glass_pop_3.mp3",  gain: 0.68, pan: 0.00 },
      ],
    },
    "text-as-mask-portal": {
      summary: "巨型字形穿屏配声：电影大师史诗 Riser→重击穿屏 + 温暖 Sub-Drop 接管全屏",
      cues: [
        { at: 0.04, file: "fs-511867.mp3",           gain: 0.80, pan: 0.00 },
        { at: 0.58, file: "craft_warm_subdrop.mp3",  gain: 0.72, pan: 0.00 },
      ],
    },
    "multi-blade-shutter-wipe": {
      summary: "5 叶片哑光光闸揭幕配声：立体声光闸波浪切开 + 双区信息轻弹",
      cues: [
        { at: 0.08, file: "craft_shutter_wave_lr.mp3", gain: 0.84, pan:  0.00, rate: 1.15 },
        { at: 0.52, file: "craft_glass_pop_2.mp3",     gain: 0.64, pan: -0.30 },
        { at: 0.62, file: "craft_glass_pop_3.mp3",     gain: 0.64, pan:  0.30 },
      ],
    },
    "z-axis-metal-deck": {
      summary: "3D 纵深叠片抽换终镜配声：三次卡牌抽换 + 旗舰 Cmaj9 终镜和弦收束",
      cues: [
        { at: 0.14, file: "fs-615337.mp3",              gain: 0.72, pan: -0.25 },
        { at: 0.36, file: "craft_whoosh_velvet_lr.mp3", gain: 0.68, pan:  0.00 },
        { at: 0.60, file: "craft_finale_chord.mp3",     gain: 0.76, pan:  0.00 },
      ],
    },
    "orbital-telemetry-rail": {
      summary: "3D 弧形光轨纵列节点配声：光轨滑线 + 三阶雷达节点依次点亮",
      cues: [
        { at: 0.08, file: "craft_line_glide.mp3",   gain: 0.62, pan: -0.25 },
        { at: 0.28, file: "craft_orbital_ping.mp3", gain: 0.68, pan:  0.00, rate: 0.94 },
        { at: 0.52, file: "craft_orbital_ping.mp3", gain: 0.72, pan:  0.20, rate: 1.06 },
        { at: 0.74, file: "craft_orbital_ping.mp3", gain: 0.74, pan:  0.35, rate: 1.16 },
      ],
    },
    "popout-letterbox-crush": {
      summary: "破框黑场挤压高潮配声：反放钹蓄势 → 挤压瞬间电影重音 Sub-Drop 破框",
      cues: [
        { at: 0.06, file: "craft_riser_reverse_cymbal.mp3", gain: 0.76, pan: 0.00 },
        { at: 0.40, file: "craft_warm_subdrop.mp3",         gain: 0.88, pan: 0.00 },
        { at: 0.44, file: "craft_cinema_hit_tight.mp3",     gain: 0.74, pan: 0.00 },
      ],
    },
    "beat-burst-counter": {
      summary: "持续累格发牌计时阵配声：多拍上行玻璃马林巴发牌 + 终值落定",
      cues: [
        { at: 0.10, file: "craft_glass_pop_1.mp3",      gain: 0.64, pan: -0.35 },
        { at: 0.28, file: "craft_glass_pop_2.mp3",      gain: 0.64, pan: -0.10 },
        { at: 0.46, file: "craft_glass_pop_3.mp3",      gain: 0.64, pan:  0.20 },
        { at: 0.68, file: "craft_cinema_hit_tight.mp3", gain: 0.76, pan:  0.00 },
      ],
    },
    "rack-focus-sector-fan": {
      summary: "柔焦活底景四卡光学跟焦配声：柔风入场 + 4 卡递进玻璃马林巴聚焦 + 全景暖和弦收束",
      cues: [
        { at: 0.05, file: "craft_whoosh_velvet_lr.mp3", gain: 0.62, pan:  0.00 },
        { at: 0.16, file: "craft_glass_pop_1.mp3",      gain: 0.60, pan: -0.45 },
        { at: 0.36, file: "craft_glass_pop_2.mp3",      gain: 0.62, pan: -0.15 },
        { at: 0.56, file: "craft_glass_pop_3.mp3",      gain: 0.64, pan:  0.18 },
        { at: 0.72, file: "craft_liquid_glass_tap.mp3", gain: 0.64, pan:  0.45 },
        { at: 0.82, file: "craft_finale_chord.mp3",     gain: 0.60, pan:  0.00 },
      ],
    },
    "tier-scan-winner": {
      summary: "三档择优领跑卡配声：双拍刻度渐入 + 优胜档 Z 轴加冕清脆玻璃音与柔和和弦",
      cues: [
        { at: 0.10, file: "craft_precision_tick.mp3",   gain: 0.60, pan: -0.25, rate: 0.96 },
        { at: 0.22, file: "craft_precision_tick.mp3",   gain: 0.62, pan:  0.00, rate: 1.06 },
        { at: 0.36, file: "craft_liquid_glass_tap.mp3", gain: 0.76, pan:  0.10 },
        { at: 0.46, file: "craft_satin_glint.mp3",      gain: 0.56, pan:  0.20 },
        { at: 0.52, file: "craft_finale_chord.mp3",     gain: 0.54, pan:  0.00 },
      ],
    },
    "ar-spec-hud": {
      summary: "实景微倾空间规格铭牌配声：标尺走线滑入 + 液态玻璃铭牌定帧",
      cues: [
        { at: 0.08, file: "craft_line_glide.mp3",       gain: 0.64, pan: -0.25 },
        { at: 0.36, file: "craft_liquid_glass_tap.mp3", gain: 0.72, pan:  0.15 },
      ],
    },
    "laser-slash-headline": {
      summary: "破晓光刃金句冲击配声：极速甩镜光刃 + 紧致低频定音冲击",
      cues: [
        { at: 0.12, file: "craft_whoosh_whip_fast.mp3", gain: 0.84, pan: 0.00 },
        { at: 0.28, file: "craft_cinema_hit_tight.mp3", gain: 0.86, pan: 0.00 },
        { at: 0.44, file: "craft_satin_glint.mp3",      gain: 0.60, pan: 0.00 },
      ],
    },
    "laser-wipe-reveal": {
      summary: "光学棱镜光刃斜切扫屏配声：反放张力预热 + 极速横扫气刃 + 丝绒低频落点与光学炫光余韵",
      cues: [
        { at: 0.14, file: "craft_riser_reverse_cymbal.mp3", gain: 0.56, pan: -0.35 },
        { at: 0.34, file: "craft_whoosh_whip_fast.mp3",     gain: 0.82, pan:  0.05 },
        { at: 0.44, file: "craft_warm_subdrop.mp3",         gain: 0.68, pan:  0.00 },
        { at: 0.54, file: "craft_satin_glint.mp3",          gain: 0.62, pan:  0.28 },
      ],
    },
    "split-speed-surge": {
      summary: "40/60 满高分屏同步量比配声：分屏展开柔风 + 双轨攀升雷达清音 + 终值定音",
      cues: [
        { at: 0.06, file: "craft_whoosh_velvet_lr.mp3", gain: 0.66, pan:  0.00 },
        { at: 0.36, file: "craft_orbital_ping.mp3",     gain: 0.68, pan:  0.25 },
        { at: 0.66, file: "craft_cinema_hit_tight.mp3", gain: 0.74, pan:  0.20 },
      ],
    },
  };

  global.MOTION_SFX_CATALOG = CATALOG;
  global.MOTION_SFX_RECIPES = RECIPES;
})(window);
