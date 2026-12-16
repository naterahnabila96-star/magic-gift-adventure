/* ===== The five chapters — Magical Rainbow Christmas ===== */
(function () {
  const E = window.G, C = window.CONFIG, wait = E.wait;
  const P = (lx, ly, px, py) => (E.land() ? { x: lx, y: ly } : { x: px, y: py });
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const until = test => new Promise(r => { const t = setInterval(() => { if (test()) { clearInterval(t); r(); } }, 120); });
  const inv = () => document.getElementById("inv");
  const pic = (k, css) => { const p = E.pic(k); p.style.cssText = css || "width:100%;height:100%;object-fit:contain"; return p; };
  E.invAdd = function (key, colour) {
    const s = document.createElement("div"); s.className = "slot pop";
    if (colour) { const o = document.createElement("div"); o.className = "orb"; o.style.background = colour; o.style.color = colour; s.appendChild(o); }
    else s.appendChild(E.pic(key));
    inv().appendChild(s); return s;
  };
  const comp = () => E.P().companion;                       // "rabbit" | "elephant"
  const compSad = () => comp() === "rabbit" ? "rabbit_sad" : "elephant_sad";
  const compHappy = () => comp() === "rabbit" ? "animal_rabbit" : "elephant_happy";
  const swapPic = (el, key) => { el.innerHTML = ""; el.appendChild(pic(key)); };
  /* put an accessory on a host element at a % anchor; same slot replaces the old one */
  function wear(host, slot, key, [x, y, w] = []) {
    const old = host.querySelector(`[data-slot="${slot}"]`); if (old) old.remove();
    if (!key) return;
    const d = document.createElement("div"); d.className = "pop"; d.dataset.slot = slot; d.dataset.key = key;
    Object.assign(d.style, { position: "absolute", left: x + "%", top: y + "%", width: w + "%", aspectRatio: "1", transform: "translate(-50%,-50%)", pointerEvents: "none", zIndex: 2 });
    d.appendChild(pic(key)); host.appendChild(d);
  }
  /* a row of tappable choice chips along the bottom */
  function tray(items, onPick, opt = {}) {
    const t = document.createElement("div"); t.className = "tray";
    if (opt.bottom) t.style.bottom = opt.bottom;
    items.forEach(it => {
      const b = document.createElement("button"); b.className = "chip"; b.dataset.ok = "1"; b.dataset.key = it.key || "";
      if (it.colour) { b.style.background = it.colour; b.classList.add("swatch"); }
      else b.appendChild(pic(it.key));
      b.setAttribute("aria-label", it.label || it.key || "choice");
      b.onclick = () => { E.unlock(); E.idlePing(); E.sfx("pop"); t.querySelectorAll(".chip").forEach(c => c.dataset.group === it.group && c.classList.remove("sel")); b.dataset.group = it.group || ""; b.classList.add("sel"); onPick(it, b); };
      b.dataset.group = it.group || ""; t.appendChild(b);
    });
    E.layer.appendChild(t); return t;
  }

  /* ================= Chapter 1 — The Lost Rainbow ================= */
  async function ch1() {
    const p = E.P(), L = E.lumi, bg = E.bgEl;
    bg.style.filter = "grayscale(1) brightness(.85)";
    const snow = E.obj("snowman_sad", { x: 56, y: 44, w: 42, h: 61, cls: "float" }); snow.style.filter = "grayscale(1)";
    const buddy = E.obj(compSad(), { x: 24, y: 58, w: 22 }); buddy.style.zIndex = 6;
    await L.walkIn("left");
    await E.say("lumi", "Oh no! The snowman has lost his magical colours! Let's help him!", E.VT("Oh no! The snowman has lost his magical colours! Let's help him!") || E.V(1));
    await E.say("snowman", "Oh dear... the Christmas rainbow has disappeared, and my whole village has turned grey!");
    E.anim(buddy, "bounce");
    await E.say("lumi", p.companion === "rabbit" ? "Look, {name}! A little rabbit is hopping over. Hello, little Bunny! You look a bit sad..." : "Look, {name}! A little baby elephant is waving her trunk. Hello, Ellie! You look a bit sad...");
    await E.say(p.companion, p.companion === "rabbit" ? "Hello, Princess Sabel! Will you be my friend? I lost my favourite scarf in the snow..." : "Hello, Princess Sarah! Will you be my friend? I lost my favourite pink ribbon in the snow...");
    await E.say("lumi", "Let's bring back the rainbow first. Then we'll help our new friend!");

    /* --- mission 1: collect the rainbow colours --- */
    E.task("crystal_colour", "Tap the 6 rainbow colours!");
    const COLS = [["#ff4d4d", "red"], ["#ff9f1c", "orange"], ["#ffd23f", "yellow"], ["#4cd964", "green"], ["#3fb6ff", "blue"], ["#a259ff", "purple"]];
    const spots = shuffle([P(12, 34, 12, 30), P(88, 32, 88, 28), P(20, 70, 14, 74), P(80, 68, 86, 72), P(40, 26, 30, 20), P(64, 74, 66, 86)]);
    let got = 0; const orbs = COLS.map(([c, n], i) => {
      const s = spots[i], o = document.createElement("div"); o.className = "obj orb float tap"; o.dataset.ok = "1";
      Object.assign(o.style, { left: s.x + "%", top: s.y + "%", width: "calc(var(--u)*9)", height: "calc(var(--u)*9)", background: c, color: c, animationDelay: i * .4 + "s", zIndex: 30 });
      E.layer.appendChild(o);
      const tw = setInterval(() => o.isConnected ? E.sparkleAt(s.x, s.y, 1) : clearInterval(tw), 500);
      E.tap(o, async () => {
        if (o._got) return; o._got = true; E.yay(o); const sp = E.pos(snow); await E.fly(o, sp.x, sp.y, 650, .3); o.remove(); E.invAdd(null, c);
        got++; const g = 1 - got / 6; snow.style.filter = `grayscale(${g})`; bg.style.filter = `grayscale(${g}) brightness(${.85 + got * .025})`; E.burst(snow, 12);
      });
      return o;
    });
    E.hintTarget = () => orbs.find(o => !o._got); E.idlePing();
    await until(() => got === 6);
    await E.challengeDone(1, "Rainbow!");
    inv().innerHTML = "";

    /* --- mission 2: find the companion's lost accessory behind one of three big bushes --- */
    const isRab = p.companion === "rabbit";
    const lost = isRab ? (E.has("dress_scarf_pink") ? "dress_scarf_pink" : "deco_scarf_rainbow") : "acc_bow_pink";
    await E.say("lumi", `The colours are back! Now let's find ${p.companionName}'s ${isRab ? "scarf" : "ribbon"}. Tap the snowy bushes to look behind them!`);
    E.task(lost, isRab ? "Find Bunny's scarf!" : "Find Ellie's ribbon!");
    // stage: snowman steps back, friend comes forward and looks at the bushes, Lumi waits off-screen
    const lumEl2 = document.querySelector(".screen.on #lumi"); if (lumEl2) lumEl2.style.visibility = "hidden";
    snow.classList.remove("float"); snow.style.transition = "left .7s,top .7s,width .7s,height .7s,opacity .7s";
    Object.assign(snow.style, { left: E.land() ? "80%" : "80%", top: E.land() ? "34%" : "35%", width: "calc(var(--u)*24)", height: "calc(var(--u)*35)", opacity: ".92", zIndex: 2 });
    const bp = P(18, 48, 24, 46); buddy.style.transition = "left .7s,top .7s,width .7s,height .7s";
    Object.assign(buddy.style, { left: bp.x + "%", top: bp.y + "%", width: "calc(var(--u)*30)", height: "calc(var(--u)*30)", zIndex: 9 }); buddy.classList.add("peeking");
    const BW = E.land() ? 24 : 42;
    const spotsB = E.land() ? [[34, 70], [58, 76], [82, 70]] : [[27, 77], [73, 77], [54, 62]];
    const hideAt = Math.floor(Math.random() * 3); let found = null, busy = false, lastTouch = Date.now(), hintN = 0, lastHint = -1;
    const bushes = spotsB.map(([x, y], i) => {
      const b = E.obj(E.has("snowbush_plain") ? "snowbush_plain" : "snowbush", { x, y, w: BW, h: BW * 244 / 457, cls: "tap bushbig" });
      b.style.zIndex = y > 70 ? 12 : 8; b.style.animationDelay = (i * .45) + "s"; b.dataset.ok = "1"; b._x = x; b._y = y;
      E.tap(b, async () => {
        lastTouch = Date.now(); hideHand();
        if (found || busy || b._looked) return; busy = true; b._looked = true; b.dataset.ok = "";
        b.classList.add("shake"); E.sfx("boing"); await wait(650); b.classList.remove("shake");
        E.sparkleAt(x, y - 6, 10);
        if (i === hideAt) {
          found = E.obj(lost, { x, y: y - 2, w: isRab ? 20 : 16, cls: "glow tap" }); found.style.zIndex = (parseInt(b.style.zIndex) || 8) - 1; found.dataset.ok = "1";
          await wait(30); await E.fly(found, x, y - 10, 650); found.style.zIndex = 30; E.yay(found); E.anim(found, "bounce");   // pops up from behind this bush
          bushes.forEach(o => { if (o !== b) o.classList.add("done"); }); b.classList.add("done");
          busy = false;
          await E.say("lumi", "You found it! Now give it back to your friend. Drag it, or just tap it!");
          lastTouch = Date.now();
          E.drag(found, { zones: [{ el: buddy, onDrop: giveBack }], auto: () => ({ el: buddy, onDrop: giveBack }) });
        } else {
          b.classList.add("done"); E.sfx("soft"); E.toastSmall(b, "Not here!"); E.playV(E.VK("Oopsie! Let's try again!")); busy = false;
        }
      });
      return b;
    });
    /* pointing hand: after 5 s without a tap, point at a bush that hasn't been checked (any of them, never the right one on purpose) */
    const hand = document.createElement("div"); hand.className = "hint-hand"; hand.textContent = "👆"; E.layer.appendChild(hand);
    function hideHand() { hand.classList.remove("on"); }
    const onAny = () => { lastTouch = Date.now(); hideHand(); }; E.layer.addEventListener("pointerdown", onAny);
    const hintT = setInterval(() => {
      if (document.getElementById("dlg").classList.contains("on") || busy || hand.classList.contains("on")) return;
      if (Date.now() - lastTouch < 5000) return;
      let tx, ty;
      if (found && found.isConnected) { const q = E.pos(found); tx = q.x; ty = q.y; }
      else { const left = bushes.filter(o => !o._looked && o.isConnected); if (!left.length) return;
        let pick = left[Math.floor(Math.random() * left.length)]; if (left.length > 1 && bushes.indexOf(pick) === lastHint) pick = left.find(o => o !== pick);
        lastHint = bushes.indexOf(pick); tx = pick._x; ty = pick._y; }
      Object.assign(hand.style, { left: tx + "%", top: ty + "%" }); hand.classList.add("on");
      if (hintN++ % 2 === 0 && !E.muted) E.playV(E.VK("Take your time. I'm right here!"));
      lastTouch = Date.now() - 1500;
    }, 400);
    let returned = false;
    async function giveBack() {
      if (returned || !found) return; returned = true; hideHand();
      const q = E.pos(buddy), r = buddy.getBoundingClientRect(), st = E.stage().getBoundingClientRect();
      const ny = q.y + (isRab ? .2 : -.32) * r.height / st.height * 100;
      found.classList.remove("glow"); E.sfx("sparkle");
      await E.fly(found, q.x, ny, 650, isRab ? .5 : .7);
      E.burst(buddy, 24); found.classList.add("wrapfade"); await wait(260);
      found.remove(); buddy.classList.remove("peeking"); swapPic(buddy, compHappy()); buddy.classList.add("pop"); E.anim(buddy, "bounce"); E.burst(buddy, 30); E.sfx("win");
    }
    E.hintTarget = null;
    await until(() => returned); await wait(700);
    clearInterval(hintT); E.layer.removeEventListener("pointerdown", onAny); hand.remove();
    bushes.forEach(b => b.remove());
    Object.assign(snow.style, { left: "56%", top: "44%", width: "calc(var(--u)*42)", height: "calc(var(--u)*61)", opacity: "1", zIndex: "" });
    Object.assign(buddy.style, { left: bp.x + "%", top: bp.y + "%", width: "calc(var(--u)*22)", height: "calc(var(--u)*22)" });
    if (lumEl2) lumEl2.style.visibility = "";
    await E.challengeDone(2, "Best friends!");
    await E.say(p.companion, p.companion === "rabbit" ? "Yay! My scarf! Thank you, Sabel darling! I'll hop along with you all the way!" : "Yay! My ribbon! Thank you, Baobei Sarah! I'll come with you on the whole adventure!");

    /* --- mission 3: dress-up wardrobe (hats, scarves, noses) --- */
    E.fly(buddy, 13, E.land() ? 56 : 45, 600); E.lumi.side("right");
    await E.say("lumi", "Now let's dress up the snowman! Tap anything you like to put it on him. Tap again to swap. There's no wrong way!");
    const taskEl = document.getElementById("task"); taskEl.classList.add("wide");
    E.task("dress_hat_red", "Dress the snowman your way!");
    snow.classList.remove("float"); snow.classList.add("model");
    const SW = E.land() ? 28 : 50, SNOW_AR = 640 / 441;               // keeps the picture's own shape so fitting is exact
    Object.assign(snow.style, { left: E.land() ? "30%" : "52%", top: E.land() ? "50%" : `calc(23% + min(calc(var(--u)*${SW * SNOW_AR / 2}), 17vh))`, width: E.land() ? `calc(var(--u)*${SW})` : `min(calc(var(--u)*${SW}), calc(34vh/${SNOW_AR}))`, height: E.land() ? `calc(var(--u)*${SW * SNOW_AR})` : `min(calc(var(--u)*${SW * SNOW_AR}), 34vh)`, zIndex: 10 });
    const lumEl = document.querySelector(".screen.on #lumi"); if (lumEl) lumEl.style.visibility = "hidden";
    /* fitting table, measured on the snowman picture: width (share of snowman width), anchor point on the accessory,
       target point on the snowman, tilt, layer, contact shadow */
    const FIT = {"dress_hat_red": {"w": 0.86, "ax": 0.5, "ay": 1.0, "tx": 0.5, "ty": 0.245, "rot": 0, "z": 4, "ar": 1.0028, "sh": 1}, "dress_hat_pink": {"w": 0.86, "ax": 0.5, "ay": 1.0, "tx": 0.5, "ty": 0.245, "rot": 0, "z": 4, "ar": 0.765, "sh": 1}, "dress_hat_purple": {"w": 0.86, "ax": 0.5, "ay": 1.0, "tx": 0.5, "ty": 0.245, "rot": 0, "z": 4, "ar": 0.772, "sh": 1}, "dress_hat_blue": {"w": 0.86, "ax": 0.5, "ay": 1.0, "tx": 0.5, "ty": 0.245, "rot": 0, "z": 4, "ar": 0.961, "sh": 1}, "dress_hat_beret": {"w": 0.86, "ax": 0.5, "ay": 1.0, "tx": 0.5, "ty": 0.22, "rot": -4, "z": 4, "ar": 0.7305, "sh": 1}, "dress_hat_top": {"w": 0.78, "ax": 0.5, "ay": 1.0, "tx": 0.5, "ty": 0.22, "rot": -3, "z": 4, "ar": 0.7968, "sh": 1}, "dress_scarf_rainbow": {"w": 0.8, "ax": 0.5, "ay": 0.17, "tx": 0.5, "ty": 0.52, "rot": 0, "z": 2, "ar": 0.9167, "sh": 1}, "dress_scarf_pink": {"w": 0.8, "ax": 0.5, "ay": 0.17, "tx": 0.5, "ty": 0.52, "rot": 0, "z": 2, "ar": 0.9071, "sh": 1}, "dress_scarf_blue": {"w": 0.8, "ax": 0.5, "ay": 0.17, "tx": 0.5, "ty": 0.52, "rot": 0, "z": 2, "ar": 0.9595, "sh": 1}, "dress_scarf_purple": {"w": 0.8, "ax": 0.5, "ay": 0.17, "tx": 0.5, "ty": 0.52, "rot": 0, "z": 2, "ar": 0.9476, "sh": 1}, "dress_nose_carrot": {"w": 0.19, "ax": 0.08, "ay": 0.55, "tx": 0.52, "ty": 0.287, "rot": 0, "z": 3, "ar": 0.6214, "sh": 1}, "dress_nose_coal": {"w": 0.095, "ax": 0.5, "ay": 0.5, "tx": 0.53, "ty": 0.29, "rot": 0, "z": 3, "ar": 1.0122, "sh": 1}, "dress_nose_berry": {"w": 0.095, "ax": 0.5, "ay": 0.5, "tx": 0.53, "ty": 0.29, "rot": 0, "z": 3, "ar": 1.0279, "sh": 1}};
    const worn = {};
    function put(cat, key) {
      const old = snow.querySelector(`[data-cat="${cat}"]`); if (old) old.remove();
      if (!key) { delete worn[cat]; return; }
      const f = FIT[key], w = f.w * 100, h = f.w * f.ar / SNOW_AR * 100;
      const d = document.createElement("div"); d.className = "worn equip" + (f.sh ? " sh" : ""); d.dataset.cat = cat; d.dataset.key = key;
      Object.assign(d.style, { left: (f.tx * 100 - f.ax * w) + "%", top: (f.ty * 100 - f.ay * h) + "%", width: w + "%", height: h + "%", zIndex: f.z, transformOrigin: `${f.ax * 100}% ${f.ay * 100}%` });
      d.style.setProperty("--rot", f.rot + "deg");
      d.appendChild(pic(key)); snow.appendChild(d); worn[cat] = key;
    }
    function smile() { if (!snow._happy && E.has("snowman_plain_happy")) { snow._happy = true; const keep = [...snow.querySelectorAll(".worn")]; swapPic(snow, "snowman_plain_happy"); keep.forEach(k => snow.appendChild(k)); } }
    const CATS = [["hats", "Hats", "dress_hat_red", ["dress_hat_red", "dress_hat_pink", "dress_hat_purple", "dress_hat_blue", "dress_hat_beret", "dress_hat_top"]],
                  ["scarves", "Scarves", "dress_scarf_pink", ["dress_scarf_rainbow", "dress_scarf_pink", "dress_scarf_blue", "dress_scarf_purple"]],
                  ["noses", "Noses", "dress_nose_carrot", ["dress_nose_carrot", "dress_nose_coal", "dress_nose_berry"]]];
    const wr = document.createElement("div"); wr.className = "wardrobe2 rise";
    wr.innerHTML = `<div class="wtabs2">${CATS.map(([c, n]) => `<button class="wtab2" data-c="${c}"><span class="wic"></span><span>${n}</span></button>`).join("")}</div>
      <div class="wgrid"></div><div class="whint">Tap to wear · tap again to take off</div><button class="wdone" disabled>All Done ✓</button>`;
    E.layer.appendChild(wr);
    wr.querySelectorAll(".wtab2").forEach((b, i) => b.querySelector(".wic").appendChild(pic(CATS[i][2])));
    const grid = wr.querySelector(".wgrid"), doneB = wr.querySelector(".wdone"); let cur = null, finished = false;
    function showCat(c) {
      cur = c; wr.querySelectorAll(".wtab2").forEach(b => b.classList.toggle("on", b.dataset.c === c));
      const list = CATS.find(x => x[0] === c)[3]; grid.innerHTML = ""; grid.classList.remove("swap"); void grid.offsetWidth; grid.classList.add("swap");
      list.forEach(k => { const b = document.createElement("button"); b.className = "wcard"; b.dataset.k = k; b.dataset.ok = "1";
        b.innerHTML = `<span class="tick">✓</span>`; { const im = pic(k); if (im.src) b.style.setProperty("--img", `url("${im.src}")`); else b.prepend(im); }
        b.onclick = () => { E.unlock(); E.idlePing();
          if (worn[c] === k) { put(c, null); E.sfx("soft"); }
          else { put(c, k); smile(); E.sfx("sparkle"); E.anim(snow, "bounce", 500); E.burst(snow.querySelector(`[data-cat="${c}"]`), 12); b.classList.remove("picked"); void b.offsetWidth; b.classList.add("picked"); }
          refresh(); };
        grid.appendChild(b); });
      for (let i = list.length; i < 6; i++) { const e = document.createElement("div"); e.className = "wcard empty"; grid.appendChild(e); }
      refresh();
    }
    function refresh() {
      grid.querySelectorAll(".wcard").forEach(b => b.classList.toggle("on", worn[cur] === b.dataset.k));
      wr.querySelectorAll(".wtab2").forEach(b => { b.classList.toggle("has", !!worn[b.dataset.c]); b.dataset.ok = !worn[b.dataset.c] && b.dataset.c !== cur ? "1" : ""; b.classList.toggle("nudge", !!worn[cur] && !worn[b.dataset.c] && b.dataset.c !== cur); });
      const ready = Object.keys(worn).length >= 2; doneB.disabled = !ready; doneB.dataset.ok = ready ? "1" : ""; doneB.classList.toggle("ready", ready);
    }
    wr.querySelectorAll(".wtab2").forEach(b => b.onclick = () => { E.unlock(); E.idlePing(); if (b.dataset.c === cur) return; E.sfx("pop"); showCat(b.dataset.c); });
    doneB.onclick = () => { if (doneB.disabled) return; E.unlock(); finished = true; };
    showCat("hats");
    E.hintTarget = () => doneB.classList.contains("ready") && Object.keys(worn).length >= 3 ? doneB : (worn[cur] ? wr.querySelector(".wtab2.nudge") || doneB : grid.querySelector(".wcard")); E.idlePing();
    await until(() => finished); wr.remove(); taskEl.classList.remove("wide");
    if (lumEl) lumEl.style.visibility = "";
    smile();
    snow.style.filter = ""; bg.style.filter = "saturate(1.1)"; E.anim(snow, "bounce"); E.burst(snow, 50); E.confetti(80);
    await E.challengeDone(3, "So stylish!");
    await E.say("snowman2", "I'm the most colourful snowman in the whole village! Thank you, little princess! Please take the Crystal of Colour.");
    L.side("left");
  }

  /* ================= Chapter 2 — The Enchanted Christmas Picnic ================= */
  async function ch2() {
    const p = E.P(), L = E.lumi;
    const buddy = E.obj(compHappy(), { x: 18, y: 62, w: 20 }); buddy.style.zIndex = 6;
    await L.walkIn("left");
    await E.say("lumi", "Welcome to the enchanted forest! Listen... can you hear tummies rumbling?");
    await E.say("fox", "Grrrumble! Oh, excuse me! We forest animals haven't eaten all day...");
    await E.say("lumi", "Let's make a magical Christmas picnic and share it with everyone! First, find the yummy food hiding in the forest.");

    /* --- mission 1: find the food; each one hops straight into the basket --- */
    E.task("basket", "Find all the yummy food!");
    const bp = P(50, 84, 50, 84); const basket = E.obj("basket", { x: bp.x, y: bp.y, w: 26, h: 20 }); basket.style.zIndex = 10;
    const spots = shuffle([P(10, 30, 14, 40), P(30, 26, 46, 35), P(52, 32, 84, 42), P(88, 28, 62, 54), P(22, 58, 82, 62), P(78, 60, 40, 66)]);
    let got = 0; const fels = p.picnic.map((f, i) => {
      const s = spots[i % spots.length], el = E.obj("food_" + f, { x: s.x, y: s.y, w: 17, cls: "float tap" }); el.style.zIndex = 20; el.dataset.ok = "1"; el.style.animationDelay = i * .3 + "s";
      E.tap(el, async () => { if (el._got) return; el._got = true; el.dataset.ok = ""; E.yay(el); await E.fly(el, bp.x, bp.y - 4, 600, .3); el.remove(); E.anim(basket, "bounce"); got++; });
      return el;
    });
    E.hintTarget = () => fels.find(e => !e._got); E.idlePing();
    await until(() => got === p.picnic.length);
    E.burst(basket, 30);
    await E.challengeDone(1, "Picnic ready!");

    /* --- mission 2: each animal shows the food it wants; tap that food to give it --- */
    await E.say("lumi", "Here come our hungry friends! Tap a food, then tap an animal to share it. Everyone gets a treat!");
    E.task("basket", "Give each friend the food they want!");
    const guests = [["animal_fox", P(26, 34, 24, 38)], ["animal_owl", P(74, 30, 76, 37)], ["pip_sad", P(28, 58, 24, 60)], [compHappy(), P(72, 58, 76, 60)]];
    const wants = shuffle([...p.picnic]).slice(0, guests.length);
    let fed = 0;
    const gEls = guests.map(([k, s], gi) => {
      const g = E.obj(k, { x: s.x, y: s.y, w: 20, cls: "pop" }); g.style.zIndex = 12; g._want = wants[gi]; g._s = s;
      const bub = document.createElement("div"); bub.className = "think want"; bub.appendChild(E.pic("food_" + wants[gi])); g.appendChild(bub); g._bub = bub;
      return g;
    });
    buddy.remove();
    const n = wants.length, order = shuffle([...wants]);
    const foods = order.map((f, i) => {
      const x = E.land() ? 50 + (i - (n - 1) / 2) * 12 : 50 + (i - (n - 1) / 2) * 22;
      const el = E.obj("food_" + f, { x, y: E.land() ? 72 : 74, w: 16, cls: "pop tap" }); el.style.zIndex = 30; el.dataset.ok = "1";
      E.tap(el, async () => {
        if (el._used) return; const g = gEls.find(q => q._want === f && !q._fed); if (!g) return;
        el._used = true; el.dataset.ok = ""; g._fed = true;
        await E.fly(el, g._s.x, g._s.y, 550, .6); el.remove();
        g._bub.remove(); if (g.querySelector("img") && g._want && E.has("pip_happy") && g.dataset.key === "pip_sad") swapPic(g, "pip_happy");
        E.sfx("pop"); E.anim(g, "nom", 900); E.burst(g, 14); E.playV(E.VT("Nom nom nom! Yummy!"));
        E.toastSmall(g, ["Nom nom nom!", "Yummy!", "Thank you!", "Mmm, delicious!"][fed % 4]); fed++;
        if (fed === 2) { E.stars(2); E.sfx("sparkle"); }
      });
      return el;
    });
    E.hintTarget = () => foods.find(e => !e._used); E.idlePing();
    await until(() => fed === n);
    await wait(900); basket.remove();
    gEls.forEach(g => E.anim(g, "bounce")); E.confetti(90);
    await E.challengeDone(3, "Sharing is caring!");
    await E.say("fox", "That was the best Christmas picnic ever! You have such a kind heart, little princess!");
    await E.say("lumi", "When we share, everyone's tummy AND heart feels warm. Look! Your kindness made a magical treasure!");
  }

  /* ================= Chapter 3 — Santa's Magical Toy Workshop ================= */
  async function ch3() {
    const p = E.P(), L = E.lumi;
    await L.walkIn("left");
    await E.say("lumi", "Welcome to Santa's magical toy workshop! Every toy here is waiting for a special princess.");
    if (p.route === "sabel") await sabelRoute(p); else await sarahRoute(p);
    await E.say("lumi", "What a wonderful time in the workshop! Santa left you something shiny...");
  }

  /* ----- Sabel: toy phone, present wrapping, letter matching ----- */
  async function sabelRoute(p) {
    const L = E.lumi;
    await E.say("lumi", "Ooh, what's that sound? Ring ring! A magical toy phone! I wonder who's calling?");
    E.lumi.side("right");
    /* mission 1: interactive toy phone */
    E.task("lumi_face", "Answer the phone!");
    const ph = document.createElement("div"); ph.className = "phone pop";
    ph.innerHTML = `<div class="scr"><div class="who"><div class="ava"></div><b>Lumi</b><small class="st">is calling you...</small></div><div class="disp"></div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "★", 0, "♥"].map(k => `<button data-k="${k}">${k}</button>`).join("")}</div>
      <div class="acts"><button class="ans" aria-label="Answer"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1z"/></svg></button><button class="end" aria-label="End call"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1z"/></svg></button></div></div>`;
    E.layer.appendChild(ph);
    const ava = ph.querySelector(".ava"), st = ph.querySelector(".st"), disp = ph.querySelector(".disp"), ans = ph.querySelector(".ans"), end = ph.querySelector(".end");
    const face = k => { ava.innerHTML = ""; ava.appendChild(pic(E.has(k) ? k : "lumi_face", "width:100%;height:100%;object-fit:cover;object-position:50% 20%")); };
    face("lumi_idle");
    let state = "ringing", ringT = null, calls = 0, dial = "";
    const ring = () => { clearInterval(ringT); ph.classList.add("ringing"); ringT = setInterval(() => { E.sfx("ring"); }, 1300); E.sfx("ring"); };
    const stopRing = () => { clearInterval(ringT); ph.classList.remove("ringing"); };
    ring(); ans.dataset.ok = "1"; ans.classList.add("hint");
    const FACES = ["lumi_cheer", "lumi_wink", "lumi_think", "lumi_happy", "lumi_talk"];
    ph.querySelectorAll(".pad button").forEach((b, i) => b.onclick = () => {
      E.unlock(); E.idlePing(); E.sfx("tone" + (i % 12)); dial = (dial + b.dataset.k).slice(-8); disp.textContent = dial;
      if (state === "talking") { face(FACES[Math.floor(Math.random() * FACES.length)]); E.toastSmall(ava, ["Hehehe!", "Boop!", "Silly!", "Peekaboo!", "Wheee!"][i % 5]); }
    });
    ans.onclick = async () => {
      E.unlock(); E.idlePing(); ans.classList.remove("hint");
      if (state === "ringing") {
        stopRing(); state = "talking"; calls++; E.task(null); st.textContent = "on the phone"; face("lumi_cheer"); E.sfx("pop");
        if (calls === 1) {
          await E.say("lumi", "Hello, Sabel darling! Hehehe! I heard you LOVE toy phones. Press the number buttons... I'll make funny faces!");
          E.task("lumi_face", "Press the numbers, then hang up!"); end.dataset.ok = "1"; end.classList.add("hint");
        } else {
          await E.say("lumi", "Hello again, my little princess! I have a secret mission for you: help me wrap a magical present! Hang up and let's go!");
          if (state === "talking") E.task("lumi_face", "Hang up the phone!"); end.dataset.ok = "1"; end.classList.add("hint");
        }
      } else if (state === "idle" && dial.length) {             // call Lumi back
        st.textContent = "calling Lumi..."; state = "dialing"; E.sfx("ring"); await wait(1200); state = "ringing"; ans.onclick();
      }
    };
    end.onclick = async () => {
      E.unlock(); E.idlePing();
      if (state !== "talking" || document.getElementById("dlg").classList.contains("on")) return;   // let Lumi finish talking first
      end.classList.remove("hint"); end.dataset.ok = "";
      state = "idle"; st.textContent = calls < 2 ? "Bye-bye!" : "Call ended"; if (calls < 2) E.playV(E.VT("Bye-bye! Talk to you soon!")); face("lumi_idle"); E.sfx("soft"); disp.textContent = ""; dial = "";
      if (calls === 1) { await wait(1500); st.textContent = "is calling you..."; state = "ringing"; ring(); ans.classList.add("hint"); ans.dataset.ok = "1"; }
    };
    E.hintTarget = () => ph.querySelector(".hint") || ph.querySelector(".pad button"); E.idlePing();
    await until(() => calls >= 2 && state === "idle");
    await wait(600); ph.remove();
    await E.challengeDone(1, "Ring ring!");

    /* mission 2: colour the Christmas picture */
    await E.say("lumi", "Sabel darling, let's colour a magical Christmas picture! Pick a colour, then tap a space to fill it. You can use any colours you like!");
    E.task(E.has("colouring_page") ? "colouring_page" : "present_white", "Colour the picture!");
    { const lumEl = document.querySelector(".screen.on #lumi"); if (lumEl) lumEl.style.visibility = "hidden";
      const art = await colouring(null);
      if (lumEl) lumEl.style.visibility = "";
      await E.challengeDone(2, "Beautiful colours!");
      art.remove(); }

    /* mission 3: picture letter matching */
    await E.say("lumi", "Last one! Look at the picture and the word. One letter is missing. Find the same letter and put it in the empty box!");
    for (let i = 0; i < p.letterWords.length; i++) { await letterRound(p.letterWords[i]); if (i < p.letterWords.length - 1) { E.playV(E.VT("Well done! Here's the next word!")); await wait(1800); } }
    await E.challengeDone(3, "Super speller!");
  }

  async function letterRound(w) {
    E.task(w.pic, "Find the missing letter!");
    const wrap = document.createElement("div"); wrap.className = "spell pop";
    const big = document.createElement("div"); big.className = "pic"; big.appendChild(pic(w.pic)); wrap.appendChild(big);
    const ref = document.createElement("div"); ref.className = "ref"; ref.innerHTML = [...w.word].map(c => `<span>${c}</span>`).join(""); wrap.appendChild(ref);
    const row = document.createElement("div"); row.className = "blanks";
    [...w.word].forEach((c, i) => { const s = document.createElement("span"); if (i === w.miss) { s.className = "gap"; s.textContent = ""; } else s.textContent = c; row.appendChild(s); });
    wrap.appendChild(row); E.layer.appendChild(wrap);
    ref.children[w.miss].classList.add("glowL");
    const gap = row.querySelector(".gap"), want = w.word[w.miss];
    const pool = shuffle([want, ...shuffle("ABDEGKMNORSWZ".split("").filter(c => c !== want)).slice(0, 2)]);
    let ok = false;
    const tiles = pool.map((c, i) => {
      const t = document.createElement("div"); t.className = "obj tile pop"; t.textContent = c; t.dataset.ok = c === want ? "1" : "";
      Object.assign(t.style, { left: 50 + (i - 1) * (E.land() ? 14 : 26) + "%", top: E.land() ? "80%" : "76%" }); E.layer.appendChild(t);
      const drop = () => { t.remove(); gap.textContent = c; gap.classList.add("filled"); ok = true; E.yay(gap); };
      E.drag(t, { zones: [{ el: gap, accept: () => c === want, onDrop: drop }], auto: () => ({ el: gap, accept: () => c === want, onDrop: drop }), onWrong: () => { E.sfx("soft"); E.anim(t, "wiggle", 500); E.toastSmall(t, "Try another!"); } });
      return t;
    });
    E.hintTarget = () => tiles.find(t => t.dataset.ok && t.isConnected); E.idlePing();
    await until(() => ok); E.sfx("win"); await wait(1100);
    wrap.remove(); tiles.forEach(t => t.remove());
  }

  /* ----- Sarah: doll boutique, classroom, art ----- */
  /* doll accessories, measured on the doll picture (392 x 593): bows sit on the two pink hair ties, headbands/tiara on top of the head */
  const DOLL_AR = 593 / 392;
  const DOLL_FIT = {"dacc_bow_pink": {"pair": [[0.245, 0.112, -12], [0.761, 0.119, 12]], "w": 0.22, "ax": 0.5, "ay": 0.5, "z": 3, "ar": 0.8323}, "dacc_bow_purple": {"pair": [[0.245, 0.112, -12], [0.761, 0.119, 12]], "w": 0.22, "ax": 0.5, "ay": 0.5, "z": 3, "ar": 0.8424}, "dacc_bow_rainbow": {"pair": [[0.245, 0.112, -12], [0.761, 0.119, 12]], "w": 0.22, "ax": 0.5, "ay": 0.5, "z": 3, "ar": 0.8373}, "dacc_band_pink": {"w": 0.52, "ax": 0.5, "ay": 0.97, "tx": 0.5, "ty": 0.155, "rot": 0, "z": 4, "ar": 0.6246}, "dacc_band_purple": {"w": 0.52, "ax": 0.5, "ay": 0.97, "tx": 0.5, "ty": 0.155, "rot": 0, "z": 4, "ar": 0.6591}, "dacc_tiara": {"w": 0.46, "ax": 0.5, "ay": 0.97, "tx": 0.5, "ty": 0.13, "rot": 0, "z": 4, "ar": 0.6528}};
  function dollWear(d, slot, key) {
    d.querySelectorAll(`[data-slot="${slot}"]`).forEach(x => x.remove());
    const f = key && DOLL_FIT[key]; if (!f) return;
    const w = f.w * 100, h = f.w * f.ar / DOLL_AR * 100;
    (f.pair || [[f.tx, f.ty, f.rot || 0]]).forEach(([tx, ty, rot]) => {
      const el = document.createElement("div"); el.className = "worn sh equip"; el.dataset.slot = slot; el.dataset.key = key;
      Object.assign(el.style, { left: (tx * 100 - f.ax * w) + "%", top: (ty * 100 - f.ay * h) + "%", width: w + "%", height: h + "%", zIndex: f.z, transformOrigin: `${f.ax * 100}% ${f.ay * 100}%` });
      el.style.setProperty("--rot", rot + "deg"); el.appendChild(pic(key)); d.appendChild(el);
    });
  }
  function dollEl(x, y, w, look) {
    const d = E.obj(look.dress || "doll_base", { x, y, w, h: w * 593 / 392 }); d.classList.add("model"); d.classList.add("doll");
    Object.entries(look.acc || {}).forEach(([slot, key]) => { if (slot === "hair" || slot === "head") dollWear(d, slot, key); });
    return d;
  }
  async function sarahRoute(p) {
    const L = E.lumi;
    /* mission 1: doll boutique */
    await E.say("lumi", "Baobei Sarah, welcome to the Magical Doll Boutique! This little doll is going to a Christmas party, but she needs an outfit. Can you dress her up?");
    L.side("right");
    const taskEl = document.getElementById("task"); taskEl.classList.add("wide");
    E.task("doll_base", "Dress the doll any way you like!");
    const look = { dress: "doll_base", acc: {} }; E.dollLook = look;
    const DW = E.land() ? 26 : 50;
    const doll = dollEl(50, E.land() ? 42 : 36, DW, look); doll.style.zIndex = 10;
    if (!E.land()) Object.assign(doll.style, { height: `min(calc(var(--u)*${DW * 593 / 392}), 36vh)`, width: `min(calc(var(--u)*${DW}), calc(36vh*392/593))`, top: "calc(17% + min(calc(var(--u)*" + (DW * 593 / 392 / 2) + "), 18vh) + 1%)" });
    const lumD = document.querySelector(".screen.on #lumi"); if (lumD) lumD.style.visibility = "hidden";
    let changes = 0;
    const CATS = [["dress", "Dresses", "doll_pink", ["doll_pink", "doll_purple", "doll_rainbow", "doll_casual", "doll_pyjamas", "doll_base"]],
                  ["hair", "Bows", "dacc_bow_pink", ["dacc_bow_pink", "dacc_bow_purple", "dacc_bow_rainbow"]],
                  ["head", "Tiaras", "dacc_tiara", ["dacc_band_pink", "dacc_band_purple", "dacc_tiara"]]];
    const isOn = (c, k) => c === "dress" ? look.dress === k : look.acc[c] === k;
    function pickItem(c, k) {
      if (c === "dress") { if (look.dress === k) return false; look.dress = k; const keep = [...doll.querySelectorAll("[data-slot]")]; swapPic(doll, k); keep.forEach(x => doll.appendChild(x)); E.anim(doll, "twirl", 700); E.burst(doll, 14); }
      else if (look.acc[c] === k) { delete look.acc[c]; dollWear(doll, c, null); E.sfx("soft"); return true; }
      else { look.acc[c] = k; dollWear(doll, c, k); E.burst(doll, 10); }
      E.sfx("sparkle"); return true;
    }
    const wr = document.createElement("div"); wr.className = "wardrobe2 rise";
    wr.innerHTML = `<div class="wtabs2">${CATS.map(([c, n]) => `<button class="wtab2" data-c="${c}"><span class="wic"></span><span>${n}</span></button>`).join("")}</div>
      <div class="wgrid"></div><div class="whint">Tap to choose · tap a bow or tiara again to take it off</div><button class="wdone" disabled>She's ready! ✓</button>`;
    E.layer.appendChild(wr);
    wr.querySelectorAll(".wtab2").forEach((b, i) => b.querySelector(".wic").appendChild(pic(CATS[i][2])));
    const grid = wr.querySelector(".wgrid"), doneB = wr.querySelector(".wdone"); let cur = null, done = false; const touched = new Set();
    function showCat(c) {
      cur = c; wr.querySelectorAll(".wtab2").forEach(b => b.classList.toggle("on", b.dataset.c === c));
      const list = CATS.find(x => x[0] === c)[3]; grid.innerHTML = ""; grid.classList.remove("swap"); void grid.offsetWidth; grid.classList.add("swap");
      list.forEach(k => { const b = document.createElement("button"); b.className = "wcard tall"; b.dataset.k = k; b.dataset.ok = "1";
        b.innerHTML = `<span class="tick">✓</span>`; { const im = pic(k); if (im.src) b.style.setProperty("--img", `url("${im.src}")`); else b.prepend(im); }
        b.onclick = () => { E.unlock(); E.idlePing(); if (pickItem(c, k)) { changes++; touched.add(c); b.classList.remove("picked"); void b.offsetWidth; b.classList.add("picked"); } refresh(); };
        grid.appendChild(b); });
      for (let i = list.length; i < 6; i++) { const e = document.createElement("div"); e.className = "wcard empty tall"; grid.appendChild(e); }
      refresh();
    }
    function refresh() {
      grid.querySelectorAll(".wcard[data-k]").forEach(b => b.classList.toggle("on", isOn(cur, b.dataset.k)));
      wr.querySelectorAll(".wtab2").forEach(b => { b.classList.toggle("has", touched.has(b.dataset.c)); b.dataset.ok = !touched.has(b.dataset.c) && b.dataset.c !== cur ? "1" : ""; b.classList.toggle("nudge", touched.has(cur) && !touched.has(b.dataset.c) && b.dataset.c !== cur); });
      const ready = changes >= 2; doneB.disabled = !ready; doneB.dataset.ok = ready ? "1" : ""; doneB.classList.toggle("ready", ready);
    }
    wr.querySelectorAll(".wtab2").forEach(b => b.onclick = () => { E.unlock(); E.idlePing(); if (b.dataset.c === cur) return; E.sfx("pop"); showCat(b.dataset.c); });
    doneB.onclick = () => { if (doneB.disabled) return; E.unlock(); done = true; };
    showCat("dress");
    E.hintTarget = () => doneB.classList.contains("ready") && touched.size >= 2 ? doneB : (touched.has(cur) ? wr.querySelector(".wtab2.nudge") || doneB : grid.querySelector(".wcard[data-k]")); E.idlePing();
    await until(() => done); wr.remove(); taskEl.classList.remove("wide"); if (lumD) lumD.style.visibility = "";
    E.anim(doll, "twirl", 1400); E.burst(doll, 60); E.confetti(80);
    await E.say("doll", "Ta-da! I love my outfit! Thank you, Sarah! Can I come to your class too?");
    await E.challengeDone(1, "Fashion star!");
    doll.remove();

    /* mission 2: Sarah's magical classroom */
    await E.say("lumi", "Baobei Sarah, I heard you want to become a teacher! Your little students are waiting for you. Can you help them learn?");
    E.bgEl.style.filter = "brightness(.9)";
    const board = document.createElement("div"); board.className = "board pop"; board.innerHTML = `<div class="ttl">Teacher Sarah's Class</div><div class="word"></div><div class="peek"></div>`; E.layer.appendChild(board);
    const pupils = pupilRow(look);
    const words = p.teachWords;
    for (let r = 0; r < words.length; r++) { await teachRound(words[r], board, pupils, r); if (r < words.length - 1) { E.playV(E.VT("Well done, Teacher Sarah! Your students are so happy!")); await wait(2400); } }
    await E.challengeDone(2, "Best teacher!");

    /* mission 3: art with Teacher Sarah */
    board.querySelector(".word").innerHTML = ""; board.querySelector(".peek").innerHTML = ""; board.querySelector(".ttl").textContent = "Art time!";
    await E.say("lumi", "Art time! Teacher Sarah, colour the Christmas picture for your class. Pick a colour, then tap a space to fill it!");
    E.task(E.has("colouring_page") ? "colouring_page" : "present_white", "Colour the picture!");
    board.style.display = "none"; const lumEl = document.querySelector(".screen.on #lumi"); if (lumEl) lumEl.style.visibility = "hidden";
    const art = await colouring(board);
    if (lumEl) lumEl.style.visibility = "";
    await E.say("lumi", "Beautiful! Now give each of your students a magic star for working so hard. Tap each one!");
    E.task("stk_star", "Give every student a star!");
    let starred = 0;
    pupils.forEach(pu => { pu.dataset.ok = "1"; pu.classList.add("tap"); E.tap(pu, async () => { if (pu._star) return; pu._star = true; pu.dataset.ok = ""; const s = E.obj("stk_star", { x: 50, y: 30, w: 8 }); s.style.zIndex = 50; const pp = E.pos(pu); await E.fly(s, pp.x, pp.y - 8, 500); E.burst(pu, 16); E.anim(pu, "bounce"); starred++; E.toastSmall(pu, ["Thank you, Teacher Sarah!", "Yay, a star!", "I love art!", "Best teacher ever!"][starred % 4]); }); });
    E.hintTarget = () => pupils.find(p => !p._star); E.idlePing();
    await until(() => starred === pupils.length);
    await E.challengeDone(3, "Thank you, Teacher!");
    board.remove(); pupils.forEach(p => p.remove()); art && art.remove();
    E.bgEl.style.filter = "";
  }
  function pupilRow(look) {
    const keys = [null, "elephant_happy", "toy_bear", "toy_rabbu"]; const n = keys.length;
    return keys.map((k, i) => {
      const x = E.land() ? 50 + (i - (n - 1) / 2) * 13 : 50 + (i - (n - 1) / 2) * 22, y = E.land() ? 84 : 75;
      const el = k ? E.obj(k, { x, y, w: 17 }) : dollEl(x, y, 15, look);
      if (!k) el.style.top = `calc(${y}% - var(--u)*${(15 * 593 / 392 - 17) / 2 + 0.6})`;   // stand on the same floor line as the other pupils
      el.style.zIndex = 15; el.classList.add("pupil"); return el;
    });
  }
  async function teachRound(word, board, pupils, r) {
    const asker = pupils[r % pupils.length];
    E.anim(asker, "bounce"); E.toastSmall(asker, `Teacher, how do we spell ${word}?`); E.playV(E.VT("Teacher Sarah, how do we spell this word?"));
    E.task("stk_star", `Help the class spell ${word}!`);
    const missN = word.length <= 4 ? 1 : 2;
    const idx = shuffle([...Array(word.length).keys()].slice(1)).slice(0, missN).sort((a, b) => a - b);
    const wEl = board.querySelector(".word"); wEl.innerHTML = [...word].map((c, i) => `<span class="${idx.includes(i) ? "gap" : ""}">${idx.includes(i) ? "" : c}</span>`).join("");
    const peek = board.querySelector(".peek"); peek.innerHTML = `<button class="mini">Peek</button><button class="mini">Undo</button>`;
    const [peekB, undoB] = peek.querySelectorAll("button");
    peekB.onclick = () => { E.unlock(); peekB.textContent = word; setTimeout(() => (peekB.textContent = "Peek"), 2200); };
    const gaps = [...wEl.querySelectorAll(".gap")]; let filled = [];
    const need = idx.map(i => word[i]);
    const pool = shuffle([...need, ...shuffle("BDGHMPSTUWZ".split("").filter(c => !need.includes(c))).slice(0, 3)]);
    const tiles = pool.map((c, i) => {
      const t = document.createElement("button"); t.className = "obj tile pop tap"; t.textContent = c;
      Object.assign(t.style, { left: 50 + (i - (pool.length - 1) / 2) * (E.land() ? 9 : 17) + "%", top: E.land() ? "64%" : "53%" });
      t.dataset.ok = c === need[0] ? "1" : ""; E.layer.appendChild(t);
      t.onclick = () => {
        E.unlock(); E.idlePing(); const k = filled.length; if (k >= need.length || t.disabled) return;
        if (c === need[k]) { gaps[k].textContent = c; gaps[k].classList.add("filled"); filled.push(t); t.disabled = true; t.style.opacity = ".3"; E.sfx("collect"); E.burst(gaps[k], 8); tiles.forEach(x => x.dataset.ok = x.textContent === need[k + 1] && !x.disabled ? "1" : ""); }
        else { E.sfx("boing"); const silly = pupils[Math.floor(Math.random() * pupils.length)]; E.anim(silly, "wiggle", 600); E.toastSmall(silly, ["Hehe, that's not it!", "Oopsie! Try again!", "Silly letter!"][Math.floor(Math.random() * 3)]); E.anim(t, "wiggle", 500); }
      };
      return t;
    });
    undoB.onclick = () => { E.unlock(); const t = filled.pop(); if (!t) return; const k = filled.length; gaps[k].textContent = ""; gaps[k].classList.remove("filled"); t.disabled = false; t.style.opacity = ""; tiles.forEach(x => x.dataset.ok = x.textContent === need[k] && !x.disabled ? "1" : ""); };
    E.hintTarget = () => tiles.find(t => t.dataset.ok === "1"); E.idlePing();
    await until(() => filled.length === need.length);
    wEl.querySelectorAll("span").forEach(s => s.classList.add("filled")); E.sfx("win");
    pupils.forEach(pu => E.anim(pu, "bounce")); E.toastSmall(asker, "Yay! Thank you, Teacher Sarah!"); E.playV(E.VT("Yay! Thank you, Teacher Sarah!"));
    await wait(1400); tiles.forEach(t => t.remove());
  }
  /* tap-to-fill colouring page on a canvas */
  async function colouring(board) {
    const wrap = document.createElement("div"); wrap.className = "artwrap pop"; E.layer.appendChild(wrap);
    const cv = document.createElement("canvas"); wrap.appendChild(cv); let painted = 0;
    const RB = ["#ff4d4d", "#ff9f1c", "#ffd23f", "#4cd964", "#3fb6ff", "#a259ff", "#ff6fb5", "#8b5a2b"];
    let col = RB[5];
    const pal = document.createElement("div"); pal.className = "palette"; Object.assign(pal.style, { left: "4%", right: "4%", bottom: E.land() ? "3%" : "6%", zIndex: 60 });
    RB.forEach((c, i) => { const b = document.createElement("button"); b.style.background = c; b.setAttribute("aria-label", "colour " + (i + 1)); if (i === 5) b.classList.add("sel"); b.onclick = () => { E.unlock(); col = c; pal.querySelectorAll("button").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); E.sfx("pop"); }; pal.appendChild(b); });
    E.layer.appendChild(pal);
    const img = new Image(); img.src = window.ASSETS.colouring_page.file;
    const ready = await new Promise(r => { img.onload = () => r(true); img.onerror = () => r(false); });
    const S = 600; cv.width = S; cv.height = S; const g = cv.getContext("2d", { willReadFrequently: true });
    g.fillStyle = "#fff"; g.fillRect(0, 0, S, S);
    if (ready) g.drawImage(img, 0, 0, S, S);
    else { g.strokeStyle = "#333"; g.lineWidth = 6; g.beginPath(); g.moveTo(300, 60); g.lineTo(480, 470); g.lineTo(120, 470); g.closePath(); g.stroke(); g.strokeRect(260, 470, 80, 70); g.beginPath(); g.arc(300, 50, 30, 0, 7); g.stroke(); }
    await new Promise(r => requestAnimationFrame(() => setTimeout(r, 30)));   // let the page paint first
    /* fast flood helper on a typed-array stack */
    const STK = new Int32Array(S * S * 4 + 16);
    const flood = (seed, ok, mark) => { let sp = 0, n = 0; STK[sp++] = seed; while (sp) { const k = STK[--sp]; if (!ok(k)) continue; mark(k); n++; const x = k % S; if (x > 0) STK[sp++] = k - 1; if (x < S - 1) STK[sp++] = k + 1; if (k >= S) STK[sp++] = k - S; if (k < S * S - S) STK[sp++] = k + S; } return n; };
    const d0 = g.getImageData(0, 0, S, S).data, light = k => d0[k * 4] >= 200 && d0[k * 4 + 1] >= 200 && d0[k * 4 + 2] >= 200;
    /* mark the white page area outside the drawing so it can't be flooded */
    const outside = new Uint8Array(S * S);
    for (let i = 0; i < S; i++) for (const k of [i, (S - 1) * S + i, i * S, i * S + S - 1]) flood(k, q => !outside[q] && light(q), q => { outside[q] = 1; });
    /* number each space so we know when the whole picture is coloured */
    const region = new Int32Array(S * S); let nReg = 0; const coloured = new Set();
    for (let k0 = 0; k0 < S * S; k0 += 7) {
      if (outside[k0] || region[k0] || !light(k0)) continue;
      const id = nReg + 1, cells = [];
      flood(k0, q => !region[q] && !outside[q] && light(q), q => { region[q] = id; cells.push(q); });
      if (cells.length > 1200) nReg = id; else cells.forEach(q => { region[q] = -1; });
    }
    const fill = (x0, y0) => {
      if (outside[y0 * S + x0]) return false;
      if (region[y0 * S + x0] > 0) coloured.add(region[y0 * S + x0]);
      const d = g.getImageData(0, 0, S, S), a = d.data, at = (x, y) => (y * S + x) * 4, i0 = at(x0, y0);
      if (a[i0] < 90 && a[i0 + 1] < 90 && a[i0 + 2] < 90) return false;           // tapped a line
      const tr = [a[i0], a[i0 + 1], a[i0 + 2]], nc = [parseInt(col.slice(1, 3), 16), parseInt(col.slice(3, 5), 16), parseInt(col.slice(5, 7), 16)];
      if (Math.abs(tr[0] - nc[0]) + Math.abs(tr[1] - nc[1]) + Math.abs(tr[2] - nc[2]) < 10) return false;
      const same = i => Math.abs(a[i] - tr[0]) + Math.abs(a[i + 1] - tr[1]) + Math.abs(a[i + 2] - tr[2]) < 110 && !(a[i] < 90 && a[i + 1] < 90 && a[i + 2] < 90);
      const seen = new Uint8Array(S * S);
      const n = flood(y0 * S + x0, k => { if (seen[k] || outside[k]) return false; seen[k] = 1; return same(k * 4); }, k => { const i = k * 4; a[i] = nc[0]; a[i + 1] = nc[1]; a[i + 2] = nc[2]; });
      g.putImageData(d, 0, 0); return n > 30;
    };
    cv.addEventListener("pointerup", e => { E.unlock(); E.idlePing(); const r = cv.getBoundingClientRect(); const x = Math.floor((e.clientX - r.left) / r.width * S), y = Math.floor((e.clientY - r.top) / r.height * S); if (fill(x, y)) { painted++; E.sfx("sparkle"); E.sparkleAt((e.clientX / innerWidth) * 100, (e.clientY / innerHeight) * 100, 6); } });
    cv.dataset.ok = "1"; cv.classList.add("tap");
    let done = false, btn = null;
    const chk = setInterval(() => { if (nReg && coloured.size >= nReg && !done) { done = true; E.toastSmall(wrap, "All coloured! Beautiful!"); }
      if (painted >= 4 && !btn) btn = E.button("I'm all done! ✓", () => { done = true; }, { bottom: E.land() ? "18%" : "24%" }); }, 300);
    E.hintTarget = () => btn || cv; E.idlePing();
    await until(() => done); clearInterval(chk); if (btn) btn.remove(); pal.remove(); E.burst(wrap, 40); await wait(600);
    wrap.classList.add("small");
    return wrap;
  }

  /* ================= Chapter 4 — The Rainbow Princess Kingdom ================= */
  async function ch4() {
    const p = E.P(), L = E.lumi, bg = E.bgEl;
    bg.style.filter = "brightness(.6) saturate(.6)";
    await L.walkIn("left");
    await E.say("lumi", "Oh no! The princess kingdom has lost its magical light! Let's make it sparkle again!", E.VT("Oh no! The princess kingdom has lost its magical light! Let's make it sparkle again!") || E.V(4));
    await E.say("lumi", `But first, every princess needs a beautiful outfit! ${p.name === "Sabel" ? "Sabel darling" : "Baobei Sarah"}, let's get you dressed for the royal party!`);
    L.side("right");

    /* mission 1: princess outfit */
    E.task("outfit_purple", "Choose your princess dress!");
    const look = {};
    const model = E.obj("outfit_purple", { x: 50, y: E.land() ? 40 : 38, w: E.land() ? 30 : 42, h: E.land() ? 44 : 60, cls: "pop" }); model.style.zIndex = 10;
    const HS = { hair: [70, 14, 22], head: [50, 6, 34] };
    let changes = 0, dress = "outfit_purple";
    tray(["outfit_purple", "outfit_pink", "outfit_rainbow", "outfit_blue", "outfit_green", "outfit_yellow"].map(k => ({ key: k, group: "dress" })), it => { const keep = [...model.querySelectorAll("[data-slot]")]; dress = it.key; swapPic(model, it.key); keep.forEach(k => model.appendChild(k)); E.anim(model, "twirl", 700); E.burst(model, 14); changes++; }, { bottom: E.land() ? "24%" : "27%" }).classList.add("dress-tray");
    tray([["acc_bow_pink", "hair"], ["acc_bow_purple", "hair"], ["acc_bow_rainbow", "hair"]].map(([key, group]) => ({ key, group })), it => {
      if (look[it.group] === it.key) { delete look[it.group]; wear(model, it.group, null); } else { look[it.group] = it.key; wear(model, it.group, it.key, HS[it.group]); E.sfx("sparkle"); }
      changes++;
    }).style.bottom = E.land() ? "10%" : "13%";
    let done = false, btn = null;
    const chk = setInterval(() => { if (changes >= 2 && !btn) btn = E.button("I'm ready! ✓", () => { done = true; }, { bottom: "42%" }); }, 300);
    E.hintTarget = () => btn || document.querySelector(".tray .chip"); E.idlePing();
    await until(() => done); clearInterval(chk); btn.remove(); document.querySelectorAll(".tray").forEach(t => t.remove());
    E.state.look = { dress, hair: look.hair || null, head: look.head || null }; E.save();
    E.anim(model, "twirl", 1400); E.burst(model, 50); bg.style.filter = "brightness(.75) saturate(.8)";
    await E.challengeDone(1, "Royal beauty!");
    model.remove();

    /* mission 2: waterpark & playground */
    await E.say("lumi", `Welcome to the Rainbow Waterpark and Playground! ${p.companionName} wants to play. Tap the slide, the swim ring and the blocks!`);
    E.task("park_slide", "Tap all 3 fun things!");
    const buddy = E.obj(compHappy(), { x: 22, y: E.land() ? 44 : 40, w: 16 }); buddy.style.zIndex = 14;
    const slide = E.obj("park_slide", { x: E.land() ? 24 : 22, y: E.land() ? 52 : 50, w: 30, cls: "tap" });
    const ring = E.obj("park_ring", { x: E.land() ? 58 : 62, y: E.land() ? 74 : 72, w: 18, cls: "tap" });
    const blocks = E.obj("park_blocks", { x: E.land() ? 84 : 80, y: E.land() ? 50 : 44, w: 20, cls: "tap" });
    const did = new Set();
    [slide, ring, blocks].forEach(o => o.dataset.ok = "1");
    E.tap(slide, async () => { if (slide._busy) return; slide._busy = true; E.sfx("boing"); const s = E.pos(slide); buddy.style.transition = "none"; buddy.style.left = s.x - 6 + "%"; buddy.style.top = s.y - 16 + "%"; await wait(30); await E.fly(buddy, s.x + 12, s.y + 14, 900); E.sfx("splash"); E.burst(buddy, 30); E.toastSmall(buddy, "Wheeee! Splash!"); did.add("slide"); slide.dataset.ok = ""; slide._busy = false; });
    E.tap(ring, () => { E.sfx("splash"); E.anim(ring, "spin", 1000); E.burst(ring, 20); E.toastSmall(ring, "Splish splash!"); did.add("ring"); ring.dataset.ok = ""; });
    E.tap(blocks, async () => { E.sfx("boing"); E.anim(blocks, "wiggle", 600); await wait(500); E.anim(blocks, "bounce"); E.toastSmall(blocks, "Build it again!"); did.add("blocks"); blocks.dataset.ok = ""; });
    E.hintTarget = () => [slide, ring, blocks].find(o => o.dataset.ok === "1"); E.idlePing();
    await until(() => did.size === 3);
    bg.style.filter = "brightness(.9) saturate(.95)";
    await E.challengeDone(2, "So much fun!");
    [slide, ring, blocks, buddy].forEach(o => o.remove());

    /* mission 3: collect crystals to restore the rainbow light */
    await E.say("lumi", "The magic crystals are floating in the water! Catch six of them to bring back the kingdom's rainbow light!");
    E.task("pool_crystal", "Catch 6 sparkling crystals!");
    let caught = 0; const cr = [];
    const spawn = () => {
      const x = 14 + Math.random() * 72, y = (E.land() ? 62 : 60) + Math.random() * 18;
      const c = E.obj(Math.random() < .5 ? "pool_crystal" : "starlight", { x, y, w: 11, cls: "pop tap" }); c.style.zIndex = 25; c.dataset.ok = "1"; cr.push(c);
      c.style.transition = "left 4s ease-in-out,top 4s ease-in-out";
      const drift = setInterval(() => { if (!c.isConnected) return clearInterval(drift); c.style.left = Math.max(12, Math.min(88, parseFloat(c.style.left) + (Math.random() - .5) * 14)) + "%"; }, 4000);
      E.tap(c, async () => { if (c._g) return; c._g = true; clearInterval(drift); E.yay(c); c.style.transition = ""; await E.fly(c, 50, 94, 500, .4); c.remove(); E.invAdd("pool_crystal"); caught++; bg.style.filter = `brightness(${.9 + caught * .04}) saturate(${.95 + caught * .05})`; if (caught + cr.filter(x => x.isConnected).length < 6) spawn(); });
    };
    for (let i = 0; i < 3; i++) spawn();
    E.hintTarget = () => cr.find(c => c.isConnected); E.idlePing();
    await until(() => caught === 6);
    for (let k = 0; k < 24; k++) setTimeout(() => { E.sparkleAt(20 + Math.random() * 60, 20 + Math.random() * 40, 3); }, k * 90);
    E.rainbow(true);
    await E.challengeDone(3, "Rainbow light!");
    await E.say("princess", "Our kingdom is shining with rainbow light again! Thank you, little princess. Please take the Starlight Crystal!");
    E.rainbow(false);
  }

  /* ================= Chapter 5 — The Castle of Love ================= */
  async function ch5() {
    const p = E.P(), L = E.lumi;
    await L.walkIn("left");
    await E.say("lumi", "We've reached the Castle of Love! One last adventure awaits!", E.VT("We've reached the Castle of Love! One last adventure awaits!") || E.V(5));
    await E.say("lumi", "Aunty Nabila says the greatest Christmas magic of all comes from kindness, love and family.");

    /* mission 1: care for a little fawn */
    const fawn = E.obj("pip_sad", { x: 52, y: E.land() ? 46 : 44, w: 28, cls: "shiver tap" }); fawn.style.zIndex = 10;
    await E.say("fawn", "Brrr... I'm cold, and I bumped my knee... and I feel a bit lonely...");
    await E.say("lumi", "Oh, poor little one! Let's take care of the little fawn. Give her a blanket, a warm drink and a plaster, and pat her gently.");
    E.task("blanket", "Take care of the little fawn!");
    let cared = 0, pats = 0; const done = new Set();
    const care = ["blanket", "warm_milk", "plaster"].map((k, i) => {
      const el = E.obj(k, { x: 50 + (i - 1) * (E.land() ? 16 : 28), y: E.land() ? 80 : 78, w: 16, cls: "pop" }); el.style.zIndex = 30; el.dataset.ok = "1";
      const drop = () => { el.remove(); done.add(k); cared++; E.burst(fawn, 20); E.anim(fawn, "bounce"); hearts(fawn); if (k === "blanket") wear(fawn, "blanket", "blanket", [50, 78, 55]); E.toastSmall(fawn, ["So cosy!", "Mmm, warm!", "Thank you!"][cared - 1]); };
      E.drag(el, { zones: [{ el: fawn, onDrop: drop }], auto: () => ({ el: fawn, onDrop: drop }) }); return el;
    });
    E.tap(fawn, () => { pats++; hearts(fawn); E.sfx("pop"); if (pats === 1) E.toastSmall(fawn, "Hehe, that tickles!"); });
    E.hintTarget = () => care.find(c => c.isConnected) || fawn; E.idlePing();
    await until(() => cared === 3);
    if (!pats) { E.task("pip_sad", "Give her a gentle pat!"); fawn.dataset.ok = "1"; E.hintTarget = fawn; await until(() => pats > 0); }
    fawn.classList.remove("shiver"); const kb = fawn.querySelector('[data-slot="blanket"]'); swapPic(fawn, "pip_happy"); kb && fawn.appendChild(kb);
    E.burst(fawn, 40); E.anim(fawn, "bounce");
    await E.say("fawn", "I feel so much better now! You're so kind, little princess!");
    await E.challengeDone(1, "Kind heart!");
    fawn.remove();

    /* mission 2: the sisterhood heart */
    await E.say("lumi", "Look! A magical heart is broken into five pieces: Love, Kindness, Sharing, Courage and Family. Put it back together!");
    E.task("rainbow_heart", "Fix the sisterhood heart!");
    const HW = E.land() ? Math.min(innerWidth * .36, innerHeight * .46) : Math.min(innerWidth * .74, innerHeight * .4);
    const frame = document.createElement("div"); frame.className = "obj heartframe"; Object.assign(frame.style, { left: "50%", top: E.land() ? "40%" : "36%", width: HW + "px", height: HW + "px" }); E.layer.appendChild(frame);
    const src = E.has("rainbow_heart") ? `url(${window.ASSETS.rainbow_heart.file})` : "radial-gradient(circle at 40% 35%,#fff,#ff9bd2 40%,#a259ff)";
    const ghost = document.createElement("div"); ghost.className = "ghost"; ghost.style.backgroundImage = src; frame.appendChild(ghost);
    const PCS = [["Love", "polygon(0 0,50% 0,50% 45%,0 45%)"], ["Kindness", "polygon(50% 0,100% 0,100% 45%,50% 45%)"], ["Sharing", "polygon(0 45%,34% 45%,34% 100%,0 100%)"], ["Courage", "polygon(34% 45%,66% 45%,66% 100%,34% 100%)"], ["Family", "polygon(66% 45%,100% 45%,100% 100%,66% 100%)"]];
    const LBL = [[25, 24], [75, 24], [18, 66], [50, 72], [82, 66]];
    let placed = 0;
    const slots = PCS.map(([w, cp], i) => { const s = document.createElement("div"); s.className = "hslot"; s.style.clipPath = s.style.webkitClipPath = cp; frame.appendChild(s); return s; });
    const pcs = PCS.map(([w, cp], i) => {
      const el = document.createElement("div"); el.className = "obj hpiece pop"; el.dataset.ok = "1";
      Object.assign(el.style, { width: HW * .5 + "px", height: HW * .5 + "px", zIndex: 30 });
      const inner = document.createElement("div"); inner.className = "pimg"; Object.assign(inner.style, { backgroundImage: src, clipPath: cp, webkitClipPath: cp }); el.appendChild(inner);
      const lab = document.createElement("span"); lab.className = "hlabel"; lab.textContent = w; Object.assign(lab.style, { left: LBL[i][0] + "%", top: LBL[i][1] + "%" }); el.appendChild(lab);
      const pos = E.land() ? { x: i < 3 ? 12 : 88, y: 22 + (i % 3) * 22 } : { x: 14 + i * 18, y: i % 2 ? 76 : 68 };
      el.style.left = pos.x + "%"; el.style.top = pos.y + "%"; el.style.transform = `translate(-50%,-50%) rotate(${(i % 2 ? 8 : -8)}deg)`;
      E.layer.appendChild(el);
      const drop = () => { el.remove(); const f = document.createElement("div"); f.className = "pimg pop"; Object.assign(f.style, { backgroundImage: src, clipPath: cp, webkitClipPath: cp }); frame.appendChild(f); const l2 = lab.cloneNode(true); frame.appendChild(l2); placed++; E.yay(frame); E.sfx("collect"); };
      E.drag(el, { zones: [{ el: frame, onDrop: drop }], auto: () => ({ el: frame, onDrop: drop }) });
      return el;
    });
    E.hintTarget = () => pcs.find(p => p.isConnected); E.idlePing();
    await until(() => placed === 5);
    frame.classList.add("whole"); E.burst(frame, 70); E.sfx("magic");
    const sis = ["princess_sabel", "princess_sarah"].map((k, i) => { const s = E.obj(k, { x: i ? 82 : 18, y: E.land() ? 40 : 66, w: 20, h: 24, cls: "pop portrait-ring" }); s.style.zIndex = 20; return s; });
    await E.say("lumi", "Sabel and Sarah: two sisters, best friends forever. You share, you protect each other, and you always make up with a big hug!");
    await E.challengeDone(2, "Sisters forever!");
    sis.forEach(s => s.remove()); frame.remove();

    /* mission 3: four treasures into the magic lock */
    await E.say("lumi", "Now the most important magic! Put each treasure into its place in the castle's magic lock.");
    E.task("crystal_colour", "Put the 4 treasures in the lock!");
    const lock = document.createElement("div"); lock.className = "obj maglock pop"; Object.assign(lock.style, { left: "50%", top: E.land() ? "38%" : "36%" }); E.layer.appendChild(lock);
    const TR = ["crystal_colour", "kindness_heart", "golden_bell", "starlight"], SL = [[50, 12], [88, 50], [50, 88], [12, 50]]; let set = 0;
    const sockets = TR.map((t, i) => { const s = document.createElement("div"); s.className = "sock"; Object.assign(s.style, { left: SL[i][0] + "%", top: SL[i][1] + "%" }); const g = pic(t, "width:80%;height:80%;object-fit:contain;opacity:.25;filter:brightness(0) invert(1)"); s.appendChild(g); lock.appendChild(s); return s; });
    const order = shuffle([0, 1, 2, 3]);
    const tEls = TR.map((t, i) => {
      const el = E.obj(t, { x: 50 + (order[i] - 1.5) * (E.land() ? 14 : 22), y: E.land() ? 82 : 78, w: 15, cls: "pop glow" }); el.style.zIndex = 30; el.dataset.ok = "1";
      const drop = () => { el.remove(); const g = sockets[i].firstChild; g.style.opacity = "1"; g.style.filter = "drop-shadow(0 0 8px #fff)"; sockets[i].classList.add("lit"); E.yay(sockets[i]); set++; };
      E.drag(el, { zones: sockets.map((s, j) => ({ el: s, accept: () => j === i, onDrop: drop })), auto: () => ({ el: sockets[i], onDrop: drop }), onWrong: () => { E.sfx("soft"); E.anim(el, "wiggle", 500); E.toastSmall(el, "Find my matching place!"); } });
      return el;
    });
    E.hintTarget = () => tEls.find(e => e.isConnected); E.idlePing();
    await until(() => set === 4);
    lock.classList.add("open"); E.sfx("magic"); E.burst(lock, 80); E.confetti(140);
    // Aunty's squishies burst out to celebrate
    for (let i = 0; i < 8; i++) { const q = E.obj("squishy_" + (1 + i % 3), { x: 50, y: 40, w: 10 }); q.style.zIndex = 45; setTimeout(() => E.fly(q, 10 + Math.random() * 80, 15 + Math.random() * 60, 900), 50); setTimeout(() => q.remove(), 3500); }
    await E.challengeDone(3, "The castle is open!");
    await E.say("lumi", "Hehe! Aunty Nabila's squishies came out to celebrate! She's busy playing her computer games... but she made this whole adventure just for you!");
    await E.say("lumi", p.dreamLine);
    lock.remove();
  }

  window.CHAPTERS = [
    { name: "The Lost Rainbow", bg: "bg_village", treasure: ["crystal_colour", "Crystal of Colour"], run: ch1 },
    { name: "The Enchanted Christmas Picnic", bg: "bg_forest", treasure: ["kindness_heart", "Magical Heart of Kindness"], run: ch2 },
    { name: "Santa's Magical Toy Workshop", bg: "bg_workshop", treasure: ["golden_bell", "Golden Bell"], run: ch3 },
    { name: "The Rainbow Princess Kingdom", bg: "bg_kingdom", treasure: ["starlight", "Starlight Crystal"], run: ch4 },
    { name: "The Castle of Love", bg: "bg_castle", treasure: ["rainbow_heart", "The Heart of Christmas"], run: ch5 }
  ];
  function hearts(el) { for (let i = 0; i < 5; i++) { const h = document.createElement("div"); h.className = "fheart"; h.textContent = "♥"; h.style.left = 30 + Math.random() * 40 + "%"; h.style.animationDelay = i * .12 + "s"; el.appendChild(h); setTimeout(() => h.remove(), 1600); } }
})();
