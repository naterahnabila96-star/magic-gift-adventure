/* ===== The Lost Christmas Magic — engine (assets, audio, Lumi, dialog, drag, effects) ===== */
(function () {
  const C = window.CONFIG, A = window.ASSETS;
  const $ = (s, r = document) => r.querySelector(s);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const E = (window.G = { $, wait, ok: {}, child: null, state: null, muted: false, music: false });

  /* ---------------- error reporting ---------------- */
  function showErr(m) { const e = $("#err"); e.textContent = "Oops: " + m; e.style.display = "block"; setTimeout(() => (e.style.display = "none"), 6000); }
  window.addEventListener("error", ev => showErr(ev.message));
  window.addEventListener("unhandledrejection", ev => showErr(String(ev.reason && ev.reason.message || ev.reason)));

  /* ---------------- image preloading ---------------- */
  E.preload = function (onProgress) {
    const keys = Object.keys(A); let n = 0;
    const extra = [];
    return Promise.all([...keys.map(k => new Promise(res => {
      const im = new Image();
      im.onload = () => { E.ok[k] = true; onProgress(++n / (keys.length + extra.length)); res(); };
      im.onerror = () => { E.ok[k] = false; onProgress(++n / (keys.length + extra.length)); res(); };
      im.src = A[k].file;
    })), ...extra.map(f => new Promise(res => {
      const im = new Image();
      im.onload = () => { E.ok[f] = true; onProgress(++n / (keys.length + extra.length)); res(); };
      im.onerror = () => { E.ok[f] = false; onProgress(++n / (keys.length + extra.length)); res(); };
      im.src = f;
    }))]);
  };
  E.has = k => !!E.ok[k];
  /* picture element: real image if it exists, otherwise a clearly-labelled placeholder */
  E.pic = function (key) {
    if (key === "lumi_face") {
      const k = E.has("lumi_idle") ? "lumi_idle" : null;
      const im = document.createElement("img"); im.src = k ? A[k].file : "lumi-character.png"; im.alt = "Lumi"; return im;
    }
    if (E.has(key)) { const im = document.createElement("img"); im.src = A[key].file; im.alt = key; im.draggable = false; return im; }
    const d = document.createElement("div"); d.className = "ph"; d.textContent = (A[key] ? A[key].file.replace("assets/", "") : key); return d;
  };
  E.setBg = function (el, key, fallback) {
    el.classList.remove("ph-bg");
    if (E.has(key)) el.style.backgroundImage = `url(${A[key].file})`;
    else if (fallback && E.has(fallback) && A[fallback]) el.style.backgroundImage = `url(${A[fallback].file})`;
    else if (fallback && E.ok[fallback]) el.style.backgroundImage = `url(${fallback})`;
    else { el.style.backgroundImage = ""; el.classList.add("ph-bg"); }
  };

  /* ---------------- progress saving (one save per child) ---------------- */
  const KEY = c => "lostChristmasMagic_" + c;
  E.load = c => { try { return JSON.parse(localStorage.getItem(KEY(c))) || { done: 0 }; } catch (e) { return { done: 0 }; } };
  E.save = () => { try { localStorage.setItem(KEY(E.child), JSON.stringify(E.state)); } catch (e) { } };
  E.reset = c => { try { localStorage.removeItem(KEY(c)); } catch (e) { } };
  try { E.muted = localStorage.getItem("lcm_muted") === "1"; E.music = localStorage.getItem("lcm_music") === "1"; } catch (e) { }

  /* ---------------- audio (Web Audio, unlocked by first tap for iOS) ---------------- */
  let ctx = null, voiceSrc = null, voiceGain, sfxGain, musicGain;
  const buffers = {}, loading = {};
  E.unlock = function () {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC();
      voiceGain = ctx.createGain(); voiceGain.connect(ctx.destination);
      sfxGain = ctx.createGain(); sfxGain.gain.value = .35; sfxGain.connect(ctx.destination);
      musicGain = ctx.createGain(); musicGain.gain.value = .07; musicGain.connect(ctx.destination);
      const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0);
      // iPhone: let sound play even when the ring/silent switch is on
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { }
      try { const keep = new Audio("data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAAGQAACuoAGhoaIyMjIy0tLS02NjY2QEBAQEpKSkpTU1NTXV1dXWZmZmZwcHBweXl5eYODg4ONjY2NlpaWlqCgoKCpqamps7Ozs729vb3GxsbG0NDQ0NnZ2dnj4+Pj7Ozs7Pb29vb/////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQCUgAAAAAAAArqJwTg6QAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsSjAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsSjAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsSjAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ=="); keep.loop = true; keep.volume = 0.01; keep.setAttribute("playsinline", ""); keep.play().catch(() => { }); E._keepAlive = keep; } catch (e) { }
      getBuf(C.commonFile); Object.keys(C.voiceFiles || {}).forEach(getBuf);
      applyMute();
    }
    if (ctx.state === "suspended") ctx.resume();
    if (!E._ttsPrimed && window.speechSynthesis) { E._ttsPrimed = true; try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } catch (e) { } }
  };
  function getBuf(file) {
    if (buffers[file]) return Promise.resolve(buffers[file]);
    if (loading[file]) return loading[file];
    return (loading[file] = fetch(file).then(r => { if (!r.ok) throw new Error(file + " " + r.status); return r.arrayBuffer(); })
      .then(ab => new Promise((res, rej) => ctx.decodeAudioData(ab, res, rej)))
      .then(b => (buffers[file] = b)).catch(e => { console.warn("audio", file, e); return null; }));
  }
  function applyMute() { if (!ctx) return; voiceGain.gain.value = E.muted ? 0 : 1; sfxGain.gain.value = E.muted ? 0 : .35; musicGain.gain.value = E.muted || !E.music ? 0 : .07; }
  E.stopVoice = () => { try { voiceSrc && voiceSrc.stop(); } catch (e) { } voiceSrc = null; };
  /* play part of a file. Never blocks the game: resolves when finished OR immediately if unavailable */
  E.play = function (file, cue) {
    if (!ctx || !file) return Promise.resolve();
    E.stopVoice();
    return getBuf(file).then(buf => new Promise(res => {
      if (!buf) return res();
      const s = ctx.createBufferSource(); s.buffer = buf; s.connect(voiceGain);
      const st = cue ? cue[0] : 0, du = cue ? Math.max(.1, Math.min(cue[1], buf.duration) - st) : buf.duration;
      s.onended = () => { if (voiceSrc === s) voiceSrc = null; res(); };
      voiceSrc = s; s.start(0, st, du);
      E.lumi && E.lumi.talk(du * 1000);
    }));
  };
  /* Free fallback voice: the phone's own text-to-speech reads Lumi's lines that have no recording */
  let ttsVoice = null;
  function pickVoice() {
    try {
      const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
      const pref = ["Samantha", "Karen", "Moira", "Tessa", "Serena", "Kathy", "Victoria", "Google UK English Female", "Google US English"];
      ttsVoice = pref.map(n => vs.find(v => v.name.indexOf(n) === 0)).find(Boolean) || vs.find(v => /female/i.test(v.name)) || vs[0] || null;
    } catch (e) { }
  }
  try { speechSynthesis.onvoiceschanged = pickVoice; pickVoice(); } catch (e) { }
  E.speak = function (text) {
    if (E.muted || !C.deviceVoice || !window.speechSynthesis) return;
    try {
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/[♥✓]/g, ""));
      if (!ttsVoice) pickVoice(); if (ttsVoice) u.voice = ttsVoice;
      u.lang = (ttsVoice && ttsVoice.lang) || "en-GB"; u.pitch = 1.45; u.rate = 0.92; u.volume = 1;
      u.onstart = () => E.lumi && E.lumi.talk(Math.min(9000, text.length * 70));
      speechSynthesis.speak(u);
    } catch (e) { }
  };
  E.stopSpeak = () => { try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) { } };
  /* look up a new recording by its sentence */
  const norm = t => String(t).toLowerCase().replace(/[^a-z0-9]/g, "");
  const VIDX = {};
  Object.entries(C.voiceFiles || {}).sort((a, b) => /_fix/.test(a[0]) - /_fix/.test(b[0])).forEach(([file, rows]) => rows.forEach(([s, e2, t]) => { VIDX[norm(t)] = { file, cue: [s, e2] }; }));
  E.VT = t => VIDX[norm(t)] || null;
  E.voiceFor = t => VIDX[norm(t)] || null;
  const OLD = { "Yay! You're amazing!": 6, "Oopsie! Let's try again!": 7, "Take your time. I'm right here!": 8, "Hooray! You've discovered a magical treasure!": 9 };
  E.VK = t => E.VT(t) || (OLD[t] ? E.V(OLD[t]) : null);
  E.V = n => C.common[n - 1] ? { file: C.commonFile, cue: C.common[n - 1] } : null;              // common line n (1-18)
  E.PV = key => { if (!C.playOldPersonalAudio) return null; const cu = (C.personalCues[E.child] || {})[key]; return cu ? { file: C.players[E.child].voiceFile, cue: cu } : null; };
  E.playV = v => v ? E.play(v.file, v.cue) : Promise.resolve();

  /* synthesised sound effects */
  function tone(f, t0, d, type = "sine", vol = .5, slide) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t0); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t0 + d);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .01); g.gain.exponentialRampToValueAtTime(.001, t0 + d);
    o.connect(g); g.connect(sfxGain); o.start(t0); o.stop(t0 + d + .05);
  }
  E.sfx = function (n) {
    if (!ctx) return; const t = ctx.currentTime;
    if (/^tone\d+$/.test(n)) { const f = [523, 587, 659, 698, 784, 880, 988, 1047, 1175, 1319, 1397, 1568][+n.slice(4) % 12]; tone(f, t, .22, "sine", .4); return; }
    switch (n) {
      case "sparkle": [1568, 2093, 2637, 3136].forEach((f, i) => tone(f, t + i * .05, .25, "sine", .25)); break;
      case "pop": tone(500, t, .12, "triangle", .5, 900); break;
      case "collect": [784, 988, 1175].forEach((f, i) => tone(f, t + i * .07, .2, "triangle", .35)); break;
      case "win": [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, t + i * .09, .35, "triangle", .35)); break;
      case "soft": tone(330, t, .25, "sine", .35, 250); break;
      case "drum": tone(140, t, .22, "sine", .9, 60); tone(220, t, .05, "square", .12); break;
      case "boing": tone(220, t, .3, "sine", .4, 520); break;
      case "step": tone(900, t, .08, "sine", .2, 1300); break;
      case "magic": for (let i = 0; i < 10; i++) tone(800 + i * 160, t + i * .04, .3, "sine", .14); break;
      case "key": tone(660, t, .08, "square", .12); break;
      case "ring": [0, .18].forEach(d => { tone(1320, t + d, .14, "square", .12); tone(1660, t + d + .07, .12, "square", .1); }); break;
      case "splash": for (let i = 0; i < 8; i++) tone(300 + Math.random() * 900, t + i * .03, .25, "triangle", .12, 120); break;
      case "boom": tone(90, t, .5, "sawtooth", .15, 40); [1200, 1600, 2000].forEach((f, i) => tone(f, t + .05 + i * .03, .5, "sine", .07)); break;
    }
  };
  /* optional background music: soft music box (traditional "Jingle Bells", public domain) */
  const MEL = [[64, 1], [64, 1], [64, 2], [64, 1], [64, 1], [64, 2], [64, 1], [67, 1], [60, 1.5], [62, .5], [64, 4], [65, 1], [65, 1], [65, 1.5], [65, .5], [65, 1], [64, 1], [64, 1], [64, .5], [64, .5], [64, 1], [62, 1], [62, 1], [64, 1], [62, 2], [67, 2]];
  let musicTimer = null;
  function musicLoop() {
    if (!ctx) return; let t = ctx.currentTime + .1; const beat = .34;
    MEL.forEach(([m, d]) => { const f = 440 * Math.pow(2, (m + 12 - 69) / 12); const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.6, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + d * beat + .5); o.connect(g); g.connect(musicGain); o.start(t); o.stop(t + d * beat + .6); t += d * beat; });
    musicTimer = setTimeout(musicLoop, (MEL.reduce((a, b) => a + b[1], 0) * beat + 2.5) * 1000);
  }
  E.setMusic = on => { E.music = on; try { localStorage.setItem("lcm_music", on ? "1" : "0"); } catch (e) { } applyMute(); clearTimeout(musicTimer); if (on && ctx) musicLoop(); refreshHud(); };
  E.setMuted = m => { E.muted = m; if (m) E.stopSpeak(); try { localStorage.setItem("lcm_muted", m ? "1" : "0"); } catch (e) { } if (m) E.stopVoice(); applyMute(); refreshHud(); };

  /* ---------------- HUD ---------------- */
  const ICON = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/></svg>',
    snd: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
    mute: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>',
    music: '<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M5 9h4l5-4v14l-5-4H5z"/><path d="M17 8a5 5 0 0 1 0 8" stroke="#7b2f8f" stroke-width="2" fill="none"/></svg>'
  };
  E.ICON = ICON;
  function refreshHud() {
    document.querySelectorAll("[data-h=snd]").forEach(b => { b.innerHTML = E.muted ? ICON.mute : ICON.snd; b.setAttribute("aria-label", E.muted ? "Sound off" : "Sound on"); });
    document.querySelectorAll("[data-h=music]").forEach(b => { b.innerHTML = ICON.music; b.classList.toggle("off", !E.music); b.setAttribute("aria-pressed", E.music); });
  }
  E.refreshHud = refreshHud;
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-h]"); if (!b) return;
    E.unlock(); const h = b.dataset.h;
    if (h === "snd") E.setMuted(!E.muted);
    if (h === "music") E.setMusic(!E.music);
  });

  /* ---------------- stage geometry ---------------- */
  E.stage = () => $("#scene");
  E.land = () => innerWidth > innerHeight;
  function setUnit() { document.documentElement.style.setProperty("--u", Math.min(innerWidth, innerHeight) / 100 + "px"); }
  addEventListener("resize", setUnit); setUnit();
  /* place a picture object. x,y in % of stage; w in "u" (1% of the short side) */
  E.obj = function (key, o = {}) {
    const el = document.createElement("div"); el.className = "obj " + (o.cls || "");
    el.appendChild(E.pic(key));
    el.style.left = o.x + "%"; el.style.top = o.y + "%";
    el.style.width = `calc(var(--u)*${o.w || 16})`; el.style.height = `calc(var(--u)*${o.h || o.w || 16})`;
    if (o.z) el.style.zIndex = o.z;
    el.dataset.key = key;
    (o.parent || E.layer).appendChild(el);
    return el;
  };
  E.pos = el => { const r = el.getBoundingClientRect(), s = E.stage().getBoundingClientRect(); return { x: (r.left + r.width / 2 - s.left) / s.width * 100, y: (r.top + r.height / 2 - s.top) / s.height * 100 }; };
  E.fly = function (el, x, y, ms = 600, scale) {
    el.style.transition = `left ${ms}ms cubic-bezier(.4,0,.2,1),top ${ms}ms cubic-bezier(.4,-0.4,.3,1.2),transform ${ms}ms`;
    el.style.left = x + "%"; el.style.top = y + "%"; if (scale != null) el.style.transform = `translate(-50%,-50%) scale(${scale})`;
    return wait(ms).then(() => { el.style.transition = ""; });
  };
  E.anim = (el, c, ms = 650) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); setTimeout(() => el.classList.remove(c), ms); };

  /* ---------------- tap / drag (touch friendly, with tap alternative) ---------------- */
  E.tap = function (el, fn) {
    el.classList.add("tap");
    el.addEventListener("pointerup", e => { if (el._dragged) return; E.unlock(); E.idlePing(); fn(e); });
  };
  /* drag el onto zones. opts.zones: [{el, accept:()=>bool, onDrop:()=>void}]
     A simple tap on el sends it to opts.auto() zone (for little fingers). */
  E.drag = function (el, opts) {
    el.classList.add("tap");
    let sx, sy, ox, oy, moved = false, id = null;
    el.addEventListener("pointerdown", e => {
      if (el._locked) return; E.unlock(); E.idlePing();
      id = e.pointerId; try { el.setPointerCapture(id); } catch (_) { }
      sx = e.clientX; sy = e.clientY; const p = E.pos(el); ox = p.x; oy = p.y; moved = false; el._dragged = false;
    });
    el.addEventListener("pointermove", e => {
      if (e.pointerId !== id) return;
      if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) { moved = true; el._dragged = true; el.classList.add("dragging"); }
      if (moved) { const s = E.stage().getBoundingClientRect(); el.style.left = (e.clientX - s.left) / s.width * 100 + "%"; el.style.top = (e.clientY - s.top) / s.height * 100 + "%"; }
    });
    const up = e => {
      if (e.pointerId !== id) return; id = null; el.classList.remove("dragging");
      if (!moved) { const z = opts.auto && opts.auto(); if (z) send(z); else if (opts.onTap) opts.onTap(); return; }
      const hit = (opts.zones || []).find(z => { const r = z.el.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; });
      if (hit && (!hit.accept || hit.accept())) { el._locked = true; hit.onDrop(el); }
      else { E.fly(el, ox, oy, 350); if (hit && opts.onWrong) opts.onWrong(hit); }
      setTimeout(() => (el._dragged = false), 30);
    };
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    async function send(z) {
      if (z.accept && !z.accept()) { opts.onWrong && opts.onWrong(z); return; }
      el._locked = true; const p = E.pos(z.el); await E.fly(el, p.x, p.y, 550); z.onDrop(el);
    }
  };

  /* ---------------- Lumi (sprite frames) ---------------- */
  E.makeLumi = function (parent) {
    const el = document.createElement("div"); el.id = "lumi";
    const body = document.createElement("div"); body.className = "body"; el.appendChild(body);
    const img = document.createElement("img"); img.alt = "Lumi"; body.appendChild(img);
    const sprite = E.has("lumi_idle");
    if (!sprite) { el.classList.add("portrait"); img.src = "lumi-character.png"; }
    const F = f => { const k = "lumi_" + f; if (sprite) img.src = A[E.has(k) ? k : "lumi_idle"].file; };
    let mood = "idle", talkT = null, blinkT = null, talkEnd = 0;
    F("idle");
    function blink() { blinkT = setTimeout(() => { if (mood === "idle" && !talkT && E.has("lumi_blink")) { F("blink"); setTimeout(() => mood === "idle" && !talkT && F("idle"), 150); } blink(); }, 2200 + Math.random() * 2600); }
    blink();
    const L = {
      el,
      talk(ms) {
        talkEnd = Math.max(talkEnd, Date.now() + ms);
        if (talkT) return; el.classList.add("talking"); let open = false;
        talkT = setInterval(() => {
          if (Date.now() > talkEnd) { clearInterval(talkT); talkT = null; el.classList.remove("talking"); F(mood === "idle" ? "idle" : mood); return; }
          open = !open; if (mood === "idle") F(open ? "talk" : "idle");
        }, 120 + Math.random() * 60);
      },
      stopTalk() { talkEnd = 0; },
      async happy() { mood = "happy"; F("happy"); E.anim(el, "jump", 1150); await wait(600); if (E.has("lumi_cheer")) F("cheer"); await wait(800); mood = "idle"; F("idle"); },
      async sad() { mood = "sad"; F("sad"); E.anim(el, "sad", 1400); await wait(1500); mood = "idle"; F("idle"); },
      side(s) { // move to a corner, out of the way
        const r = s === "right";
        el.classList.toggle("flip", r && !sprite ? false : r);
        el.style.left = r ? `calc(100% - var(--u)*31)` : `calc(var(--u)*1)`;
        el.style.bottom = `calc(var(--u)*1)`;
        L.at = s;
      },
      async walkIn(s = "left") {
        el.style.transition = "none"; el.style.left = s === "left" ? "-40%" : "120%"; el.style.bottom = `calc(var(--u)*1)`; void el.offsetWidth; el.style.transition = "";
        el.classList.add("walk"); L.side(s); await wait(950); el.classList.remove("walk");
      },
      point(target) {
        if (!target) return; mood = "point"; F("point");
        const p = E.pos(target); const s = E.stage().getBoundingClientRect(), lr = el.getBoundingClientRect();
        el.classList.toggle("flip", p.x < (lr.left - s.left + lr.width / 2) / s.width * 100);
        E.showArrow(target);
        setTimeout(() => { if (mood === "point") { mood = "idle"; F("idle"); el.classList.toggle("flip", L.at === "right"); } }, 2600);
      }
    };
    parent.appendChild(el); E.lumi = L; return L;
  };
  E.showArrow = function (target) {
    const a = document.createElement("div"); a.className = "arrow"; const p = E.pos(target);
    a.style.left = p.x + "%"; a.style.top = (p.y - 3) + "%"; E.stage().appendChild(a);
    target.classList.add("hint"); setTimeout(() => { a.remove(); target.classList.remove("hint"); }, 2800);
  };

  /* ---------------- dialog with typewriter, tap to continue, voice replay ---------------- */
  const SPEAKERS = {
    lumi: { name: "Lumi", face: null }, snowman: { name: "Snowman", face: "snowman_sad" }, snowman2: { name: "Snowman", face: "snowman_plain_happy" },
    pip: { name: "Pip", face: "pip_sad" }, pip2: { name: "Pip", face: "pip_happy" }, aunty: { name: "Aunty Nabila", face: "gift_box" },
    toys: { name: "The Toys", face: "toy_bear" }, princess: { name: "Princess Starlight", face: "princess_rainbow" },
    rabbit: { name: "Bunny", face: "animal_rabbit" }, elephant: { name: "Ellie", face: "elephant_happy" }, fox: { name: "Little Fox", face: "animal_fox" },
    pupils: { name: "The pupils", face: "toy_bear" }, doll: { name: "Dolly", face: "doll_base" }, fawn: { name: "Little Fawn", face: "pip_sad" }
  };
  /* dialogs never overlap: a new line waits until the one on screen is closed */
  let sayQ = Promise.resolve();
  E.say = function (who, text, voice) { const run = () => sayNow(who, text, voice); const p = sayQ.then(run, run); sayQ = p.catch(() => { }); return p; };
  function sayNow(who, text, voice) {
    return new Promise(res => {
      const d = $("#dlg"), sp = SPEAKERS[who] || { name: who };
      text = text.replace(/\{name\}/g, E.P().name).replace(/\{nick\}/g, E.P().nickname);
      if (!voice) voice = E.voiceFor(text); if (who === "lumi" && voice) E.lastLumiVoice = voice;
      const face = d.querySelector(".face"); face.innerHTML = "";
      if (who === "lumi") { face.style.display = "none"; }
      else { face.style.display = ""; face.appendChild(E.pic(sp.face)); }
      d.querySelector(".who").textContent = sp.name;
      const tx = d.querySelector(".txt"); tx.textContent = "";
      const rep = d.querySelector(".rep"); rep.style.display = voice || (who === "lumi" && C.deviceVoice) ? "" : "none";
      rep.onclick = ev => { ev.stopPropagation(); if (voice) E.playV(voice); else E.speak(text); };
      d.classList.add("on");
      // keep Lumi visible: she stands on top of the speech bubble while it is open
      const lum = document.querySelector(".screen.on #lumi");
      if (lum) { lum._b = lum._b || lum.style.bottom; requestAnimationFrame(() => { lum.style.bottom = (innerHeight - d.getBoundingClientRect().top - 6) + "px"; }); }
      E.stopSpeak(); if (voice) E.playV(voice); else if (who === "lumi" && C.deviceVoice && !E.muted) E.speak(text); else if (who === "lumi") E.lumi && E.lumi.talk(Math.min(4000, text.length * 45));
      let i = 0, done = false;
      const tick = setInterval(() => { i++; tx.textContent = text.slice(0, i); if (i >= text.length) { clearInterval(tick); done = true; } }, 30);
      const next = ev => {
        ev.stopPropagation(); E.unlock();
        if (!done) { clearInterval(tick); tx.textContent = text; done = true; return; }
        d.removeEventListener("pointerup", next); d.classList.remove("on"); if (lum && lum._b !== undefined) { lum.style.bottom = lum._b; lum._b = undefined; } E.stopSpeak(); E.lumi && E.lumi.stopTalk(); res();
      };
      setTimeout(() => d.addEventListener("pointerup", next), 250);
    });
  }

  E.task = function (iconKey, text, voice) {
    const t = $("#task"); if (!iconKey) { t.classList.remove("on"); return; }
    t.querySelector(".ic").innerHTML = ""; t.querySelector(".ic").appendChild(E.pic(iconKey));
    t.querySelector(".tx").textContent = text.replace(/\{name\}/g, E.P().name);
    voice = voice || E.lastLumiVoice; const s = t.querySelector(".say"); const tx = t.querySelector(".tx").textContent; s.style.display = voice || C.deviceVoice ? "" : "none"; s.onclick = () => { E.unlock(); voice ? E.playV(voice) : E.speak(tx); };
    t.classList.add("on"); E.currentHint = voice;
  };
  E.P = () => C.players[E.child];

  /* ---------------- encouragement + idle help (no timers that punish) ---------------- */
  let lastOops = 0, oopsN = 0;
  E.oops = function (el) {
    E.sfx("soft"); if (el) E.anim(el, "wiggle", 520);
    if (Date.now() - lastOops < 2500) return; lastOops = Date.now();
    E.lumi && E.lumi.sad(); E.playV(E.VK(++oopsN % 2 ? "Oopsie! Let's try again!" : "Take your time. I'm right here!"));
  };
  E.yay = function (el) { E.sfx("collect"); if (el) E.burst(el); };
  let idleT = null; E.hintTarget = null;
  E.idlePing = function () {
    clearTimeout(idleT);
    idleT = setTimeout(() => { const t = typeof E.hintTarget === "function" ? E.hintTarget() : E.hintTarget; if (t && t.isConnected && !$("#dlg").classList.contains("on")) { E.lumi && E.lumi.point(t); if (!E.muted) E.playV(E.VK("Take your time. I'm right here!")); } E.idlePing(); }, 14000);
  };
  E.stars = n => document.querySelectorAll("#stars i").forEach((s, i) => s.classList.toggle("on", i < n));
  E.toastSmall = function (el, t) {
    const r = el.getBoundingClientRect(), d = document.createElement("div"); d.className = "say-pop"; d.textContent = t;
    d.style.top = Math.max(70, r.top) + "px"; d.style.maxWidth = innerWidth - 20 + "px"; d.style.whiteSpace = "normal";
    document.getElementById("app").appendChild(d); const hw = d.offsetWidth / 2 + 8;
    d.style.left = Math.max(hw, Math.min(innerWidth - hw, r.left + r.width / 2)) + "px"; setTimeout(() => d.remove(), 1900);
  };
  E.rainbow = function (on) {
    let r = document.getElementById("rainbowArc");
    if (on && !r) { r = document.createElement("div"); r.id = "rainbowArc"; document.getElementById("app").appendChild(r); }
    if (r) r.classList.toggle("on", !!on);
  };
  E.toast = function (t) { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; $("#app").appendChild(d); setTimeout(() => d.remove(), 1700); };
  E.challengeDone = async function (n, msg) {
    E.stars(n); E.hintTarget = null; E.task(null);
    E.sfx("win"); E.toast(msg || "Yay!"); E.confetti(60); E.playV(E.VK((E._yayN = (E._yayN || 0) + 1) % 2 ? "Yay! You're amazing!" : "Wonderful! You did it!") || E.V(6)); await E.lumi.happy(); await wait(300);
  };

  E.button = function (text, fn, where = {}) {
    const b = document.createElement("button"); b.className = "big-btn gold stage-btn pop"; b.textContent = text;
    Object.assign(b.style, { left: "50%", bottom: where.bottom || "28%", transform: "translateX(-50%)" });
    b.onclick = () => { E.unlock(); fn(b); }; E.layer.appendChild(b); return b;
  };
  /* ---------------- particles: snow, sparkles, confetti, fireworks ---------------- */
  const cv = document.createElement("canvas"); cv.id = "fx"; const g = cv.getContext("2d"); let W, H, P = [], snow = [];
  function rs() { const dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); snow = Array.from({ length: Math.round(W * H / 14000) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.6, v: .3 + Math.random() * .8, w: Math.random() * 6 })); }
  addEventListener("resize", rs);
  E.snowOn = true;
  function loop(t) {
    g.clearRect(0, 0, W, H);
    if (E.snowOn) { g.fillStyle = "#fff"; for (const s of snow) { s.y += s.v; s.x += Math.sin(t / 1300 + s.w) * .35; if (s.y > H) { s.y = -4; s.x = Math.random() * W; } g.globalAlpha = .75; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); } }
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]; p.x += p.vx; p.y += p.vy; p.vy += p.gr; p.vx *= .985; p.life -= p.dl; p.rot += p.vr;
      if (p.life <= 0) { P.splice(i, 1); continue; }
      g.globalAlpha = Math.min(1, p.life); g.fillStyle = p.c;
      if (p.t === "star") { g.save(); g.translate(p.x, p.y); g.rotate(p.rot); star(p.s); g.restore(); g.globalAlpha = p.life * .4; g.beginPath(); g.arc(p.x, p.y, p.s * 1.8, 0, 7); g.fill(); }
      else if (p.t === "conf") { g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); }
      else { g.beginPath(); g.arc(p.x, p.y, p.s, 0, 7); g.fill(); }
    }
    g.globalAlpha = 1; requestAnimationFrame(loop);
  }
  function star(r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * .45 : r; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.fill(); }
  const COLS = ["#fff", "#ffd86b", "#ff9bd2", "#c8a6ff", "#9fe7ff"];
  E.burst = function (el, n = 22) {
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; E.sfx("sparkle");
    for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = 1.5 + Math.random() * 4; P.push({ t: "star", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, gr: .06, life: 1.2, dl: .018, s: 3 + Math.random() * 5, c: COLS[i % 5], rot: 0, vr: .1 }); }
  };
  E.confetti = function (n = 120) { for (let i = 0; i < n; i++) P.push({ t: "conf", x: Math.random() * W, y: -20 - Math.random() * H * .4, vx: -1 + Math.random() * 2, vy: 2 + Math.random() * 3, gr: .03, life: 3, dl: .008, s: 8 + Math.random() * 8, c: COLS[1 + i % 4], rot: Math.random() * 6, vr: .15 }); };
  E.firework = function (x = Math.random() * W, y = H * (.15 + Math.random() * .35)) { E.sfx("boom"); const c = COLS[1 + Math.floor(Math.random() * 4)]; for (let i = 0; i < 60; i++) { const a = i / 60 * 7, v = 2 + Math.random() * 3.5; P.push({ t: i % 3 ? "dot" : "star", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, gr: .04, life: 1.6, dl: .014, s: i % 3 ? 2.4 : 4, c: i % 4 ? c : "#fff", rot: 0, vr: .1 }); } };
  E.sparkleAt = function (xp, yp, n = 1) { for (let i = 0; i < n; i++) P.push({ t: "star", x: xp / 100 * W + (Math.random() - .5) * 40, y: yp / 100 * H + (Math.random() - .5) * 40, vx: 0, vy: -.3, gr: 0, life: 1, dl: .02, s: 2 + Math.random() * 4, c: COLS[Math.floor(Math.random() * 5)], rot: 0, vr: .05 }); };
  E.initFx = () => { document.getElementById("app").appendChild(cv); rs(); requestAnimationFrame(loop); };

  /* ---------------- screen transitions ---------------- */
  E.fadeTo = async function (fn) { const f = $("#fade"); f.classList.add("on"); await wait(600); await fn(); await wait(60); f.classList.remove("on"); await wait(400); };
  E.show = id => document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id));

  /* ---------------- treasure reveal + real present + secret code ---------------- */
  E.treasure = function (key, name) {
    return new Promise(async res => {
      const ov = $("#ovTreasure"); const box = ov.querySelector(".treasure-img"); box.innerHTML = ""; box.appendChild(E.pic(key));
      ov.querySelector("h2").textContent = name; addLumiPic(ov.querySelector(".card"), "lumi_cheer"); ov.classList.add("on"); E.sfx("magic"); E.confetti(100); E.playV(E.VK("Hooray! You've discovered a magical treasure!")).then(() => { if (ov.classList.contains("on")) E.playV(E.VT("The " + name.replace(/^The /, "") + "!")); });
      ov.querySelector(".big-btn").onclick = () => { E.unlock(); ov.classList.remove("on"); res(); };
    });
  };
  E.gift = function (idx) {
    return new Promise(res => {
      const ov = $("#ovGift"), step1 = ov.querySelector(".s1"), step2 = ov.querySelector(".s2");
      step1.style.display = ""; step2.style.display = "none"; addLumiPic(ov.querySelector(".card"), "lumi_gift"); ov.classList.add("on");
      const gb = ov.querySelector(".giftbox"); gb.innerHTML = ""; gb.appendChild(E.pic("gift_box")); gb.className = "giftbox shake";
      ov.querySelector(".s1 h2").textContent = idx === 4 ? "The GRAND present!" : "A real present!";
      const p1 = ov.querySelector(".s1 p"); if (!p1._orig) p1._orig = p1.innerHTML;
      p1.innerHTML = idx === 4 ? "This is the <b>grand</b> present! Your last magic card is stuck on the <b>outside</b> of the wrapping. Find it, then tap the present when you're ready!" : p1._orig;   // final present is already wrapped: its card is taped outside
      E.playV(idx === 4 ? (E.VT("This is the grand present! Open it and find your very last clue card!") || E.V(10)) : (E.VT("Surprise! Aunty Nabila has a real Christmas present for you! Go and find it!") || E.V(10)));
      const openIt = async () => {
        E.unlock(); ov.querySelector(".s1 .big-btn").onclick = null; gb.onclick = null;
        gb.className = "giftbox open"; E.sfx("magic"); E.burst(gb, 40); if (idx !== 4) E.playV(E.VT("Open your present and look for the magic clue card inside!") || E.V(11)); await wait(900);
        step1.style.display = "none"; step2.style.display = ""; keypad(idx, res, ov);
      };
      ov.querySelector(".s1 .big-btn").onclick = openIt; gb.onclick = openIt;
    });
  };
  function addLumiPic(card, key) {
    const old = card.querySelector(".ovlumi"); old && old.remove(); if (!E.has(key)) return;
    const im = document.createElement("img"); im.className = "ovlumi"; im.src = A[key].file; im.alt = "Lumi"; card.appendChild(im);
  }
  function keypad(idx, res, ov) {
    const code = C.players[E.child].codes[idx]; let v = "";
    const s2 = ov.querySelector(".s2"), box = ov.querySelector(".code"), keys = ov.querySelector(".keys"), msg = s2.querySelector("p");
    let lock = s2.querySelector(".lock"); if (!lock) { lock = document.createElement("div"); lock.className = "lock"; s2.insertBefore(lock, box); }
    lock.className = "lock"; lock.innerHTML = '<svg viewBox="0 0 64 64"><path class="shackle" d="M20 30V20a12 12 0 0 1 24 0v10" fill="none" stroke="#e0a21c" stroke-width="7" stroke-linecap="round"/><rect x="12" y="28" width="40" height="30" rx="8" fill="#ffc83a" stroke="#c9860c" stroke-width="3"/><path d="M32 38l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="#fff"/></svg>';
    const draw = () => { box.innerHTML = ""; for (let i = 0; i < code.length; i++) { const sp = document.createElement("span"); sp.textContent = v[i] || ""; if (i === v.length) sp.className = "cur"; box.appendChild(sp); } ok.disabled = v.length !== code.length; };
    msg.textContent = "Open your present, find your clue card, solve it, then enter your secret code!";
    keys.innerHTML = ""; box.className = "code";
    const cols = ["#ff6fb5", "#b07cff", "#ffb03a", "#3fc1ff", "#5fd38a", "#ff7a7a", "#c86bff", "#ff9f40", "#40c4c4", "#7b8cff"];
    const mk = (label, cls, fn, bg) => { const b = document.createElement("button"); b.innerHTML = label; if (cls) b.className = cls; if (bg) b.style.background = bg; b.onclick = () => { E.unlock(); fn(); }; keys.appendChild(b); return b; };
    [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(k => mk(k, "", () => { if (v.length < code.length) { v += k; E.sfx("key"); draw(); } }, cols[k]));
    mk("Clear", "word", () => { v = ""; E.sfx("soft"); draw(); }, "#9a7aa8");
    mk(0, "", () => { if (v.length < code.length) { v += 0; E.sfx("key"); draw(); } }, cols[0]);
    mk('<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>', "del", () => { v = v.slice(0, -1); E.sfx("key"); draw(); }, "#9a7aa8").setAttribute("aria-label", "Delete");
    const ok = document.createElement("button"); ok.className = "big-btn gold confirm"; ok.textContent = "Unlock ✓"; keys.after(ok);
    const old = s2.querySelectorAll(".confirm"); old.forEach(o => o !== ok && o.remove());
    ok.onclick = async () => {
      E.unlock(); if (v.length !== code.length) return;
      if (v === code) {
        ok.disabled = true; box.className = "code good"; lock.className = "lock open"; E.sfx("magic"); E.sfx("win"); E.confetti(100); E.burst(lock, 40);
        msg.textContent = "The magic lock is open! Wonderful!"; if (idx < 4) E.playV(E.VT("The magic lock is open! Wonderful! Let's go on our next adventure!") || E.V(14));
        await wait(1800); ok.remove(); ov.classList.remove("on"); res();
      } else {
        box.className = "code bad"; lock.className = "lock shake"; E.sfx("soft"); E.playV(E.VT("Hmm, let's check that code again! You can do it!") || E.V(13));
        msg.textContent = "Hmm, let's check that code again! Look carefully at your card. You can do it!";
        await wait(700); box.className = "code"; lock.className = "lock";
      }
    };
    draw();
    setTimeout(() => E.playV(E.VT("Solve your card, then enter your secret code!") || E.V(12)), 3200);
  }
})();
