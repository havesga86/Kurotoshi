/* js/ui.js — Interfaz: render, acciones, efectos y minijuego */

const W = (v, a) => a[v > 70 ? 0 : v > 45 ? 1 : v > 25 ? 2 : 3];

function draw0() {
  if (!G) return;
  const st = $("#stage"),
    [, mv] = mood();
  st.className = (G.stage == 0 ? "egg" : G.asleep ? "z" : "") + (mv == "crazy" ? " cz" : "");
  if (st.dataset.s != (st.dataset.s = SIG(mv)))
    st.innerHTML =
      scene(mv) +
      (G.asleep ? '<div class="bub">💤 Zzz…</div>' : G.mis ? '<div class="bub">😈 ¡Travesura! Corrígelo con 🗣️</div>' : "") +
      [...Array(G.poop)].map((_, i) => `<span class="poop" style="left:${14 + i * 22}%">💩</span>`).join("");
  $("#log").innerHTML = G.log
    .slice(0, 1)
    .map((x) => `<div>${x}</div>`)
    .join("");
  const dis = G.stage == 0 || busy;
  const B = (i, l, id, x) => `<button data-a="${id}" ${x || dis ? "disabled" : ""}><b>${i}</b>${l}</button>`;
  $("#ac").innerHTML = G.dead
    ? `<button class="p" data-a="new" style="grid-column:1/-1;padding:12px">🥚 Nuevo huevo</button>`
    : B("🍎", "Comer", "food", G.asleep) +
      B("🍬", "Dulce", "sweet", G.asleep) +
      B("🎲", "Jugar", "play", G.asleep) +
      B("🛁", "Bañar", "bath", G.asleep) +
      B("🧹", "Limpiar", "clean") +
      B("💡", G.asleep ? "Despertar" : "Dormir", "sleep") +
      B("📚", "Enseñar", "teach", G.asleep) +
      B("💊", "Medicina", "med") +
      B("🤗", "Mimar", "pet", G.asleep) +
      B("🗣️", "Regañar", "scold", G.asleep) +
      B("👏", "Elogiar", "praise", G.asleep);
}

function flash() {
  eat = 2;
  draw();
  setTimeout(() => {
    eat = 0;
    draw();
  }, 1200);
}

function act0(a) {
  if (!G || (G.dead && a != "new")) return;
  const t = G.tr;
  const no = (s) => {
    say(s);
  };
  if (a == "new") {
    G = null;
    try {
      localStorage.removeItem(KEY);
    } catch (e) {}
    return show();
  }
  if (a == "food") {
    if (G.hun > 90) no(G.name + " no tiene hambre ahora.");
    else {
      G.hun = cl(G.hun + 32);
      G.dig = 14 + Math.random() * 10;
      G.hap = cl(G.hap + 3);
      say("😋 ¡Ñam! Comió rico.");
      flash();
    }
  }
  if (a == "sweet") {
    if (G.hun > 95) no("Está muy lleno para un dulce.");
    else {
      G.hun = cl(G.hun + 10);
      G.hap = cl(G.hap + 16);
      G.snk++;
      G.dig = Math.max(G.dig, 10);
      say(G.snk > 3 ? "Mucho dulce le cae pesado…" : "🍬 ¡Qué dulce!");
      flash();
    }
  }
  if (a == "bath") {
    G.cln = 100;
    G.hap = cl(G.hap + (t.dirt > 1 ? 4 : -4));
    say("🧼 ¡Quedó limpiecito!");
  }
  if (a == "clean") {
    if (!G.poop) no("No hay nada que limpiar.");
    else {
      G.poop = 0;
      say("🧹 Todo limpio.");
    }
  }
  if (a == "sleep") {
    G.asleep = !G.asleep;
    if (!G.asleep && G.ene < 50) {
      G.hap = cl(G.hap - 10);
      say("Lo despertaste y está gruñón.");
    } else say(G.asleep ? "💤 A dormir…" : "☀️ ¡Buenos días!");
  }
  if (a == "med") {
    if (G.sick) {
      G.sick = false;
      G.hea = cl(G.hea + 20);
      say("💊 ¡Se está recuperando!");
    } else {
      G.hap = cl(G.hap - 8);
      G.hea = cl(G.hea - 3);
      say("No estaba enfermo; la medicina le cayó mal.");
    }
  }
  if (a == "pet") {
    G.hap = cl(G.hap + 12);
    say("🤗 Se ve contento con tus mimos.");
  }
  if (a == "scold") {
    if (G.mis) {
      G.mis = 0;
      G.dis = cl(G.dis + 12);
      G.hap = cl(G.hap - 8);
      say("Entendió que eso no se hace.");
    } else {
      G.hap = cl(G.hap - 12);
      G.dis = cl(G.dis - 3);
      say("Lo regañaste sin motivo… se puso triste.");
    }
  }
  if (a == "praise") {
    if (G.mis) {
      G.mis = 0;
      G.dis = cl(G.dis - 8);
      say("Oh no… ¡le celebraste la travesura!");
    } else {
      G.hap = cl(G.hap + 6);
      say("👏 ¡Se siente orgulloso!");
    }
  }
  if (a == "teach") {
    if (G.ene < 20) no("Está muy cansado para aprender.");
    else if (G.sick) no("Enfermo no puede estudiar.");
    else {
      G.ene = cl(G.ene - 8);
      const T = ["sentarse", "dar la patita", "girar", "cantar", "hacer una reverencia", "saltar"];
      if (Math.random() < 0.25 + 0.45 * t.iq + G.dis / 300) {
        G.tricks++;
        G.hap = cl(G.hap + 5);
        say("📚 ¡Aprendió a " + pk(T) + "!", 1);
      } else {
        G.hap = cl(G.hap - 4);
        say("No logró concentrarse esta vez.");
      }
    }
  }
  if (a == "play") {
    if (G.ene < 15) no("Está sin energía para jugar.");
    else return games();
  }
  save();
  draw();
}

function modal(h) {
  const m = $("#modal");
  m.innerHTML = `<div>${h}</div>`;
  m.hidden = false;
  return m;
}

function clock() {
  $("#clk").textContent = new Date().toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" });
}

function fx(e, n) {
  const r = $("#stage").getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.className = "fx";
    s.textContent = pk(e);
    if (s.textContent == "o") {
      s.textContent = "";
      s.classList.add("bb");
    }
    s.style.cssText = `left:${r.left + r.width * rn(0.25, 0.75)}px;top:${r.top + r.height * rn(0.45, 0.8)}px;--dx:${rn(-80, 80)}px;--dy:${rn(-190, -90)}px;animation-delay:${i * 90}ms;font-size:${rn(20, 36)}px`;
    if (s.classList.contains("bb")) s.style.width = s.style.height = rn(10, 26) + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1900 + i * 90);
  }
}

function act(a) {
  if (a === "clean" && G && G.poop > 0 && !busy) return cleanPoop();
  const s = () => (G ? [G.hun, G.hap, G.cln, G.poop, G.ene, G.sick, G.asleep, G.tricks, G.dis].join() : ""),
    b = s();
  act0(a);
  if (G && s() != b) {
    fx(EF[a] || ["✨"], a == "bath" ? 18 : 7);
    mv(a == "scold" ? "shake" : "c-" + a);
    vx(a);
    snd(a == "scold" ? 260 : { food: 520, sweet: 620, bath: 700, teach: 780, pet: 840, praise: 900 }[a] || 560);
  }
}

function hud() {
  const h = hudEl();
  h.dataset.d = "";
  const mw = mood()[0],
    s = G.stage,
    pr = s == 0 ? G.age / 20 : s >= 4 ? 1 : (G.age - TH[s - 1]) / (TH[s] - TH[s - 1]);
  const R = (i, v, t) =>
    `<div class="rg ${v < 25 ? "lo" : v < 50 ? "mid" : "ok"}${v < 20 ? " al" : ""}" style="--v:${Math.round(v)}" data-k="${t}"><b>${i}</b></div>`;
  h.innerHTML = `<div class="hn"><span class="nm" data-k="Edad">${G.name}</span><span class="stg" data-k="Edad">${ST[s]}</span><span class="md">${G.dead ? "⭐ Descansa" : mw}</span></div><div class="rgs">${s ? R("🍖", G.hun, "Hambre") + R("💗", G.hap, "Felicidad") + R("🩺", G.sick ? 10 : G.hea, "Salud") + R("🧼", G.cln, "Limpieza") + R("⚡", G.ene, "Energía") : ""}</div><div class="gr" data-k="Edad"><i style="width:${Math.max(4, Math.min(100, pr * 100))}%"></i><span>${s >= 4 ? "¡Ya creció!" : "⭐ Creciendo"}</span></div>`;
}

function draw() {
  if (!G) return;
  draw0();
  if (G.dead) memorial();
  else hud();
  if (window.LS !== undefined && G.stage > window.LS) {
    fx(["🎉", "⭐", "✨", "🎊", "💖"], 20);
    snd(880);
    mv("c-hatch");
    vox("hatch");
  }
  window.LS = G.stage;
  const k = mood()[1];
  if (k !== window.LM) {
    window.LM = k;
    vox(MV[k]);
  }
}

function show() {
  const has = !!G;
  $("#start").hidden = has;
  $("#draw").hidden = true;
  $("#play").hidden = !has;
  $("#rst").hidden = !has;
  if (has) draw();
}

function SIG(mv) {
  const h = new Date().getHours();
  return [
    G.stage,
    eat > 0 ? 1 : 0,
    mv,
    G.poop,
    !!G.asleep,
    !!G.mis,
    G.dead,
    G.stage == 0 ? Math.min(3, (G.age / 5) | 0) : 0,
    h >= 19 || h < 6,
  ].join();
}

function mv(c) {
  const p = $("#stage .pet");
  if (p) {
    [...p.classList].filter((x) => /^(jump|shake|c-)/.test(x)).forEach((x) => p.classList.remove(x));
    void p.getBoundingClientRect();
    p.classList.add(c);
  }
}

let ti = 0;

function tip() {
  const t = $("#tip");
  if (t && !$("#start").hidden) t.innerHTML = "<span class=tp>" + TP[ti++ % TP.length] + "</span>";
}

function memorial() {
  const h = hudEl();
  if (h.dataset.d === "1") return;
  h.dataset.d = "1";
  const n = G.name.replace(/</g, "&lt;");
  h.innerHTML = `<div class='mem'><b>💫 ${n} se fue a jugar entre las estrellas</b><p>Gracias por cuidarlo con tanto cariño. Siempre vivirá en tu corazón. ¿Listo para otra aventura? 🥚</p></div>`;
}

function cleanPoop() {
  busy = 1;
  draw();
  const st = $("#stage"),
    ps = [...st.querySelectorAll(".poop")],
    b = document.createElement("i");
  b.className = "broom";
  b.textContent = "🧹";
  st.appendChild(b);
  ps.forEach((p, i) => {
    p.style.animationDelay = (((14 + i * 22 + 12) / 112) * 1.1 - 0.05).toFixed(2) + "s";
    p.classList.add("sw");
  });
  snd(420);
  setTimeout(() => {
    act0("clean");
    busy = 0;
    b.remove();
    draw();
    fx(["✨", "💨"], 6);
    vox("happy");
  }, 1400);
}

let ttT = 0;
function ringTip(el) {
  const k = el.dataset.k,
    T = {
      Hambre: () => W(G.hun, ["Está llenito", "Está bien", "Tiene hambre", "¡Tiene mucha hambre!"]),
      Felicidad: () => W(G.hap, ["Muy feliz", "Contento", "Algo aburrido", "Triste"]),
      Salud: () => (G.sick ? "Está enfermo" : W(G.hea, ["Sano", "Sano", "Decaído", "Muy delicado"])),
      Limpieza: () => W(G.cln, ["Limpiecito", "Limpio", "Está sucio", "Necesita un baño"]),
      Energía: () => W(G.ene, ["Con energía", "Con energía", "Cansado", "Agotado"]),
      Edad: () => `${ST[G.stage]} · ${(G.age / 300).toFixed(1)} días kuro · ${G.tricks} trucos`,
    }[k];
  if (!T) return;
  let t = document.getElementById("tt");
  if (!t) {
    t = document.createElement("div");
    t.id = "tt";
    t.className = "tt";
    document.body.appendChild(t);
  }
  const r = el.getBoundingClientRect();
  t.textContent = (k == "Edad" ? "⭐ " : el.textContent + " " + k + ": ") + T();
  t.style.left = Math.max(110, Math.min(innerWidth - 110, r.left + r.width / 2)) + "px";
  t.style.top = r.bottom + 8 + "px";
  t.hidden = false;
  t.style.animation = "none";
  void t.offsetWidth;
  t.style.animation = "";
  clearTimeout(ttT);
  ttT = setTimeout(() => (t.hidden = true), 2400);
}

function about() {
  if (busy) return;
  const m = modal(
    `<div class="about"><i class="hh h1">💖</i><i class="hh h2">✨</i><i class="hh h3">💗</i><i class="hh h4">⭐</i><i class="hh h5">💖</i>
    <p class="ab-h">💖</p><b class="ab-t">Para Gaby</b>
    <p class="ab">Kurotoshi nació <b>inspirado por y dedicado a Gaby Vesga</b>, mi hijita.</p>
    <p class="ab">Cada kurotoshi lleva un pedacito de su ternura, de su risa y de su magia.</p>
    <p class="ab">Gaby, eres lo más hermoso que me ha pasado. Te amo hasta las estrellas y de regreso. ✨</p>
    <p class="ab-s">— Papá</p></div><button class="p" id="abx" style="padding:8px 22px;margin-top:8px">Cerrar</button>`,
  );
  $("#abx").onclick = () => (m.hidden = true);
}

function hudEl() {
  let h = $("#hud");
  if (!h) {
    h = document.createElement("div");
    h.id = "hud";
    cachedHTML(h);
    $("#stage").before(h);
  }
  return h;
}
