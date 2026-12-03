/* js/main.js — Arranque y conexión de eventos */

$("#sp").innerHTML = SP.map(
  (p, i) => `<button data-i="${i}">${art(p, "ok", 0.8)}<b>${p.name}</b><span class="mut">${p.d}</span></button>`,
).join("");

$("#sp").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    const p = SP[b.dataset.i];
    newEgg(p, $("#nm").value.trim());
  }
};

$("#ac").onpointerdown = (e) => {
  const b = e.target.closest("button");
  if (b && !b.disabled) act(b.dataset.a);
};

$("#dr").onclick = () => {
  $("#start").hidden = true;
  $("#draw").hidden = false;
};

$("#bk").onclick = () => {
  $("#draw").hidden = true;
  $("#start").hidden = false;
};

$("#fl").onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    photo = await shrink(f);
    $("#dv").innerHTML = `<img src="${photo.url}" style="max-width:100%;max-height:200px;border-radius:12px">`;
    $("#mk").disabled = false;
    $("#ad").hidden = true;
  } catch (x) {
    $("#dv").textContent = "No pude leer esa imagen.";
  }
};

$("#ad").onclick = () => {
  if (pend) {
    newEgg(pend, "");
    pend = null;
  }
};

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) run();
});

setInterval(() => {
  if (!G || G.dead || document.hidden || G.stage == 0) return;
  const v = mood()[1];
  if (G.asleep) fx(["💤"], 1);
  else if (v == "happy") {
    fx(["💖", "✨", "🎵"], 1);
    if (Math.random() < 0.5) mv("jump");
  } else if (G.hun < 25) fx(["🍖"], 1);
}, 3500);

let pmx = 0,
  pmy = 0,
  pmq = 0,
  pmk = "";
addEventListener("pointermove", (e) => {
  pmx = e.clientX;
  pmy = e.clientY;
  if (pmq) return;
  pmq = requestAnimationFrame(() => {
    pmq = 0;
    const s = $("#stage"),
      r = s.getBoundingClientRect(),
      x = Math.round(Math.max(-5, Math.min(5, (pmx - r.left - r.width / 2) / 40)) * 2) / 2,
      y = Math.round(Math.max(-3, Math.min(3, (pmy - r.top - r.height / 2) / 50)) * 2) / 2;
    if (x + "," + y === pmk) return;
    pmk = x + "," + y;
    s.style.setProperty("--ex", x + "px");
    s.style.setProperty("--ey", y + "px");
  });
});

$("#stage").onclick = (e) => {
  if (!G || G.dead) return;
  const q = e.target.closest(".cl,.sun,.bf,.flw");
  if (q) {
    fx(q.matches(".cl") ? ["💧", "💦", "🌈"] : q.matches(".sun") ? ["☀️", "✨"] : q.matches(".bf") ? ["✨", "🦋"] : ["🌸", "🌼", "💐"], 7);
    snd(700);
    if (G.stage && !G.asleep) {
      G.hap = cl(G.hap + 1);
      mv("jump");
    }
    return;
  }
  if (G.stage == 0) {
    fx(["✨"], 2);
    snd(440);
    return;
  }
  if (G.asleep) {
    fx(["💤"], 2);
    return;
  }
  G.hap = cl(G.hap + 1.5);
  fx(["💖", "✨"], 3);
  mv("jump");
  snd(660);
};

$("#rst").onclick = () => {
  if (!G) return;
  const m = modal(
    `<p style="font-size:44px;margin:4px">🥚</p><b>¿Empezar de cero?</b><p class="mut">Se perderá a ${G.name.replace(/</g, "&lt;")} y todo su progreso.</p><div style="display:flex;gap:8px;justify-content:center"><button id="rn" style="padding:8px 14px">Cancelar</button><button class="p" id="ry" style="padding:8px 14px">Sí, empezar</button></div>`,
  );
  $("#rn").onclick = () => {
    m.hidden = true;
  };
  $("#ry").onclick = () => {
    m.hidden = true;
    G = null;
    try {
      localStorage.removeItem(KEY);
    } catch (e) {}
    window.LS = undefined;
    $("#stage").dataset.s = "";
    show();
  };
};

$("#mk").onclick = async () => {
  if (!photo) return;
  const b = $("#mk");
  b.disabled = true;
  b.textContent = "Mirando tu dibujo… 🔍";
  await new Promise((r) => setTimeout(r, 60));
  let p = null;
  try {
    p = await scan(photo.url);
  } catch (e) {}
  if (!p) {
    $("#dv").insertAdjacentHTML("beforeend", "<p class=mut>No pude ver bien el dibujo. Prueba con hoja blanca y buena luz.</p>");
    b.textContent = "✨ Intentar de nuevo";
    b.disabled = false;
    return;
  }
  pend = p;
  $("#dv").innerHTML = `<div style='width:170px;margin:auto'>${art(p, "happy", 1)}</div><b>${p.name}</b><p class=mut>${p.desc}</p>`;
  b.textContent = "✨ Crear de nuevo";
  b.disabled = false;
  $("#ad").hidden = false;
};

try {
  window.MUTE = localStorage.getItem("kuro_mute") == "1";
} catch (e) {}

$("#mt").textContent = window.MUTE ? "🔇" : "🔊";

$("#mt").onclick = () => {
  window.MUTE = !window.MUTE;
  try {
    localStorage.setItem("kuro_mute", window.MUTE ? "1" : "0");
  } catch (e) {}
  $("#mt").textContent = window.MUTE ? "🔇" : "🔊";
  if (!window.MUTE) musicStart();
};

addEventListener("pointerdown", musicStart);

$("#stage").addEventListener("click", (e) => {
  if (G && !G.dead && G.stage && !G.asleep && !e.target.closest(".cl,.sun,.bf,.flw")) vox("pet");
});

$("#bell").onclick = () => {
  try {
    Notification.requestPermission().then((r) => {
      if (r == "granted") {
        new Notification("Kurotoshi 💖", {
          body:
            (G ? G.name : "Tu kurotoshi") +
            " te avisará con cariño cuando necesite algo. ¡Sin presiones, solo para que sepas que está bien!",
        });
        if (G) say("🔔 Avisos activados.");
      }
    });
  } catch (e) {}
};

tip();

setInterval(tip, 4200);

setInterval(() => {
  if (!G || G.dead || document.hidden) return;
  if (mood()[1] == "crazy") fx(["💫", "🎈", "🤪", "✨"], 2);
  if (G.stage == 0 && G.age >= 10) fx(["✨"], 1);
}, 1600);

$(".lg").addEventListener("click", about);
$(".lg").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") about();
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !busy) $("#modal").hidden = true;
});
$("#play").addEventListener("pointerdown", (e) => {
  const r = e.target.closest("[data-k]");
  if (r && G) ringTip(r);
});
if (window.ResizeObserver)
  new ResizeObserver(() => {
    const s = $("#stage");
    if (G && s) {
      s.dataset.s = "";
      draw();
    }
  }).observe($("#stage"));
cachedHTML($("#log"));
cachedHTML($("#ac"));
initPower();
load();

clock();

show();

run();

setInterval(() => {
  clock();
  run();
}, 2000);
