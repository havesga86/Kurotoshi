/* js/state.js — Estado de la partida, guardado y mensajes */

let G = null;

let eat = 0;

let busy = 0;

let pend = null;

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(G));
  } catch (e) {}
};

function load() {
  try {
    const s = localStorage.getItem(KEY);
    if (s) G = JSON.parse(s);
  } catch (e) {}
}

function newEgg(p, name) {
  G = {
    p,
    name: (name || p.name || "Kuro").slice(0, 12),
    age: 0,
    stage: 0,
    hun: 80,
    hap: 70,
    cln: 100,
    ene: 100,
    hea: 100,
    dis: 30,
    poop: 0,
    dig: 0,
    sick: false,
    asleep: false,
    dead: false,
    mis: 0,
    tricks: 0,
    snk: 0,
    al: {},
    log: [],
    last: Date.now(),
    tr: { app: rn(0.6, 1.5), pla: rn(0.6, 1.5), dirt: rn(0.6, 1.5), res: rn(0.7, 1.4), iq: rn(0.2, 1), tmp: rn(0.5, 1.5) },
  };
  say("Un huevo misterioso ha llegado. ¡Cuídalo mucho!");
  show();
}

function say(t, imp) {
  G.log.unshift(t);
  G.log.length = Math.min(G.log.length, 25);
  try {
    if (imp && document.hidden && window.Notification && Notification.permission == "granted")
      new Notification("Kurotoshi · " + G.name, { body: t });
  } catch (e) {}
}

let photo = null;
