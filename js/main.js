/* 主入口：信笺按钮、音效 */
(function () {
  const NY = window.NY;

  document.getElementById("btn-start").addEventListener("click", () => NY.showScene("scene-room"));

  /* Web Audio 合成音效（无外部资源） */
  let ctx;
  function audio() { return ctx || (ctx = new (window.AudioContext || window.webkitAudioContext)()); }
  let ambienceNodes = null, musicNodes = null;

  function note(freq, time, dur, gain = 0.08, type = "sine") {
    const c = audio(), o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(gain, time + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    o.connect(g).connect(c.destination);
    o.start(time); o.stop(time + dur + 0.05);
  }

  /* 围炉声：低频噼啪噪声 */
  function startAmbience() {
    const c = audio();
    const bufferSize = c.sampleRate * 2;
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.15;
    const src = c.createBufferSource(); src.buffer = buffer; src.loop = true;
    const filter = c.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 380;
    const gain = c.createGain(); gain.gain.value = 0.0;
    gain.gain.linearRampToValueAtTime(0.35, c.currentTime + 1.5);
    src.connect(filter).connect(gain).connect(c.destination);
    src.start();
    const crackle = setInterval(() => {
      if (Math.random() < 0.5) note(120 + Math.random() * 200, c.currentTime, 0.06, 0.05, "square");
    }, 280);
    ambienceNodes = { src, gain, crackle };
  }

  /* 春风十里报新年：五声音阶小旋律 */
  const melody = [523, 587, 659, 784, 659, 587, 523, 440, 523, 587, 659, 784, 880, 784, 659, 523];
  function startMusic() {
    const c = audio();
    let step = 0;
    const play = () => {
      note(melody[step % melody.length], c.currentTime, 0.5, 0.06, "triangle");
      if (step % 4 === 0) note(melody[step % melody.length] / 2, c.currentTime, 0.9, 0.03, "sine");
      step++;
    };
    play();
    const timer = setInterval(play, 420);
    musicNodes = { timer };
  }

  NY.setAudio = function (kind, on) {
    audio().resume();
    if (kind === "ambience") {
      if (on && !ambienceNodes) startAmbience();
      if (!on && ambienceNodes) { ambienceNodes.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8); clearInterval(ambienceNodes.crackle); ambienceNodes = null; }
    }
    if (kind === "music") {
      if (on && !musicNodes) startMusic();
      if (!on && musicNodes) { clearInterval(musicNodes.timer); musicNodes = null; }
    }
  };

  NY.onSceneEnterHandlers.push((id) => {
    if (id === "scene-room") {
      setTimeout(() => {
        const t = document.querySelector('[data-toggle="ambience"]');
        if (t && !t.classList.contains("active")) { t.classList.add("active"); t.textContent = "开"; NY.setAudio("ambience", true); }
      }, 1200);
    }
  });
})();
