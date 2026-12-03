/* js/sim.js — Simulación: pasos de tiempo, estados de ánimo */

function tick(q) {
  const t = G.tr,
    m = (f) => {
      if (!q) say(f[0], f[1]);
    };
  if (G.dead) return;
  G.age += 2;
  if (G.stage == 0) {
    if (G.age >= 20) {
      G.stage = 1;
      G.last = Date.now();
      say("¡El huevo se rompió! " + G.name + " ha nacido 🐣", 1);
    }
    return;
  }
  for (let i = 0; i < 4; i++)
    if (G.stage == i && G.age >= TH[i] && i >= 1 && G.stage < i + 1) {
      G.stage = i + 1;
      m(["¡" + G.name + " creció! Ahora es " + ST[G.stage].toLowerCase() + " ✨", 1]);
    }
  const z = G.asleep;
  G.hun = cl(G.hun - (z ? 0.12 : 0.4) * t.app);
  G.hap = cl(G.hap - (z ? 0.04 : 0.3) * t.pla);
  G.cln = cl(G.cln - 0.15 * t.dirt);
  G.ene = cl(G.ene + (z ? 1.4 : -0.25));
  if (G.dig > 0) {
    G.dig -= 1;
    if (G.dig <= 0 && G.poop < 4) {
      G.poop++;
      setTmp("relief", 3.5);
      m(["💩 ¡" + G.name + " hizo popó!", 1]);
    }
  }
  if (G.hun < 10 || G.cln < 15 || G.poop >= 3) G.hea = cl(G.hea - 0.5 / t.res);
  else if (G.hun > 40 && G.cln > 40 && !G.sick) G.hea = cl(G.hea + 0.15);
  if (G.sick) G.hea = cl(G.hea - 0.4 / t.res);
  if (!G.sick && Math.random() < (G.cln < 40 || G.poop >= 2 || G.snk > 3 ? 0.004 : 0.0006) / t.res) {
    G.sick = true;
    m(["🤒 " + G.name + " se enferma…", 1]);
  }
  if (G.snk > 0 && Math.random() < 0.02) G.snk--;
  if (!G.asleep && G.ene < 12) {
    G.asleep = true;
    m(["😴 " + G.name + " se quedó dormido de cansancio"]);
  }
  if (G.asleep && G.ene >= 96) {
    G.asleep = false;
    m(["☀️ " + G.name + " despertó"]);
  }
  if (!z && !G.mis && Math.random() < 0.004 * t.tmp) {
    G.mis = 30;
    m(["😈 ¡" + G.name + " está haciendo una travesura!", 1]);
  } else if (G.mis > 0) {
    G.mis--;
    if (G.mis == 0) {
      G.dis = cl(G.dis - 12);
      G.hap = cl(G.hap - 8);
      m(["Nadie lo corrigió… la travesura salió mal"]);
    }
  }
  const al = G.al,
    f = (k, c, txt) => {
      if (c && !al[k]) {
        al[k] = 1;
        m([txt, 1]);
      } else if (!c) al[k] = 0;
    };
  f("h", G.hun < 30, "🍎 ¡" + G.name + " tiene hambre!");
  f("c", G.cln < 30, "🛁 " + G.name + " necesita un baño");
  f("b", G.hap < 30, "🎾 " + G.name + " está aburrido");
  f("e", G.ene < 25 && !G.asleep, "💤 " + G.name + " tiene sueño");
  if (q) G.hea = Math.max(G.hea, 25);
  if (G.hea <= 0) {
    G.dead = true;
    say("🌟 " + G.name + " se fue a las estrellas… Lo cuidaste con cariño.", 1);
  }
}

function run() {
  if (!G) return;
  const n = Math.min(Math.floor((Date.now() - G.last) / 2000), 450);
  if (n < 1) return;
  for (let i = 0; i < n; i++) tick(i < n - 1);
  G.last += n * 2000;
  save();
  draw();
}

let TM = null;

let TU = 0;

function setTmp(k, s) {
  TM = k;
  TU = Date.now() + s * 1000;
}

function mood() {
  if (G.dead) return ["Descansa", "sad"];
  if (G.sick) return ["Enfermo", "sick"];
  if (G.asleep) return ["Dormido", "sleep"];
  if (TM && Date.now() < TU) return ["Aliviado", TM];
  if (G.mis) return ["Travieso", "crazy"];
  if (G.dig > 0 && G.dig <= 5) return ["Con ganas", "strain"];
  if (G.poop > 0) return ["Apenado", "shy"];
  if (G.hun < 25) return ["Hambriento", "sad"];
  if (G.ene < 15) return ["Cansado", "sad"];
  if (G.cln < 25 || G.poop >= 2) return ["Incómodo", "sad"];
  if (G.hap < 30) return ["Triste", "sad"];
  if (G.hap > 70 && G.hun > 45) return ["Feliz", "happy"];
  return ["Tranquilo", "ok"];
}
