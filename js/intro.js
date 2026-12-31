/* 场景一：粒子红梅绽放 */
(function () {
  const NY = window.NY;
  const canvas = document.getElementById("intro-canvas");
  const ctx = canvas.getContext("2d");
  let W, H, particles = [], running = false, startTime = 0;

  function resize() {
    W = canvas.width = innerWidth;
    H = canvas.height = innerHeight;
  }

  /* 生成红梅树形目标点 */
  function buildTargets() {
    const pts = [];
    const cx = W * (W > 768 ? 0.38 : 0.5), cy = H * 0.7;
    const scale = Math.min(W, H) / 700;
    // 树干
    for (let i = 0; i < 200; i++) {
      const t = i / 200;
      pts.push({ x: cx + (Math.random() - 0.5) * 30 * scale, y: cy - t * 260 * scale });
    }
    // 分枝
    const branches = [
      { a: -0.9, len: 300, n: 220 }, { a: -2.2, len: 280, n: 200 },
      { a: -0.4, len: 260, n: 180 }, { a: -2.7, len: 240, n: 160 },
      { a: -1.55, len: 320, n: 240 },
    ];
    branches.forEach((b) => {
      for (let i = 0; i < b.n; i++) {
        const t = Math.random();
        const spread = (Math.random() - 0.5) * 90 * scale * (0.3 + t);
        pts.push({
          x: cx + Math.cos(b.a) * b.len * scale * t + spread,
          y: cy - 240 * scale + Math.sin(b.a) * b.len * scale * t + spread * 0.5,
        });
      }
    });
    // 花团
    const clusters = [
      [cx - 220, cy - 400], [cx + 120, cy - 440], [cx - 60, cy - 500],
      [cx + 230, cy - 340], [cx - 280, cy - 280], [cx + 40, cy - 360],
      [cx - 150, cy - 540], [cx + 180, cy - 540],
    ];
    clusters.forEach(([x, y]) => {
      for (let i = 0; i < 160; i++) {
        const r = Math.random() * 70 * scale, a = Math.random() * Math.PI * 2;
        pts.push({ x: cx + (x - cx) * scale + Math.cos(a) * r, y: cy + (y - cy) * scale + Math.sin(a) * r });
      }
    });
    return pts;
  }

  function start() {
    resize();
    const targets = buildTargets();
    particles = targets.map((t) => ({
      x: W / 2 + (Math.random() - 0.5) * 40,
      y: H + 20,
      tx: t.x, ty: t.y,
      vx: 0, vy: 0,
      delay: Math.random() * 1200,
      hue: Math.random() < 0.25 ? 45 : Math.random() < 0.6 ? 8 : 350,
      light: 50 + Math.random() * 30,
      size: Math.random() * 2.2 + 0.8,
      tw: Math.random() * Math.PI * 2,
    }));
    running = true;
    startTime = performance.now();
    document.getElementById("intro-caption").classList.remove("show");
    const acts = document.querySelector(".intro-actions");
    acts.classList.remove("show");
    setTimeout(() => document.getElementById("intro-caption").classList.add("show"), 3200);
    setTimeout(() => acts.classList.add("show"), 3800);
  }

  function loop(t) {
    if (!running) return;
    requestAnimationFrame(loop);
    const elapsed = t - startTime;
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p) => {
      if (elapsed < p.delay) return;
      const k = 0.045 + Math.random() * 0.01;
      p.vx += (p.tx - p.x) * k;
      p.vy += (p.ty - p.y) * k;
      p.vx *= 0.86; p.vy *= 0.86;
      p.x += p.vx; p.y += p.vy;
      const settle = Math.abs(p.tx - p.x) < 3 && Math.abs(p.ty - p.y) < 3;
      const flick = settle ? 0.7 + 0.3 * Math.sin(t / 400 + p.tw) : 1;
      ctx.fillStyle = `hsla(${p.hue}, 90%, ${p.light}%, ${flick})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  NY.startIntro = start;
  NY.onSceneEnterHandlers.push((id) => {
    if (id === "scene-intro") { running = false; setTimeout(start, 100); requestAnimationFrame(loop); }
  });
  addEventListener("resize", () => { if (running) start(); });

  document.getElementById("btn-replay").addEventListener("click", () => start());
  document.getElementById("btn-to-letter").addEventListener("click", () => {
    running = false;
    NY.showScene("scene-letter");
  });

  // 首次加载：开场场景默认就是激活状态，不会触发场景切换事件，需要主动启动
  setTimeout(() => {
    if (document.getElementById("scene-intro").classList.contains("active")) {
      start();
      requestAnimationFrame(loop);
    }
  }, 300);
})();
