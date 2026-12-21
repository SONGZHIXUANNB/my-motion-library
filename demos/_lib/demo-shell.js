(function () {
  const params = new URLSearchParams(window.location.search);
  const initialSkin = params.get("skin") || "deep-orange";
  const isEmbed = params.get("embed") === "1";
  const isMini = params.get("mini") === "1";
  const hideControls = params.get("controls") === "0";

  if (isEmbed) document.body.classList.add("embed");
  if (isMini) document.body.classList.add("embed-mini");
  if (isEmbed || hideControls) document.body.classList.add("embed-hide-controls");

  let currentSkin = window.applyMotionSkin(initialSkin);
  let speed = Number(params.get("speed") || 1);
  let paused = false;
  let durationSec = 3.2;
  let elapsed = 0;
  let lastTs = null;
  let renderFn = null;

  function resizeStage() {
    const stage = document.getElementById("stage");
    if (!stage) return;
    const scale = Math.min(window.innerWidth / 960, window.innerHeight / 540);
    stage.style.transform = `scale(${scale})`;
  }
  window.addEventListener("resize", resizeStage);
  window.addEventListener("DOMContentLoaded", resizeStage);

  function mountControls() {
    if (document.getElementById("demo-controls")) return;
    const bar = document.createElement("div");
    bar.id = "demo-controls";
    bar.innerHTML = `
      <button class="ctrl-btn" id="dc-play">暂停</button>
      <button class="ctrl-btn" id="dc-replay">重播</button>
      <button class="ctrl-btn" id="dc-speed">${speed}×</button>
      <span style="width:1px;height:14px;background:rgba(255,255,255,0.16);margin:0 2px;"></span>
      <button class="skin-dot" data-skin="deep-orange" title="深橙" style="background:#F59E0B"></button>
      <button class="skin-dot" data-skin="neon" title="霓虹" style="background:#22D3EE"></button>
      <button class="skin-dot" data-skin="tactical-lime" title="黑绿" style="background:#B8E92D"></button>
      <button class="skin-dot" data-skin="royal-blue" title="宝蓝" style="background:#2563EB"></button>
    `;
    document.body.appendChild(bar);

    bar.querySelector("#dc-play").onclick = () => {
      paused = !paused;
      bar.querySelector("#dc-play").textContent = paused ? "播放" : "暂停";
    };
    bar.querySelector("#dc-replay").onclick = () => {
      elapsed = 0;
      paused = false;
      bar.querySelector("#dc-play").textContent = "暂停";
    };
    bar.querySelector("#dc-speed").onclick = () => {
      speed = speed === 1 ? 0.5 : speed === 0.5 ? 1.5 : 1;
      bar.querySelector("#dc-speed").textContent = `${speed}×`;
    };
    bar.querySelectorAll(".skin-dot").forEach((dot) => {
      if (dot.dataset.skin === currentSkin.id) dot.classList.add("active");
      dot.onclick = () => {
        currentSkin = window.applyMotionSkin(dot.dataset.skin);
        bar.querySelectorAll(".skin-dot").forEach((d) =>
          d.classList.toggle("active", d.dataset.skin === currentSkin.id)
        );
      };
    });
  }

  window.addEventListener("message", (ev) => {
    const data = ev.data || {};
    if (data.type === "set-skin" && data.skin) {
      currentSkin = window.applyMotionSkin(data.skin);
      if (renderFn) renderFn(Math.min(elapsed, durationSec), Math.min(1, elapsed / durationSec), currentSkin);
    } else if (data.type === "replay") {
      elapsed = 0;
      paused = false;
    } else if (data.type === "set-speed" && typeof data.speed === "number") {
      speed = data.speed;
    } else if (data.type === "toggle-play") {
      paused = typeof data.paused === "boolean" ? data.paused : !paused;
    }
  });

  function tick(ts) {
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (!paused) {
      elapsed += dt * speed;
      const cycle = durationSec + 0.65; // 末帧保留 0.65s 停顿后再循环
      if (elapsed > cycle) elapsed = 0;
    }

    const clampedT = Math.min(elapsed, durationSec);
    const progress = durationSec > 0 ? clampedT / durationSec : 1;
    if (renderFn) renderFn(clampedT, progress, currentSkin);

    requestAnimationFrame(tick);
  }

  window.DemoShell = {
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    easeOut: (t) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3),
    easeInOut: (t) => {
      const x = Math.max(0, Math.min(1, t));
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    },
    spring: (t, delay = 0, dur = 0.45) => {
      const x = Math.max(0, Math.min(1, (t - delay) / dur));
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      return 1 - Math.pow(2, -10 * x) * Math.cos((x * 10 - 0.75) * ((2 * Math.PI) / 3));
    },
    cubicBezier: (x1, y1, x2, y2) => {
      const sample = (u, p1, p2) => {
        const inv = 1 - u;
        return 3 * inv * inv * u * p1 + 3 * inv * u * u * p2 + u * u * u;
      };
      return (t) => {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        let lo = 0;
        let hi = 1;
        let mid = t;
        for (let i = 0; i < 12; i++) {
          mid = (lo + hi) * 0.5;
          const x = sample(mid, x1, x2);
          if (x < t) lo = mid;
          else hi = mid;
        }
        return sample(mid, y1, y2);
      };
    },
    register(opts) {
      durationSec = opts.durationSec || 3.2;
      renderFn = opts.render;
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
          resizeStage();
          mountControls();
          requestAnimationFrame(tick);
        });
      } else {
        resizeStage();
        mountControls();
        requestAnimationFrame(tick);
      }
    },
  };
})();
