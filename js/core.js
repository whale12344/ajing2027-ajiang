/* 核心工具：配置注入、场景切换、横幅、提示、背景 */
(function () {
  const C = window.NY_CONFIG;
  const NY = (window.NY = {
    config: C,
    eggs: new Set(),
    els: {},
  });

  const $ = (sel) => document.querySelector(sel);
  NY.$ = $;
  NY.$$ = (sel) => Array.from(document.querySelectorAll(sel));

  /* 注入配置 */
  document.title = C.title;
  NY.$$("[data-field]").forEach((el) => {
    const path = el.dataset.field.split(".");
    let val = C;
    path.forEach((k) => (val = val && val[k]));
    if (typeof val === "string") el.textContent = val;
  });
  const lines = $("#letter-lines");
  if (lines) C.letter.body.forEach((t) => {
    const p = document.createElement("p");
    p.textContent = t;
    lines.appendChild(p);
  });

  /* 场景切换 */
  NY.onSceneEnterHandlers = [];
  NY.showScene = function (id) {
    const current = $(".scene.active");
    const next = document.getElementById(id);
    if (!next || next === current) return;
    if (current) {
      current.classList.add("leaving");
      setTimeout(() => {
        current.classList.remove("active", "leaving");
        next.classList.add("active");
        NY.onSceneEnterHandlers.forEach((fn) => fn(id));
      }, 700);
    } else {
      next.classList.add("active");
      NY.onSceneEnterHandlers.forEach((fn) => fn(id));
    }
  };

  /* 通知横幅 */
  let bannerTimer;
  NY.toast = function (msg, ms = 3200) {
    const b = $("#banner");
    if (!b) return;
    b.textContent = msg;
    b.classList.add("show");
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => b.classList.remove("show"), ms);
  };

  /* 悬停提示 */
  NY.moveTip = function (e) {
    const tip = $("#tip");
    if (!tip) return;
    tip.style.left = e.clientX + "px";
    tip.style.top = e.clientY - 14 + "px";
  };
  NY.bindTips = function () {
    const tip = $("#tip");
    NY.$$(".hotspot[data-tip]").forEach((el) => {
      el.addEventListener("mouseenter", (e) => {
        tip.textContent = el.dataset.tip;
        tip.classList.add("show");
        NY.moveTip(e);
      });
      el.addEventListener("mousemove", NY.moveTip);
      el.addEventListener("mouseleave", () => tip.classList.remove("show"));
    });
  };

  /* 彩蛋计数（共 13 处） */
  NY.egg = function (key, msg) {
    const total = 13;
    if (NY.eggs.has(key)) {
      if (msg) NY.toast(msg);
      return false;
    }
    NY.eggs.add(key);
    const p = $("#egg-progress");
    if (p) p.textContent = `${NY.eggs.size} / ${total}`;
    if (msg) NY.toast(`${msg}  ✦ 彩蛋 ${NY.eggs.size}/${total}`, 3600);
    if (NY.eggs.size === total) {
      setTimeout(() => NY.toast("🎁 13 样东西全被你找到了，2027 年好运加倍！", 6000), 3600);
    }
    return true;
  };

  /* 背景星空 + 暖光 */
  function initBackground() {
    const stars = $("#bg-stars"), glow = $("#bg-glow");
    if (!stars || !glow) return;
    const sctx = stars.getContext("2d"), gctx = glow.getContext("2d");
    let W, H, dots = [];
    function resize() {
      W = stars.width = glow.width = innerWidth;
      H = stars.height = glow.height = innerHeight;
      dots = Array.from({ length: Math.floor((W * H) / 9000) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.5 + 0.4, p: Math.random() * Math.PI * 2, s: 0.5 + Math.random(),
      }));
    }
    resize();
    addEventListener("resize", resize);
    (function loop(t) {
      requestAnimationFrame(loop);
      sctx.clearRect(0, 0, W, H);
      dots.forEach((d) => {
        const a = 0.35 + 0.35 * Math.sin((t / 900) * d.s + d.p);
        sctx.fillStyle = `rgba(255, 236, 200, ${a})`;
        sctx.beginPath();
        sctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        sctx.fill();
      });
      const cx = W / 2, cy = H * 0.6;
      const g = gctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.55);
      g.addColorStop(0, "rgba(120, 20, 20, 0.35)");
      g.addColorStop(0.5, "rgba(60, 8, 8, 0.18)");
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      gctx.clearRect(0, 0, W, H);
      gctx.fillStyle = g;
      gctx.fillRect(0, 0, W, H);
    })(0);
  }
  initBackground();
})();
