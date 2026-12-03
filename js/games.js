/* js/games.js — Minijuegos: Atrapa estrellas, Los vasitos y Canta conmigo */

const GA = { id: 0 };
const nm = () => G.name.replace(/</g, "&lt;");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function games() {
  busy = 1;
  const m = modal(
    `<b>¿A qué jugamos? 🎮</b><div class="gm">${[
      ["star", "⭐", "Atrapa estrellas"],
      ["cups", "🥤", "Los vasitos"],
      ["simon", "🎵", "Canta conmigo"],
    ]
      .map(([k, i, t]) => `<button data-g="${k}"><b>${i}</b>${t}</button>`)
      .join("")}</div><button class="gx" id="gx">Ahora no</button>`,
  );
  m.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => ({ star: gStar, cups: gCups, simon: gSimon })[b.dataset.g]()));
  $("#gx").onclick = () => quit(m);
}

function quit(m) {
  GA.id++;
  m.hidden = true;
  busy = 0;
  draw();
}

function gameEnd(sc, max) {
  GA.id++;
  $("#modal").hidden = true;
  busy = 0;
  const w = Math.min(1, sc / max);
  G.hap = cl(G.hap + 6 + w * 24);
  G.ene = cl(G.ene - 10);
  G.hun = cl(G.hun - 5);
  say(w > 0.6 ? "🎮 ¡Se divirtió muchísimo!" : "🎮 Jugaron un ratito.");
  save();
  draw();
  fx(["🎉", "⭐", "💖"], 8);
  vox("happy");
  mv("c-play");
}

/* 1) Atrapa estrellas: el kuro se mueve con tu dedo */
function gStar() {
  const id = ++GA.id,
    alive = () => GA.id === id,
    W = 300,
    H = 240,
    T = 25;
  const m = modal(
    `<button class="gxx" id="gq">✕</button><b>⭐ Atrapa estrellas</b><div class="gf" id="gf"><div class="gk" id="gk">${art(G.p, "ok", 0.8)}</div></div><div class="gs">⭐ <span id="gp">0</span> · ⏱ <span id="gt">${T}</span></div><p class="mut">Desliza el dedo para que ${nm()} las atrape</p>`,
  );
  $("#gq").onclick = () => quit(m);
  const f = $("#gf"),
    k = $("#gk");
  let tx = W / 2,
    x = W / 2,
    sc = 0,
    sp = 0,
    its = [],
    hp = 0,
    n = 0;
  const t0 = performance.now();
  let last = t0;
  const aim = (e) => {
    const r = f.getBoundingClientRect();
    tx = Math.max(40, Math.min(W - 40, ((e.clientX - r.left) * W) / (r.width || W)));
  };
  f.addEventListener("pointermove", aim);
  f.addEventListener("pointerdown", aim);
  const face = (mo) => (k.innerHTML = art(G.p, mo, 0.8));
  const loop = (t) => {
    if (!alive()) return;
    const dt = Math.min(0.05, (t - last) / 1000),
      el = (t - t0) / 1000;
    last = t;
    x += (tx - x) * Math.min(1, dt * 9);
    k.style.transform = `translateX(${x - 45}px)`;
    sp -= dt;
    if (sp <= 0 && el < T) {
      sp = rn(0.45, 0.8);
      const r = Math.random(),
        e = document.createElement("i");
      e.className = "gi";
      e.textContent = r < 0.6 ? "⭐" : r < 0.85 ? "💖" : "🍬";
      const it = { e, x: rn(20, W - 20), y: -30, v: rn(90, 150) + el * 3, p: r < 0.6 ? 1 : r < 0.85 ? 2 : 1 };
      e.style.left = it.x + "px";
      f.appendChild(e);
      its.push(it);
    }
    its = its.filter((it) => {
      it.y += it.v * dt;
      it.e.style.transform = `translate(-50%,${it.y}px)`;
      if (it.y > H - 80 && it.y < H - 25 && Math.abs(it.x - x) < 42) {
        sc += it.p;
        n++;
        $("#gp").textContent = sc;
        it.e.remove();
        face("happy");
        k.classList.remove("c");
        void k.offsetWidth;
        k.classList.add("c");
        clearTimeout(hp);
        hp = setTimeout(() => alive() && face("ok"), 450);
        if (n % 3 == 1) snd(600 + (n % 5) * 60);
        if (n % 5 == 0) vox("happy");
        return false;
      }
      if (it.y > H) {
        it.e.remove();
        return false;
      }
      return true;
    });
    $("#gt").textContent = Math.max(0, Math.ceil(T - el));
    if (el < T || its.length) requestAnimationFrame(loop);
    else gameEnd(sc, 30);
  };
  requestAnimationFrame(loop);
}

/* 2) Los vasitos: los vasos se mezclan y hay que seguir la bolita */
async function gCups() {
  const id = ++GA.id,
    alive = () => GA.id === id,
    X = [18, 110, 202];
  const m = modal(
    `<button class="gxx" id="gq">✕</button><b>🥤 Los vasitos</b><div class="gk2" id="gk">${art(G.p, "ok", 0.62)}</div><div class="gc" id="gc"></div><p class="mut" id="gm"></p>`,
  );
  $("#gq").onclick = () => quit(m);
  const gc = $("#gc"),
    k = $("#gk"),
    msg = (t) => ($("#gm").textContent = t),
    face = (mo) => (k.innerHTML = art(G.p, mo, 0.62));
  let wins = 0;
  for (let r = 0; r < 3; r++) {
    const slot = [0, 1, 2],
      ball = (Math.random() * 3) | 0;
    gc.innerHTML = [0, 1, 2].map((i) => `<div class="cw">${i == ball ? '<i class="ball"></i>' : ""}<div class="cup"></div></div>`).join("");
    const cw = [...gc.children],
      put = () => cw.forEach((c, i) => (c.style.transform = `translateX(${X[slot[i]]}px)`));
    put();
    face("ok");
    msg("Mira dónde está la bolita…");
    cw[ball].classList.add("up");
    await sleep(1100);
    if (!alive()) return;
    cw[ball].classList.remove("up");
    await sleep(400);
    const n = 5 + r * 2,
      d = 0.42 - r * 0.07;
    gc.style.setProperty("--d", d + "s");
    msg("¡Atención!");
    for (let s = 0; s < n; s++) {
      const a = (Math.random() * 3) | 0,
        b = (a + 1 + ((Math.random() * 2) | 0)) % 3;
      [slot[a], slot[b]] = [slot[b], slot[a]];
      put();
      snd(380 + s * 30);
      await sleep(d * 1000 + 60);
      if (!alive()) return;
    }
    msg("¿Dónde está la bolita?");
    const pick = await new Promise((res) => cw.forEach((c, i) => (c.onclick = () => res(i))));
    if (!alive()) return;
    cw[ball].classList.add("up");
    cw[pick].classList.add("up");
    const ok = pick == ball;
    if (ok) wins++;
    face(ok ? "happy" : "sad");
    vox(ok ? "happy" : "whine");
    msg(ok ? "¡Muy bien! 🎉" : "¡Casi! La bolita estaba ahí");
    await sleep(1300);
    if (!alive()) return;
  }
  gameEnd(wins, 3);
}

/* 3) Canta conmigo: el kuro canta una melodía y tú la repites */
function sing(i) {
  if (window.MUTE) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    AC.resume && AC.resume();
    const f = vp() * [1, 1.25, 1.5, 1.89][i];
    nt(f, f * 1.03, AC.currentTime + 0.01, 0.32, 0.13);
  } catch (e) {}
}

async function gSimon() {
  const id = ++GA.id,
    alive = () => GA.id === id,
    cols = ["#ff7aa8", "#ffd23f", "#4cc9a0", "#4aa8ff"];
  const m = modal(
    `<button class="gxx" id="gq">✕</button><b>🎵 Canta conmigo</b><div class="gk2" id="gk">${art(G.p, "ok", 0.62)}</div><div class="sps">${cols.map((c, i) => `<button class="sp" data-i="${i}" style="--c:${c}"></button>`).join("")}</div><p class="mut" id="gm"></p>`,
  );
  $("#gq").onclick = () => quit(m);
  const pads = [...m.querySelectorAll(".sp")],
    k = $("#gk"),
    msg = (t) => ($("#gm").textContent = t);
  let res = null,
    ok = 0,
    lives = 2;
  const seq = [];
  pads.forEach(
    (p, i) =>
      (p.onclick = () => {
        if (res) {
          const f = res;
          res = null;
          f(i);
        }
      }),
  );
  const light = async (i) => {
    pads[i].classList.add("on");
    k.innerHTML = art(G.p, "happy", 0.62);
    k.classList.remove("c");
    void k.offsetWidth;
    k.classList.add("c");
    sing(i);
    await sleep(380);
    pads[i].classList.remove("on");
    k.innerHTML = art(G.p, "ok", 0.62);
  };
  await sleep(500);
  for (let r = 0; r < 5 && lives > 0 && alive(); r++) {
    seq.push((Math.random() * 4) | 0);
    let again = true;
    while (again && lives > 0 && alive()) {
      msg("Escucha a " + nm() + "…");
      await sleep(500);
      for (const s of seq) {
        if (!alive()) return;
        await light(s);
        await sleep(120);
      }
      msg("¡Tu turno!");
      let good = true;
      for (const s of seq) {
        const i = await new Promise((r2) => (res = r2));
        if (!alive()) return;
        await light(i);
        if (i != s) {
          good = false;
          break;
        }
      }
      if (good) {
        ok++;
        again = false;
        msg("¡Bien! 🎉");
        await sleep(700);
      } else {
        lives--;
        msg(lives ? "¡Casi! Otra vez…" : "¡Buen intento!");
        await sleep(900);
      }
    }
  }
  if (alive()) gameEnd(ok, 5);
}
