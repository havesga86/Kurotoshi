/* js/audio.js — Sonido: efectos, voces y música generativa */

let AC;

function snd(f, d = 0.14) {
  try {
    if (window.MUTE) return;
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(),
      g = AC.createGain(),
      t = AC.currentTime;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 1.6, t + d);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g);
    g.connect(AC.destination);
    o.start();
    o.stop(t + d);
  } catch (e) {}
}

const VQ = {
  happy: [
    [1, 1.35, 0.1],
    [1.25, 1.7, 0.14],
  ],
  pet: [
    [1, 1.2, 0.08],
    [1.2, 1.4, 0.08],
    [1.4, 1.1, 0.12],
  ],
  eat: [
    [1, 0.8, 0.06],
    [1, 0.8, 0.06],
    [1.1, 0.85, 0.07],
  ],
  sad: [[1.3, 0.8, 0.35]],
  whine: [
    [1.2, 1, 0.2],
    [1, 0.7, 0.3],
  ],
  strain: [
    [0.8, 0.75, 0.12],
    [0.8, 0.72, 0.12],
    [0.78, 0.7, 0.16],
  ],
  relief: [[1.2, 0.65, 0.55]],
  crazy: [
    [1, 1.6, 0.07],
    [1.6, 1, 0.07],
    [1, 1.7, 0.07],
    [1.7, 1.1, 0.07],
    [1.2, 1.8, 0.1],
  ],
  shy: [
    [1.1, 1.25, 0.12],
    [1.25, 1.05, 0.16],
  ],
  sleep: [[0.7, 0.6, 0.5]],
  hatch: [
    [1.4, 1.9, 0.1],
    [1.9, 1.5, 0.18],
  ],
};

const VX2 = {
  food: "eat",
  sweet: "eat",
  pet: "pet",
  praise: "happy",
  scold: "sad",
  teach: "happy",
  bath: "happy",
  med: "shy",
  play: "happy",
  sleep: "sleep",
};

const MV = { happy: "happy", strain: "strain", relief: "relief", crazy: "crazy", shy: "shy", sad: "whine", sick: "sad" };

function vp() {
  return 520 * [1.7, 1.5, 1.25, 1.05, 0.88][G ? G.stage : 2] * (1 + (((G ? G.name.charCodeAt(0) + G.name.length : 0) % 5) - 2) * 0.06);
}

function nt(f1, f2, t, d, v) {
  const o = AC.createOscillator(),
    g = AC.createGain(),
    b = AC.createBiquadFilter(),
    l = AC.createOscillator(),
    lg = AC.createGain();
  o.type = "triangle";
  o.frequency.setValueAtTime(f1, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + d);
  l.frequency.value = 7 + Math.random() * 3;
  lg.gain.value = f1 * 0.012;
  l.connect(lg);
  lg.connect(o.frequency);
  b.type = "bandpass";
  b.frequency.value = Math.min(f1, f2) * 2.4;
  b.Q.value = 1.1;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(b);
  b.connect(g);
  g.connect(AC.destination);
  o.start(t);
  l.start(t);
  o.stop(t + d + 0.02);
  l.stop(t + d + 0.02);
}

function vox(k) {
  if (window.MUTE || !VQ[k]) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    AC.resume && AC.resume();
    let t = AC.currentTime + 0.02;
    const f = vp();
    for (const [a, b, d] of VQ[k]) {
      nt(f * a, f * b, t, d, 0.11);
      t += d + 0.03;
    }
  } catch (e) {}
}

function vx(a) {
  vox(VX2[a]);
}

const CH = [
  [0, 4, 7],
  [-3, 0, 4],
  [-7, -3, 0],
  [-5, -1, 2],
  [2, 5, 9],
  [4, 7, 11],
];

const PR = [
  [0, 1, 2, 3],
  [0, 2, 4, 3],
  [2, 3, 0, 1],
  [0, 5, 2, 3],
  [0, 3, 1, 4],
];

const PE = [-3, 0, 2, 4, 7, 9, 12, 14, 16, 19];

const MI = { on: 0 };

const hz = (s) => 261.63 * Math.pow(2, s / 12);

function mn(f, t, d, v, ty, p) {
  const o = AC.createOscillator(),
    g = AC.createGain();
  o.type = ty;
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + (p || 0.01));
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g);
  g.connect(MI.g);
  o.start(t);
  o.stop(t + d + 0.05);
}

function musicStart() {
  if (MI.on || window.MUTE) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    AC.resume && AC.resume();
  } catch (e) {
    return;
  }
  MI.on = 1;
  const g = AC.createGain(),
    cv = AC.createConvolver(),
    w = AC.createGain(),
    n = AC.sampleRate * 2,
    b = AC.createBuffer(2, n, AC.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.5);
  }
  cv.buffer = b;
  w.gain.value = 0.4;
  g.gain.value = 0;
  g.connect(AC.destination);
  g.connect(cv);
  cv.connect(w);
  w.connect(AC.destination);
  MI.g = g;
  let step = 0,
    bar = 0,
    prog = 0,
    tr = 0,
    last = 4,
    next = AC.currentTime + 0.3;
  setInterval(() => {
    const sl = G && G.asleep,
      spb = sl ? 0.5 : 0.36;
    g.gain.setTargetAtTime(window.MUTE ? 0 : sl ? 0.09 : 0.16, AC.currentTime, 0.4);
    while (next < AC.currentTime + 1.2) {
      const s = step % 8,
        c = CH[PR[prog][bar % 4]],
        t = next;
      if (s == 0) {
        c.forEach((x) => mn(hz(x + tr), t, 3, 0.05, "triangle", 0.5));
        mn(hz(c[0] + tr - 24), t, 1.2, 0.12, "sine", 0.02);
      }
      if (s == 4) mn(hz(c[2] + tr - 24), t, 0.8, 0.07, "sine", 0.02);
      if (!(bar % 8 == 7 && s > 3) && Math.random() < (s % 2 ? 0.28 : 0.72)) {
        let x;
        if (s % 2 == 0 && Math.random() < 0.6) x = c[(Math.random() * 3) | 0] + 12;
        else {
          last = Math.max(0, Math.min(PE.length - 1, last + ((Math.random() * 5) | 0) - 2));
          x = PE[last];
        }
        mn(hz(x + tr), t, 0.9, 0.1, "sine", 0.005);
        mn(hz(x + tr + 12), t, 0.4, 0.03, "sine", 0.005);
      }
      if (Math.random() < 0.02)
        [0, 2, 4, 6].forEach((q, i) => mn(hz(PE[(last + q) % 10] + 12 + tr), t + i * 0.09, 0.5, 0.05, "sine", 0.005));
      step++;
      next += spb;
      if (step % 8 == 0) {
        bar++;
        if (bar % 4 == 0) {
          prog = (Math.random() * PR.length) | 0;
          if (bar % 16 == 0) tr = pk([0, 0, 2, -2, 5, -5, 3]);
        }
      }
    }
  }, 400);
}
