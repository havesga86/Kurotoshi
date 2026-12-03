/* js/utils.js — Utilidades generales y de color */

const $ = (s) => document.querySelector(s);

const cl = (v) => Math.max(0, Math.min(100, v));

const rn = (a, b) => a + Math.random() * (b - a);

const pk = (a) => a[Math.floor(Math.random() * a.length)];

function mx(a, b, t) {
  const f = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)),
    x = f(a),
    y = f(b);
  return (
    "#" +
    x
      .map((v, i) =>
        Math.round(v + (y[i] - v) * t)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

function pas(c) {
  let [r, g, b] = c.map((v) => v / 255),
    M = Math.max(r, g, b),
    m = Math.min(r, g, b),
    l = (M + m) / 2,
    s = M == m ? 0 : (M - m) / (1 - Math.abs(2 * l - 1)),
    h = 0;
  if (M != m) h = M == r ? ((g - b) / (M - m) + 6) % 6 : M == g ? (b - r) / (M - m) + 2 : (r - g) / (M - m) + 4;
  h *= 60;
  s = Math.max(0.5, Math.min(0.9, s * 1.15));
  l = Math.max(0.58, Math.min(0.8, l));
  const f = (n) => {
    const k = (n + h / 30) % 12,
      a = s * Math.min(l, 1 - l);
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return "#" + [f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, "0")).join("");
}

/* Evita reescribir el DOM cuando el HTML no cambió (menos trabajo de layout y animaciones que no se reinician) */
function cachedHTML(el) {
  const d = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
  let last = "";
  Object.defineProperty(el, "innerHTML", {
    get() {
      return d.get.call(this);
    },
    set(v) {
      if (v === last && this.firstChild) return;
      last = v;
      d.set.call(this, v);
    },
  });
}
