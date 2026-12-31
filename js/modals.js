/* 弹窗：灵签、密码盒、照片查看器 */
(function () {
  const NY = window.NY;
  const C = NY.config;
  const modal = document.getElementById("modal");
  const content = document.getElementById("modal-content");
  const viewer = document.getElementById("viewer");

  function openModal(html) {
    content.innerHTML = html;
    modal.classList.add("open");
  }
  function closeModal() {
    modal.classList.remove("open");
  }
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  viewer.addEventListener("click", (e) => { if (e.target === viewer) closeViewer(); });
  document.getElementById("viewer-close").addEventListener("click", closeViewer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModal(); closeViewer(); }
  });

  /* ---- 灵签 ---- */
  NY.openFortune = function () {
    const f = C.fortunes[Math.floor(Math.random() * C.fortunes.length)];
    openModal(`
      <div class="badge-wrap"><span class="fortune-badge">${f.level}</span></div>
      <h3>${f.title}</h3>
      <div class="fortune-verse">${f.verse.map((l) => `<p>${l}</p>`).join("")}</div>
      <p class="fortune-text">${f.text}</p>
      <div class="modal-actions">
        <button class="btn btn-primary" id="fortune-again">再抽一支</button>
        <button class="btn btn-ghost" id="fortune-close">关闭</button>
      </div>`);
    document.getElementById("fortune-again").addEventListener("click", NY.openFortune);
    document.getElementById("fortune-close").addEventListener("click", closeModal);
  };

  /* ---- 密码盒：第一次需输入密码，之后记住；每次都先展示悄悄话，再翻画册 ---- */
  const PASS_KEY = "ny2027-passbox-unlocked";
  let passboxUnlocked = false;
  try { passboxUnlocked = localStorage.getItem(PASS_KEY) === "1"; } catch (e) { /* 本地存储不可用时每次都需输入 */ }
  const syncPassbox = () => { document.querySelector(".passbox")?.classList.toggle("unlocked", passboxUnlocked); };
  syncPassbox();

  NY.openPassbox = function () {
    if (passboxUnlocked) { openSecret(); return; }
    const s = C.secret;
    openModal(`
      <div class="lock-icon">🔒</div>
      <h3>${s.lockedTitle}</h3>
      <p class="modal-sub">${s.lockedSub}</p>
      <p class="modal-hint">${s.hint}</p>
      <div class="pass-row">
        <input id="pass-input" type="text" inputmode="numeric" maxlength="4" placeholder="输入 4 个数字" autocomplete="off">
        <button class="btn btn-primary" id="pass-submit">打开</button>
      </div>
      <p class="pass-error" id="pass-error"></p>`);
    const input = document.getElementById("pass-input");
    input.focus();
    const submit = () => {
      if (input.value.trim() === s.password) {
        passboxUnlocked = true;
        try { localStorage.setItem(PASS_KEY, "1"); } catch (e) { /* 忽略 */ }
        syncPassbox();
        openSecret();
      } else {
        document.getElementById("pass-error").textContent = "不对哦，再想想";
        input.select();
      }
    };
    document.getElementById("pass-submit").addEventListener("click", submit);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
  };

  function openSecret() {
    const s = C.secret;
    openModal(`
      <div class="lock-icon">💝</div>
      <h3>${s.title}</h3>
      <div class="secret-body">
        ${s.body.map((l) => `<p>${l}</p>`).join("")}
        <p class="secret-sign">${s.sign}</p>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" id="secret-photos">📷 翻开画册</button>
        <button class="btn btn-ghost" id="secret-close">先不看了</button>
      </div>`);
    document.getElementById("secret-photos").addEventListener("click", () => { closeModal(); NY.openViewer(0); });
    document.getElementById("secret-close").addEventListener("click", closeModal);
  }

  /* ---- 相册：摊开的两页，每页一张照片 ---- */
    const n = C.photos.length;
  const perSpread = 2;
  const spreadCount = Math.ceil(n / perSpread);
  let viewerSpread = 0;

  function renderPage(el, idx) {
    if (idx >= n) { el.innerHTML = '<p class="page-end">—— 后面还没有贴照片 ——</p>'; return; }
    const p = C.photos[idx];
    el.innerHTML = `
      <figure class="polaroid ${idx % 2 ? "tilt-right" : "tilt-left"}">
        <span class="tape tape-tl"></span><span class="tape tape-br"></span>
        <div class="polaroid-img"><img src="${p.src}" alt="${p.title}" loading="lazy"></div>
        <figcaption>${p.title}</figcaption>
      </figure>`;
  }
  function showSpread(i) {
    viewerSpread = ((i % spreadCount) + spreadCount) % spreadCount;
    renderPage(document.getElementById("page-left-content"), viewerSpread * perSpread);
    renderPage(document.getElementById("page-right-content"), viewerSpread * perSpread + 1);
    document.getElementById("page-left-num").textContent = viewerSpread * perSpread + 1;
    document.getElementById("page-right-num").textContent = Math.min(viewerSpread * perSpread + 2, n);
    document.getElementById("viewer-count").textContent = `第 ${viewerSpread + 1} / ${spreadCount} 页`;
  }
  function flip(dir) {
    const book = document.querySelector(".album-book");
    book.classList.remove("flip-next", "flip-prev");
    void book.offsetWidth;
    book.classList.add(dir > 0 ? "flip-next" : "flip-prev");
    setTimeout(() => showSpread(viewerSpread + dir), 180);
  }
  NY.openViewer = function (i) {
    showSpread(i || 0);
    viewer.classList.add("open");
  };
  function closeViewer() { viewer.classList.remove("open"); }
  document.getElementById("viewer-prev").addEventListener("click", () => flip(-1));
  document.getElementById("viewer-next").addEventListener("click", () => flip(1));
  document.getElementById("viewer-hide").addEventListener("click", closeViewer);

  /* 键盘左右翻页 */
  document.addEventListener("keydown", (e) => {
    if (!viewer.classList.contains("open")) return;
    if (e.key === "ArrowLeft") flip(-1);
    if (e.key === "ArrowRight") flip(1);
  });
})();
