/* ===== Game flow: title → choose princess → intro → map → chapters → gifts → finale ===== */
(function () {
  const E = window.G, C = window.CONFIG, CH = window.CHAPTERS, $ = E.$, wait = E.wait;
  E.layer = $("#layer"); E.bgEl = $("#sceneBg");
  $("#dlg .rep").innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/></svg>';
  $("#task .say").innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/></svg>';
  $("#mapHome").innerHTML = E.ICON.home; $("#sceneMap").innerHTML = E.ICON.map;
  E.refreshHud();
  let busy = false;

  /* ---------- boot ---------- */
  E.preload(f => { $("#loadbar").style.width = Math.round(f * 100) + "%"; }).then(() => {
    E.initFx();
    E.setBg($("#titleBg"), "bg_title", "bg_village"); E.setBg($("#chooseBg"), "bg_title", "bg_village"); E.setBg($("#mapBg"), "bg_map", "bg_forest");
    // first tap opens the sound on iPhone, so Lumi can introduce the game on the title screen
    const ld = $("#loading"); ld.querySelector(".bar").style.display = "none"; $("#loadtx").innerHTML = "";
    const go = document.createElement("button"); go.className = "big-btn"; go.textContent = "Tap to open the magic"; go.style.marginTop = "18px"; $("#loadtx").appendChild(go);
    go.onclick = () => {
      E.unlock(); E.sfx("magic"); ld.remove(); E.show("title");
      const tl = E.makeLumi($("#title")); tl.walkIn("right");
      setTimeout(() => E.playV(E.VT("The Magical Rainbow Christmas! A Christmas adventure for Sabel and Sarah, from Aunty Nabila!")), 500);
    };
  });

  $("#startBtn").onclick = () => { E.unlock(); E.sfx("magic"); if (E.music) E.setMusic(true); setTimeout(() => E.playV(E.VT("Who is playing today? Tap your picture!")), 700); E.fadeTo(() => { buildChoose(); E.show("choose"); }); };

  /* ---------- choose princess ---------- */
  function buildChoose() {
    const box = $("#pcards"); box.innerHTML = "";
    ["sabel", "sarah"].forEach(k => {
      const p = C.players[k], st = E.load(k);
      const b = document.createElement("button"); b.className = "pcard"; b.dataset.child = k;
      const im = document.createElement("div"); im.className = "pimg"; im.appendChild(E.pic("princess_" + k)); b.appendChild(im);
      b.insertAdjacentHTML("beforeend", `<b>Princess ${p.name}</b><small>${st.done ? st.done + " of 5 treasures" : "New adventure"}</small><div class="prog">${[0, 1, 2, 3, 4].map(i => `<i class="${i < st.done ? "on" : ""}"></i>`).join("")}</div>`);
      b.onclick = () => { E.unlock(); E.sfx("sparkle"); pick(k); };
      box.appendChild(b);
    });
  }
  function pick(k) {
    E.child = k; E.state = E.load(k);
    if (E.state.done > 0) {
      $("#resumeT").textContent = "Welcome back, Princess " + C.players[k].name + "!";
      $("#ovResume").classList.add("on"); E.playV(E.VT("Welcome back, princess! Shall we carry on our adventure?"));
      $("#resumeGo").onclick = () => { $("#ovResume").classList.remove("on"); E.fadeTo(showMap); };
      $("#resumeNew").onclick = () => { $("#ovResume").classList.remove("on"); E.reset(k); E.state = { done: 0 }; E.save(); intro(); };
    } else intro();
  }

  /* ---------- opening story ---------- */
  async function intro() {
    const p = E.P();
    await E.fadeTo(() => { E.show("scene"); setupScene("bg_title", "bg_village"); $("#stars").style.visibility = "hidden"; });
    await E.lumi.walkIn("left");
    if (C.playOldPersonalAudio) E.play(p.intro);   // the personal intro recording (intro_s / intro_r) plays while the story text is shown
    await E.say("lumi", `Hello, ${p.callName}! I'm Lumi, the little Christmas reindeer!`);
    await E.say("lumi", "Oh no! The Christmas rainbow has disappeared, and all the colours and magic are fading away!");
    await E.say("lumi", "We need to find five magical treasures to bring the magic back before Christmas Day. Will you come on an adventure with me?");
    E.stopVoice();
    await E.say("lumi", "Hooray! Let's look at our magic map!");
    $("#stars").style.visibility = "";
    E.fadeTo(showMap);
  }

  /* ---------- map ---------- */
  const NODES_L = [[14, 70], [32, 42], [52, 66], [70, 38], [88, 60]], NODES_P = [[24, 82], [70, 68], [30, 52], [72, 36], [40, 20]];
  function showMap() {
    E.stopVoice(); E.task(null); E.show("map");
    const nodes = $("#nodes"); nodes.innerHTML = ""; let pts = E.land() ? NODES_L : NODES_P;
    if (E.has("bg_map")) { // place the chapter buttons on the stars painted in the map picture
      const L = E.land(), W = innerWidth, H = innerHeight, mb = $("#mapBg");
      const tall = !L && E.has("bg_map_tall"); // optional upright map made for phones held upright
      const img = tall ? window.ASSETS.bg_map_tall.file : "assets/bg_map.jpg";
      const iw = tall ? 941 : 1672, ih = tall ? 1672 : 941;
      const STARS = tall ? (window.CONFIG.tallMapStars || [[300, 1340], [600, 1025], [277, 738], [520, 478], [690, 268]]) : [[400, 683], [450, 348], [898, 477], [1210, 688], [1258, 262]];
      const sc = (L || tall) ? Math.max(W / iw, H / ih) : W / iw, ox = (W - iw * sc) / 2, oy = (H - ih * sc) / 2;
      mb.style.backgroundImage = (L || tall) ? `url(${img})` : `url(${img}),linear-gradient(#1b0f3add,#1b0f3add),url(${img})`;
      mb.style.backgroundSize = (L || tall) ? "cover" : "100% auto,cover,cover"; mb.style.backgroundRepeat = "no-repeat";
      mb.classList.toggle("small-map", !L && !tall);
      pts = STARS.map(([x, y]) => [(ox + x * sc) / W * 100, (oy + y * sc) / H * 100]);
      $("#trail").style.display = "none";
    }
    $("#trail").innerHTML = `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="#fff" stroke-width=".9" stroke-dasharray="1.6 1.6" stroke-linecap="round" opacity=".85" vector-effect="non-scaling-stroke" style="stroke-width:5px"/>`;
    CH.forEach((ch, i) => {
      const [x, y] = pts[i], done = i < E.state.done, open = i <= E.state.done;
      const b = document.createElement("button"); b.className = (E.land() || E.has("bg_map_tall") ? "node " : "node mini ") + (done ? "done" : open ? "next" : "locked"); b.style.left = x + "%"; b.style.top = y + "%";
      b.setAttribute("aria-label", `Chapter ${i + 1}: ${ch.name}${open ? "" : " (locked)"}`); b.dataset.ch = i;
      b.innerHTML = `<div class="disc"></div>${open ? `<span class="num">${i + 1}</span>` : `<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2" fill="#fff4"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`}<span class="lbl">${ch.name}</span>`;
      b.onclick = () => { E.unlock(); if (!open) { E.sfx("soft"); E.anim(b, "wiggle", 500); return; } E.sfx("sparkle"); runChapter(i); };
      nodes.appendChild(b);
    });
    const tr = $("#mapTreasures"); tr.innerHTML = "";
    CH.forEach((ch, i) => { const d = document.createElement("div"); if (i < E.state.done) d.appendChild(E.pic(ch.treasure[0])); else d.style.opacity = ".35"; tr.appendChild(d); });
    $("#certBtn").style.display = E.state.done >= 5 ? "" : "none";
    const ml = $("#mapLumi"); ml.innerHTML = ""; const L = E.makeLumi(ml); L.side(E.land() ? "left" : "right");
    if (E.state.done < 5) setTimeout(() => { const nx = nodes.children[E.state.done]; nx && L.point(nx); if (!E._mapSaid) { E._mapSaid = true; E.playV(E.VT("Tap the glowing circle to start our adventure!")); } }, 900);
  }
  addEventListener("resize", () => { if ($("#map").classList.contains("on") && E.state) { clearTimeout(E._rz); E._rz = setTimeout(showMap, 250); } });
  $("#mapHome").onclick = () => { E.unlock(); E.fadeTo(() => { buildChoose(); E.show("choose"); }); };
  $("#certBtn").onclick = () => { E.unlock(); finale(true); };

  /* ---------- chapter ---------- */
  function setupScene(bg, fb) {
    E.layer.innerHTML = ""; $("#inv").innerHTML = ""; E.bgEl.style.filter = ""; E.stars(0); E.task(null);
    E.setBg(E.bgEl, bg, fb);
    const old = $("#scene #lumi"); old && old.remove(); E.makeLumi($("#scene"));
  }
  E.abort = false;
  $("#sceneMap").onclick = () => { E.unlock(); if (busy) { E.abort = true; location.hash = ""; location.reload(); return; } E.fadeTo(showMap); };
  async function runChapter(i) {
    busy = true; const ch = CH[i];
    await E.fadeTo(() => { E.show("scene"); setupScene(ch.bg, ch.fb); });
    await ch.run();
    E.task(null);
    await E.treasure(ch.treasure[0], ch.treasure[1]);
    const firstTime = i >= E.state.done;
    if (firstTime) {
      await E.gift(i);
      E.state.done = i + 1; E.save();
    }
    busy = false;
    if (i === 4 && firstTime) finale(false); else E.fadeTo(showMap);
  }
  E.runChapter = runChapter;

  /* ---------- grand finale ---------- */
  const tap = el => new Promise(r => { el.onclick = () => { E.unlock(); r(); }; });
  /* the princess the child dressed up in chapter 4 */
  function myPrincess() {
    const p = E.P(), lk = (E.state && E.state.look) || { dress: p.name === "Sabel" ? "outfit_purple" : "outfit_pink" };
    const host = document.createElement("div"); host.className = "myprincess";
    host.appendChild(E.pic(lk.dress || "outfit_purple"));
    const HS = { hair: [70, 14, 22], head: [50, 6, 34] };
    ["hair", "head"].forEach(sl => { if (!lk[sl]) return; const [x, y, w] = HS[sl]; const d = document.createElement("div");
      Object.assign(d.style, { position: "absolute", left: x + "%", top: y + "%", width: w + "%", aspectRatio: "1", transform: "translate(-50%,-50%)" }); d.appendChild(E.pic(lk[sl])); host.appendChild(d); });
    return host;
  }
  async function finale(fromMap) {
    const p = E.P();
    E.show("scene"); setupScene("bg_castle"); $("#stars").style.visibility = "hidden"; E.rainbow(true);
    const fw = setInterval(() => E.firework(), 900);
    const ov = $("#ovFinal"), sc = $("#finScene"), tr = $("#finTreasures"), btn = $("#finBtn"), pp = $("#finP");
    // 1) treasures + rainbow + companions
    tr.innerHTML = ""; CH.forEach(ch => { const d = document.createElement("div"); d.className = "pop"; d.appendChild(E.pic(ch.treasure[0])); tr.appendChild(d); });
    sc.innerHTML = `<div class="pair"><div></div><div></div></div>`; const pr = sc.querySelectorAll(".pair div"); pr[0].appendChild(E.pic("animal_rabbit")); pr[1].appendChild(E.pic("elephant_happy"));
    $("#finT").textContent = "Christmas magic is back!"; pp.textContent = "You've restored Christmas magic! Your final surprise is waiting!";
    ov.classList.add("on"); E.confetti(160); E.playV(E.VT("You've restored Christmas magic! Your final surprise is waiting!") || E.V(15)); btn.textContent = "Next";
    await tap(btn);
    // 2) Lumi's personal message
    tr.innerHTML = ""; sc.innerHTML = `<div class="pair big"><div></div><div></div></div>`; { const q2 = sc.querySelectorAll(".pair div"); q2[0].appendChild(myPrincess()); q2[1].appendChild(E.pic("lumi_cheer")); }
    $("#finT").textContent = "Princess " + p.name; pp.textContent = ""; E.stopVoice(); E.playV(E.VT(p.lumiFinal));
    for (let i = 1; i <= p.lumiFinal.length; i++) { pp.textContent = p.lumiFinal.slice(0, i); if (i % 3 === 0) await wait(30); }
    await tap(btn);
    // 3) sisterhood
    $("#finT").textContent = ""; pp.textContent = "Different hearts, equally special, equally loved.";
    sc.innerHTML = `<div class="pair"><div></div><div></div><div></div><div></div></div><div class="lines">${C.sisterhood.map(l => `<div>${l}</div>`).join("")}</div>`;
    const q = sc.querySelectorAll(".pair div"); ["animal_rabbit", "princess_sabel", "princess_sarah", "elephant_happy"].forEach((k, i) => { const im = E.pic(k); if (k.startsWith("princess_")) im.style.cssText = "border-radius:20px;object-fit:cover;border:4px solid #fff"; q[i].appendChild(im); });
    E.confetti(120); E.playV(E.VT(C.sisterhood.join(" "))).then(() => E.playV(E.VT("Different hearts, equally special, equally loved.")));
    await tap(btn);
    ov.classList.remove("on");
    // 4) Mummy (and optional Daddy) letters
    await E.playV(E.VT("But wait! Mummy has a special message for you!") || E.V(16)); await wait(200);
    await letter("A special message from Mummy", C.mummyMessage, C.mummyAudio);
    if (p.mummyLine) await letter("Just for you, " + p.callName, [p.mummyLine, "— Mummy"], p.mummyLineAudio);
    if (C.daddyMessage && C.daddyMessage.length) await letter("A special message from Daddy", C.daddyMessage, C.daddyAudio);
    // 5) certificate
    $("#cert").innerHTML = `<div class="k">CHRISTMAS ${C.year} CERTIFICATE</div><div class="certp"></div><div class="w">Proudly presented to</div><div class="n">Princess ${p.name}</div><div class="t">${p.title}</div>
      <div class="trow">${CH.map(() => "<div></div>").join("")}</div>
      <div class="w">${C.certificateText}</div>
      <div class="w" style="font-weight:600">Christmas ${C.year}</div><div class="w">Specially prepared by<br><span class="title-font" style="font-size:1.5em;color:#a0307f">${C.from}</span></div>`;
    $("#cert .certp").appendChild(myPrincess());
    $("#cert").querySelectorAll(".trow div").forEach((d, i) => d.appendChild(E.pic(CH[i].treasure[0])));
    $("#ovCert").classList.add("on"); E.confetti(160); const cv = E.VT(`Princess ${p.name}, the ${p.title}!`); (cv ? E.playV(cv) : Promise.resolve()).then(() => E.playV(E.VT("Congratulations! You're officially a Christmas Magic Hero!") || E.V(17))).then(() => E.playV(E.VT("Merry Christmas, little princess! Sending you the biggest magical hug!") || E.V(18)));
    const close = to => { clearInterval(fw); E.rainbow(false); $("#ovCert").classList.remove("on"); $("#stars").style.visibility = ""; E.fadeTo(to); };
    $("#certPrint").onclick = () => { try { window.print(); } catch (e) { } };
    $("#certMap").onclick = () => close(showMap);
    $("#certHome").onclick = () => close(() => { buildChoose(); E.show("choose"); });
  }
  async function letter(head, lines, audio) {
    const lv = $("#ovLetter"), msg = $("#letterMsg"), play = $("#letterPlay");
    $("#letterHead").textContent = head; msg.innerHTML = ""; lv.classList.add("on");
    const pa = () => typeof audio === "string" ? E.play(audio) : E.play(audio.file, audio.cue);
    play.style.display = audio ? "" : "none"; play.onclick = () => { E.unlock(); pa(); }; if (audio) setTimeout(pa, 400);
    for (const l of lines) { const p = document.createElement("p"); msg.appendChild(p); for (let i = 1; i <= l.length; i++) { p.textContent = l.slice(0, i); if (i % 2 === 0) await wait(18); } msg.scrollTop = 1e6; await wait(220); }
    E.burst(msg, 30);
    await tap($("#letterBtn")); lv.classList.remove("on");
  }

  /* test hook (used only for automated checks) */
  E._test = { pick, showMap, runChapter, finale };
})();
