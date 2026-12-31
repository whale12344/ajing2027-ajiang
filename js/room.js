/* 场景三：除夕雅居 */
(function () {
  const NY = window.NY;
  const C = NY.config;
  const room = document.getElementById("room");
  const roomCanvas = document.getElementById("sparkle-canvas");
  const rctx = roomCanvas.getContext("2d");
  let sparks = [];

  /* 视图切换 */
  const views = {
    full:    { x: 0, y: 0, s: 1 },
    hearth:  { target: ".fireplace", s: 1.7 },
    plum:    { target: ".tree", s: 1.7 },
    table:   { target: ".table", s: 1.8 },
    screen:  { target: ".signboard", s: 1.7 },
    window:  { target: ".moon-window", s: 1.6 },
  };
  let fitScale = 1, currentView = "full";
  const ROOM_W = 1600, ROOM_H = 1000;
  /* 目标物件在房间坐标系里的中心点（与当前缩放/平移无关） */
  function roomPoint(el) {
    let x = 0, y = 0, node = el;
    while (node && node !== room) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
    return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 };
  }
  function applyView(name) {
    const v = views[name] || views.full;
    currentView = name;
    const s = fitScale * v.s;
    let x = v.x || 0, y = v.y || 0;
    if (v.target) {
      const el = room.querySelector(v.target);
      if (el) {
        const c = roomPoint(el);
        x = ROOM_W / 2 - c.x;
        y = ROOM_H / 2 - c.y;
      }
    }
    room.style.transform = `scale(${s}) translate(${x}px, ${y}px)`;
    NY.$$(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === name));
  }
  function fitRoom() {
    fitScale = Math.min(innerWidth / 1600, innerHeight / 1000);
    applyView(currentView);
  }

  /* 花朵 */
  function plantBlossoms() {
    const box = document.getElementById("blossoms");
    const spots = [
      [90, 120], [150, 90], [210, 60], [280, 40], [350, 70], [420, 110],
      [60, 200], [130, 180], [200, 150], [270, 130], [340, 160], [400, 200],
      [100, 280], [180, 250], [260, 230], [330, 270], [390, 320],
      [160, 330], [230, 320], [300, 350], [40, 150], [460, 160],
      [220, 100], [300, 90], [140, 240], [370, 230],
    ];
    spots.forEach(([x, y], i) => {
      const b = document.createElement("span");
      b.className = "blossom" + (i % 3 === 0 ? " pale" : "");
      b.style.left = x + "px";
      b.style.top = y + "px";
      b.style.animationDelay = (i * 0.13) + "s";
      b.style.transform = `scale(${0.8 + (i % 4) * 0.15})`;
      box.appendChild(b);
    });
  }

  /* 粒子（点击上升金星） */
  function burst(x, y, n = 24, hue = 45) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 4;
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3, life: 1, hue, size: 2 + Math.random() * 2 });
    }
  }
  function burstAt(el, n, hue) {
    const r = el.getBoundingClientRect();
    const rr = room.getBoundingClientRect();
    const scale = rr.width / 1600;
    burst((r.left + r.width / 2 - rr.left) / scale, (r.top + r.height / 2 - rr.top) / scale, n, hue);
  }
  (function sparkLoop() {
    requestAnimationFrame(sparkLoop);
    rctx.clearRect(0, 0, roomCanvas.width, roomCanvas.height);
    sparks = sparks.filter((p) => p.life > 0);
    sparks.forEach((p) => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.vx *= 0.98; p.life -= 0.018;
      rctx.fillStyle = `hsla(${p.hue}, 90%, 65%, ${p.life})`;
      rctx.beginPath();
      rctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      rctx.fill();
    });
  })();

  /* 烟花 */
  const fwCanvas = document.getElementById("fireworks-canvas");
  const fctx = fwCanvas.getContext("2d");
  let fwParts = [], fwOn = false;
  function firework() {
    const x = fwCanvas.width * (0.2 + Math.random() * 0.6), y = fwCanvas.height * (0.15 + Math.random() * 0.35);
    const hue = [45, 350, 200, 15][Math.floor(Math.random() * 4)];
    for (let i = 0; i < 50; i++) {
      const a = (i / 50) * Math.PI * 2, sp = 2 + Math.random() * 2.5;
      fwParts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, hue });
    }
  }
  (function fwLoop() {
    requestAnimationFrame(fwLoop);
    fctx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    if (fwOn && Math.random() < 0.03) firework();
    fwParts = fwParts.filter((p) => p.life > 0);
    fwParts.forEach((p) => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.vx *= 0.97; p.vy *= 0.97; p.life -= 0.015;
      fctx.fillStyle = `hsla(${p.hue}, 90%, 70%, ${p.life})`;
      fctx.beginPath();
      fctx.arc(p.x, p.y, 2 * p.life + 0.5, 0, Math.PI * 2);
      fctx.fill();
    });
  })();
  function launchFireworks() {
    firework(); setTimeout(firework, 400); setTimeout(firework, 900);
    if (fwOn) return;
    fwOn = true;
    setTimeout(() => (fwOn = false), 6000);
  }

  /* 萤火 */
  const ffCanvas = document.getElementById("fireflies-canvas");
  const ffctx = ffCanvas.getContext("2d");
  let flies = [], ffOn = false;
  function spawnFlies() {
    flies = Array.from({ length: 40 }, () => ({
      x: Math.random() * ffCanvas.width, y: Math.random() * ffCanvas.height,
      p: Math.random() * Math.PI * 2, s: 0.3 + Math.random() * 0.5, r: 1 + Math.random() * 1.5,
    }));
  }
  (function ffLoop(t) {
    requestAnimationFrame(ffLoop);
    ffctx.clearRect(0, 0, ffCanvas.width, ffCanvas.height);
    if (!ffOn) return;
    flies.forEach((f) => {
      f.p += 0.02 * f.s;
      f.x += Math.cos(f.p) * f.s; f.y += Math.sin(f.p * 1.3) * f.s * 0.7;
      const a = 0.5 + 0.5 * Math.sin(t / 300 + f.p);
      ffctx.fillStyle = `hsla(48, 100%, 75%, ${a})`;
      ffctx.beginPath();
      ffctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ffctx.fill();
    });
  })(0);

  /* 时钟 */
  function tick() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    document.getElementById("hud-time").textContent = `${p(d.getHours())}:${p(d.getMinutes())}`;
    document.getElementById("hud-date").textContent = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 · 星期${"日一二三四五六"[d.getDay()]}`;
  }
  function countdown() {
    const target = new Date(C.countdownTarget);
    const diff = target - Date.now();
    const el = document.getElementById("countdown-text");
    if (diff <= 0) { el.textContent = "丁未新春已至 · 恭贺新禧"; return; }
    const days = Math.floor(diff / 86400000);
    el.textContent = `距离 2027 年春节还有 ${days} 天`;
  }

  /* 物件互动 */
  const actions = {
    window: () => { launchFireworks(); NY.egg("window", "窗外的烟花放起来啦"); },
    tree: () => { ffOn = !ffOn; if (ffOn) spawnFlies(); NY.egg("tree", ffOn ? "红梅树的萤火亮了" : "萤火灭了"); },
    sign: () => { NY.egg("sign"); NY.showScene("scene-letter"); },
    brazier: () => { const f = document.getElementById("fire"); f.style.transform = "scale(1.3)"; setTimeout(() => (f.style.transform = ""), 1500); burstAt(document.querySelector(".brazier"), 30, 25); NY.egg("brazier", "炭火烧得更旺了"); },
    foodbox: () => { const el = document.querySelector(".foodbox"); el.classList.toggle("open"); burstAt(el, 28); NY.egg("foodbox", "食盒打开了，里面是满满的好运"); },
    lion: () => { const el = document.querySelector(".lion"); el.classList.add("playing"); burstAt(el, 20, 0); setTimeout(() => el.classList.remove("playing"), 4000); NY.egg("lion", "醒狮跳舞啦"); },
    fortune: () => { NY.egg("fortune"); NY.openFortune(); },
    passbox: () => { NY.egg("passbox", "密码盒打开了"); NY.openPassbox(); },
    cat: () => { const el = document.querySelector(".cat"); el.classList.add("happy"); setTimeout(() => el.classList.remove("happy"), 2500); burstAt(el, 12, 340); NY.egg("cat", "小猫咕噜咕噜地蹭了蹭你"); },
    kitty: () => { const el = document.querySelector(".kitty"); el.classList.add("happy"); setTimeout(() => el.classList.remove("happy"), 1500); burstAt(el, 24, 330); NY.egg("kitty", "Hello Kitty 送你一枚粉色蝴蝶结，本命年好运加倍"); },
    sheep: () => { const el = document.querySelector(".sheep"); el.classList.add("pulse"); setTimeout(() => el.classList.remove("pulse"), 700); burstAt(el, 20, 50); NY.egg("sheep", "小羊祝你 2027 年万事如意"); },
    dumplings: () => { burstAt(document.querySelector(".dumplings"), 16, 48); NY.egg("dumplings", "饺子出锅啦，趁热吃"); },
    koi: () => { const el = document.querySelector(".koi"); el.classList.add("swim"); setTimeout(() => el.classList.remove("swim"), 1100); burstAt(el, 18, 190); NY.egg("koi", "锦鲤附体，2027 年心想事成"); },
  };

  function init() {
    plantBlossoms();
    fitRoom();
    addEventListener("resize", fitRoom);
    applyView("full");
    roomCanvas.width = 1600; roomCanvas.height = 1000;
    fwCanvas.width = 368; fwCanvas.height = 368;
    ffCanvas.width = 520; ffCanvas.height = 620;
    tick(); setInterval(tick, 1000);
    countdown(); setInterval(countdown, 60000);
    NY.bindTips();

    NY.$$(".hotspot").forEach((el) => {
      el.addEventListener("click", () => {
        const fn = actions[el.dataset.object];
        if (fn) fn();
      });
    });

    NY.$$(".nav-btn").forEach((b) => b.addEventListener("click", () => applyView(b.dataset.view)));
    document.getElementById("btn-reletter").addEventListener("click", () => NY.showScene("scene-letter"));
    document.getElementById("btn-particles").addEventListener("click", () => NY.showScene("scene-intro"));

    NY.$$(".swatch").forEach((s) => s.addEventListener("click", () => {
      room.classList.remove("wall-teal", "wall-cream", "wall-pink");
      if (s.dataset.wall !== "red") room.classList.add("wall-" + s.dataset.wall);
      NY.$$(".swatch").forEach((x) => x.classList.toggle("active", x === s));
NY.toast(`墙色：${{ red: "朱砂红", pink: "阿晶粉", teal: "阿江青", cream: "米白" }[s.dataset.wall]}`);
    }));

    const panel = document.getElementById("menu-panel");
    document.getElementById("btn-menu").addEventListener("click", () => panel.classList.toggle("open"));
    const toggles = {
      fireworks: (on) => { fwOn = on; if (on) launchFireworks(); },
      fireflies: (on) => { ffOn = on; if (on) spawnFlies(); },
      ambience: (on) => NY.setAudio("ambience", on),
      music: (on) => NY.setAudio("music", on),
    };
    NY.$$(".toggle[data-toggle]").forEach((t) => t.addEventListener("click", () => {
      const key = t.dataset.toggle;
      const on = !t.classList.contains("active");
      t.classList.toggle("active", on);
      t.textContent = on ? "开" : "关";
      toggles[key] && toggles[key](on);
    }));
  }

  NY.onSceneEnterHandlers.push((id) => {
    if (id === "scene-room" && !room.dataset.ready) {
      room.dataset.ready = "1";
      init();
      setTimeout(() => NY.toast(C.welcome, 4200), 800);
    }
  });
})();
