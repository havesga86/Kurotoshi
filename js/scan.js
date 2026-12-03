/* js/scan.js — Reconocimiento local del dibujo del niño (sin IA) */

function shrink(f) {
  return new Promise((ok, ko) => {
    const im = new Image();
    im.onload = () => {
      const s = Math.min(1, 768 / Math.max(im.width, im.height)),
        c = document.createElement("canvas");
      c.width = im.width * s;
      c.height = im.height * s;
      const x = c.getContext("2d");
      x.drawImage(im, 0, 0, c.width, c.height);
      const d = x.getImageData(c.width * 0.3, c.height * 0.3, c.width * 0.4, c.height * 0.4).data;
      let r = 0,
        g = 0,
        b = 0,
        n = 0;
      for (let i = 0; i < d.length; i += 16) {
        r += d[i];
        g += d[i + 1];
        b += d[i + 2];
        n++;
      }
      c.toBlob(
        (bl) =>
          ok({
            blob: bl,
            url: c.toDataURL("image/jpeg", 0.6),
            avg:
              "#" +
              [r, g, b]
                .map((v) =>
                  Math.round(v / n)
                    .toString(16)
                    .padStart(2, "0"),
                )
                .join(""),
          }),
        "image/jpeg",
        0.85,
      );
    };
    im.onerror = ko;
    im.src = URL.createObjectURL(f);
  });
}

async function scan(url) {
  const im = await new Promise((o, k) => {
      const i = new Image();
      i.onload = () => o(i);
      i.onerror = k;
      i.src = url;
    }),
    W = 80,
    H = Math.max(30, Math.round((80 * im.height) / im.width)),
    cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const cx = cv.getContext("2d", { willReadFrequently: true });
  cx.drawImage(im, 0, 0, W, H);
  const d = cx.getImageData(0, 0, W, H).data,
    px = (i, j) => {
      const k = (j * W + i) * 4;
      return [d[k], d[k + 1], d[k + 2]];
    };
  const bd = [];
  for (let i = 0; i < W; i++) bd.push(px(i, 0), px(i, H - 1));
  for (let j = 0; j < H; j++) bd.push(px(0, j), px(W - 1, j));
  const md = (a) => a.slice().sort((p, q) => p - q)[a.length >> 1],
    bg = [0, 1, 2].map((k) => md(bd.map((p) => p[k]))),
    ds = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const mk = new Uint8Array(W * H);
  let n = 0;
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++)
      if (ds(px(i, j), bg) > 50) {
        mk[j * W + i] = 1;
        n++;
      }
  if (n < W * H * 0.02 || n > W * H * 0.9) return null;
  const rw = [],
    lx = [],
    rx = [];
  for (let j = 0; j < H; j++) {
    let a = -1,
      b = -1;
    for (let i = 0; i < W; i++)
      if (mk[j * W + i]) {
        if (a < 0) a = i;
        b = i;
      }
    lx[j] = a;
    rx[j] = b;
    rw[j] = a < 0 ? 0 : b - a + 1;
  }
  const rows = rw.map((w, j) => (w > 2 ? j : -1)).filter((j) => j >= 0),
    y0 = rows[0],
    bh = rows[rows.length - 1] - y0 + 1,
    mxw = Math.max(...rw),
    bw = Math.max(...rows.map((j) => rx[j])) - Math.min(...rows.map((j) => lx[j])) + 1;
  const hr = rows.find((j) => rw[j] >= 0.6 * mxw),
    lr = [...rows].reverse().find((j) => rw[j] >= 0.6 * mxw),
    bodyH = Math.max(1, lr - hr + 1),
    sh = mxw / bodyH > 1.25 ? "wide" : mxw / bodyH < 0.8 ? "tall" : "round";
  const run = (j) => {
    let r = 0,
      g = 9;
    for (let i = 0; i < W; i++) {
      if (mk[j * W + i]) {
        if (g > 1) r++;
        g = 0;
      } else g++;
    }
    return r;
  };
  const ah = hr - y0;
  let ears = "none",
    ex = "cheeks";
  if (ah > 0.06 * bh) {
    const r = run(y0 + ((ah * 0.5) | 0));
    if (r >= 2) {
      if (ah > 0.3 * bh) ears = "long";
      else {
        const wt = rw[y0 + ((ah * 0.2) | 0)] || 1,
          wb = rw[y0 + ((ah * 0.85) | 0)] || 1;
        ears = wt / wb < 0.6 ? "pointy" : "round";
      }
    } else if (r == 1 && ah > 0.1 * bh) ex = "antenna";
  }
  const lo = rows.filter((j) => j >= hr && j <= lr),
    med = (a) => a.slice().sort((p, q) => p - q)[a.length >> 1],
    cm = med(lo.map((j) => lx[j])),
    cM = med(lo.map((j) => rx[j])),
    low = lo.filter((j) => j > (hr + lr) / 2);
  let tail = "none";
  if (low.length) {
    const e = Math.max(cm - Math.min(...low.map((j) => lx[j])), Math.max(...low.map((j) => rx[j])) - cM) / bw;
    tail = e > 0.22 ? "long" : e > 0.11 ? "fluffy" : e > 0.05 ? "short" : "none";
  }
  const pts = [];
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++)
      if (mk[j * W + i]) {
        const p = px(i, j),
          a = Math.max(...p),
          b = Math.min(...p);
        if (a > 110 && (a - b > 35 || b > 170)) pts.push([p, j * W + i]);
      }
  let body, sec;
  if (pts.length < 20) {
    const q = pk(SP);
    body = q.body;
    sec = q.sec;
  } else {
    let cs = [pts[0][0], pts[pts.length >> 1][0], pts[pts.length - 1][0]],
      lb = [];
    for (let it = 0; it < 6; it++) {
      const s = cs.map(() => [0, 0, 0, 0]);
      pts.forEach(([p], q) => {
        let b = 0,
          bdd = 1e9;
        cs.forEach((c, k) => {
          const v = ds(p, c);
          if (v < bdd) {
            bdd = v;
            b = k;
          }
        });
        lb[q] = b;
        s[b][0] += p[0];
        s[b][1] += p[1];
        s[b][2] += p[2];
        s[b][3]++;
      });
      cs = s.map((v, k) => (v[3] ? [v[0] / v[3], v[1] / v[3], v[2] / v[3]] : cs[k]));
    }
    const cnt = [0, 0, 0];
    lb.forEach((k) => cnt[k]++);
    const bi = cnt.indexOf(Math.max(...cnt)),
      B = cs[bi],
      sk = [0, 1, 2].filter((k) => k != bi && cnt[k] > 0).sort((a, b) => ds(cs[b], B) - ds(cs[a], B))[0];
    body = pas(B);
    sec = sk == null ? mx(body, "#ffffff", 0.55) : pas(cs[sk]);
    if (sk != null) {
      const f2 = cnt[sk] / pts.length,
        sm = new Uint8Array(W * H);
      pts.forEach(([p, ix], q) => {
        if (lb[q] == sk) sm[ix] = 1;
      });
      let cc = 0;
      const seen = new Uint8Array(W * H);
      for (let s0 = 0; s0 < W * H; s0++)
        if (sm[s0] && !seen[s0]) {
          const st = [s0];
          let sz = 0;
          seen[s0] = 1;
          while (st.length) {
            const v = st.pop();
            sz++;
            [v - 1, v + 1, v - W, v + W].forEach((u) => {
              if (u >= 0 && u < W * H && sm[u] && !seen[u]) {
                seen[u] = 1;
                st.push(u);
              }
            });
          }
          if (sz >= 6) cc++;
        }
      if (f2 > 0.05 && ex != "antenna") ex = cc >= 3 ? "spots" : f2 > 0.12 ? "stripes" : "cheeks";
    }
    if (body == sec) sec = mx(body, "#ffffff", 0.55);
  }
  const name = (
    pk(["Mo", "Pi", "Ku", "Lu", "Bu", "Chi", "Ta", "Fu", "Nu", "Bo", "Mi", "Zu"]) +
    pk(["mi", "pu", "ko", "ni", "lo", "ta", "bi"]) +
    pk(["", "", "n", "to"])
  ).slice(0, 10);
  return {
    name,
    body,
    sec,
    shape: sh,
    ears,
    tail,
    ex,
    desc:
      "Nació de tu dibujo con " +
      { long: "orejas largas", pointy: "orejitas puntiagudas", round: "orejas redonditas", none: "una carita muy tierna" }[ears] +
      (tail != "none" ? " y colita" : "") +
      ". ¡Es único!",
  };
}
