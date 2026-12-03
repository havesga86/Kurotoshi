/* js/art.js — Dibujo SVG de los kurotoshis, el huevo y la escena */

function scene(mv) {
  if (G.dead) return grave();
  const h = new Date().getHours(),
    n = G.asleep || h < 6 || h >= 19;
  return (
    `<div class="sky ${n ? "n" : ""}"><i class="sun">${n ? "🌙" : "☀️"}</i><i class="cl c1">☁️</i>${n ? '<i class="st s1">✨</i><i class="st s2">⭐</i><i class="st s3">✨</i>' : ""}</div><div class="hill"></div><div class="grass"></div>${tufts()}${n ? '<i class="ff f1"></i><i class="ff f2"></i>' : '<i class="bf b1">🦋</i>'}<div class="shd" style="--w:${shw()}px"></div>` +
    (G.stage == 0 ? eggArt(G.p) : art(G.p, eat > 0 ? "eat" : mv, SC[G.stage]))
  );
}

function acc(sc, t, cy, rx, ry) {
  const L = 'stroke="rgba(70,30,90,.4)" stroke-width="2"';
  if (sc < 0.7)
    return `<g class="ant"><path d="M100 ${t + 4} q-2 -14 0 -20" stroke="#4caf50" stroke-width="3" fill="none"/><ellipse cx="93" cy="${t - 18}" rx="8" ry="5" fill="#6fd36b" transform="rotate(-30 93 ${t - 18})"/><ellipse cx="108" cy="${t - 20}" rx="8" ry="5" fill="#6fd36b" transform="rotate(30 108 ${t - 20})"/></g>`;
  if (sc < 0.8)
    return `<g transform="translate(72 ${t + 10})"><path d="M0 0 l-15 -10 v20Z M0 0 l15 -10 v20Z" fill="#ff5c8a" ${L}/><circle r="4.5" fill="#ff9ec0"/></g>`;
  if (sc < 0.95)
    return `<path d="M${100 - rx * 0.6} ${cy + ry * 0.5} Q100 ${cy + ry * 0.95} ${100 + rx * 0.6} ${cy + ry * 0.5} l-2 11 Q100 ${cy + ry * 1.1} ${100 - rx * 0.6 + 2} ${cy + ry * 0.5 + 11}Z" fill="#5b9bff" ${L}/><path d="M${100 + rx * 0.35} ${cy + ry * 0.78} l8 20 l10 -4 l-4 -18Z" fill="#4a85e8" ${L}/>`;
  return `<path d="M82 ${t + 3} l3 -17 l9 11 l6 -16 l6 16 l9 -11 l3 17Z" fill="#ffd34e" ${L}/><circle cx="100" cy="${t - 6}" r="3" fill="#ff5c8a"/>`;
}

function art(p, m, sc) {
  const u = "g" + (window.U = (window.U || 0) + 1),
    B = p.body,
    S = p.sec,
    D = "#3a2350",
    PK = "#ffb3c9",
    LT = mx(B, "#ffffff", 0.55),
    DK = mx(B, "#3a1d5a", 0.32),
    FT = mx(B, "#3a1d5a", 0.15),
    I = mx(B, "#2a1a4a", 0.5),
    [sx, sy] = { round: [1, 1], tall: [0.88, 1.1], wide: [1.12, 0.88] }[p.shape] || [1, 1],
    t = 186 - 136 * sy,
    rx = 62 * sx,
    ry = 68 * sy,
    fy = t + 72 * sy,
    ey = fy - 4,
    ex = 26 * sx;
  const M = (c, s) => `<g class="${c}">${s}</g><g transform="matrix(-1 0 0 1 200 0)"><g class="${c}">${s}</g></g>`;
  const bodyP = "M100 50 C138 50 162 80 162 120 C162 160 136 186 100 186 C64 186 38 160 38 120 C38 80 62 50 100 50Z",
    bt = `translate(100 186) scale(${sx} ${sy}) translate(-100 -186)`;
  const EA =
    {
      pointy: `<path d="M48 ${t + 46} C40 ${t + 6} 50 ${t - 24} 62 ${t - 30} C80 ${t - 18} 94 ${t - 2} 100 ${t + 14}Z" fill="${B}"/><path d="M58 ${t + 34} C54 ${t + 8} 58 ${t - 10} 64 ${t - 16} C74 ${t - 6} 82 ${t + 6} 86 ${t + 16}Z" fill="${PK}"/>`,
      round: `<circle cx="60" cy="${t + 22}" r="22" fill="${B}"/><circle cx="60" cy="${t + 23}" r="12" fill="${PK}"/>`,
      long: `<g transform="rotate(-8 80 ${t + 20})"><path d="M70 ${t + 30} C58 ${t - 10} 62 ${t - 46} 78 ${t - 52} C92 ${t - 44} 94 ${t - 6} 92 ${t + 22}Z" fill="${B}"/><path d="M76 ${t + 16} C70 ${t - 8} 72 ${t - 30} 79 ${t - 36} C86 ${t - 28} 86 ${t - 6} 85 ${t + 12}Z" fill="${PK}"/></g>`,
      horns: `<path d="M66 ${t + 26} C54 ${t - 2} 58 ${t - 22} 72 ${t - 30} C78 ${t - 12} 88 ${t} 92 ${t + 14}Z" fill="${S}"/>`,
    }[p.ears] || "";
  let s = "";
  if (p.ex == "wings")
    s += M("wg", `<ellipse cx="${100 - rx - 6}" cy="104" rx="20" ry="32" fill="${S}" transform="rotate(25 ${100 - rx} 104)"/>`);
  const tx = 100 + rx * 0.92;
  if (p.tail == "fluffy") s += `<g class="tl"><circle cx="${tx}" cy="158" r="22" fill="${S}"/></g>`;
  if (p.tail == "short") s += `<g class="tl"><circle cx="${tx}" cy="160" r="13" fill="${S}"/></g>`;
  if (p.tail == "long")
    s += `<g class="tl"><path d="M${tx - 8} 164 Q${tx + 40} 168 ${tx + 30} 118" fill="none" stroke="${S}" stroke-width="15" stroke-linecap="round"/></g>`;
  if (EA) s += M("eL", EA);
  s += `<ellipse cx="76" cy="182" rx="20" ry="11" fill="${FT}"/><ellipse cx="124" cy="182" rx="20" ry="11" fill="${FT}"/><path d="${bodyP}" transform="${bt}" fill="url(#${u}g)"/>`;
  s += M("eL", `<ellipse cx="${100 - rx + 2}" cy="140" rx="13" ry="16" fill="${B}"/>`);
  s +=
    p.ex == "antenna"
      ? `<g class="ant"><path d="M100 ${t + 6} Q94 ${t - 16} 106 ${t - 24}" stroke="${S}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="106" cy="${t - 26}" r="8" fill="${S}"/></g>`
      : `<path d="M94 ${t + 8} C88 ${t - 8} 104 ${t - 16} 112 ${t - 8} C104 ${t - 6} 104 ${t} 106 ${t + 8}Z" fill="${B}"/>`;
  let d = `<ellipse cx="100" cy="${186 - 28 * sy}" rx="${30 * sx}" ry="${22 * sy}" fill="${S}" opacity=".6"/><ellipse cx="${100 - rx * 0.45}" cy="${t + 24}" rx="14" ry="7" fill="#fff" opacity=".65" transform="rotate(-28 ${100 - rx * 0.45} ${t + 24})"/>`;
  if (p.ex == "spots")
    d += `<circle cx="${100 - rx * 0.5}" cy="${t + 30}" r="8" fill="${S}" opacity=".8"/><circle cx="${100 + rx * 0.55}" cy="${t + 42}" r="10" fill="${S}" opacity=".8"/><circle cx="${100 + rx * 0.25}" cy="${t + 18}" r="5" fill="${S}" opacity=".8"/>`;
  if (p.ex == "stripes")
    d += [-1, 0, 1]
      .map((i) => `<path d="M${100 + i * 18 - 4} ${t + 6} q5 12 0 24" stroke="${S}" stroke-width="7" fill="none" stroke-linecap="round"/>`)
      .join("");
  if (m == "sick") d += `<path d="${bodyP}" transform="${bt}" fill="#7bd36b" opacity=".3"/>`;
  d += `<ellipse cx="${100 - ex - 10}" cy="${fy + 14}" rx="12" ry="7" fill="#ff7aa8" opacity="${p.ex == "cheeks" ? 0.75 : 0.45}"/><ellipse cx="${100 + ex + 10}" cy="${fy + 14}" rx="12" ry="7" fill="#ff7aa8" opacity="${p.ex == "cheeks" ? 0.75 : 0.45}"/>`;
  const E = (x) =>
      `<ellipse cx="${x}" cy="${ey}" rx="12" ry="14" fill="${D}"/><ellipse cx="${x}" cy="${ey + 1}" rx="9" ry="11" fill="${I}"/><ellipse cx="${x}" cy="${ey + 2}" rx="5" ry="7" fill="${D}"/><circle cx="${x - 4}" cy="${ey - 6}" r="5" fill="#fff"/><circle cx="${x + 4}" cy="${ey + 5}" r="2.4" fill="#fff"/>`,
    A = (x, k) =>
      `<path d="M${x - 11} ${ey + 5} Q${x} ${ey + k} ${x + 11} ${ey + 5}" stroke="${D}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  let e = `<g class="eyes">${E(100 - ex)}${E(100 + ex)}</g>`,
    mo = `<path d="M100 ${fy + 11} v3 M100 ${fy + 14} q-6 7 -13 2 M100 ${fy + 14} q6 7 13 2" stroke="${D}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
  if (m == "sleep") {
    e = A(100 - ex, 13) + A(100 + ex, 13);
    mo = `<ellipse cx="100" cy="${fy + 17}" rx="3" ry="4" fill="${D}" opacity=".7"/>`;
  } else if (m == "happy") {
    e = A(100 - ex, -14) + A(100 + ex, -14) + `<path d="M${100 + ex + 14} ${ey - 16} l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z" fill="#fff"/>`;
    mo = `<path d="M90 ${fy + 12} Q100 ${fy + 36} 110 ${fy + 12}Z" fill="#b8324f" stroke="${D}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="100" cy="${fy + 26}" rx="6" ry="4" fill="#ff8aa8"/>`;
  } else if (m == "eat")
    mo = `<ellipse class="ch" cx="100" cy="${fy + 20}" rx="10" ry="8" fill="#b8324f" stroke="${D}" stroke-width="2.5"/>`;
  else if (m == "sad") {
    e += `<path d="M${100 - ex - 14} ${ey - 20} L${100 - ex + 10} ${ey - 14} M${100 + ex + 14} ${ey - 20} L${100 + ex - 10} ${ey - 14}" stroke="${D}" stroke-width="3" stroke-linecap="round"/><path d="M${100 - ex + 6} ${ey + 16} q-5 9 0 11 q5 -2 0 -11" fill="#7ad1ff"/>`;
    mo = `<path d="M91 ${fy + 22} q9 -9 18 0" stroke="${D}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  } else if (m == "sick") {
    e = [100 - ex, 100 + ex]
      .map((x) => `<path d="M${x - 9} ${ey - 9} l18 18 m0 -18 l-18 18" stroke="${D}" stroke-width="4.5" stroke-linecap="round"/>`)
      .join("");
    mo = `<path d="M88 ${fy + 18} q6 -6 12 0 t12 0" stroke="${D}" stroke-width="3" fill="none"/>`;
  }
  if (m == "strain") {
    e = `<path d='M${100 - ex - 9} ${ey - 8} L${100 - ex + 7} ${ey} L${100 - ex - 9} ${ey + 8}M${100 + ex + 9} ${ey - 8} L${100 + ex - 7} ${ey} L${100 + ex + 9} ${ey + 8}' stroke='${D}' stroke-width='4.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/><path d='M${100 - ex - 18} ${ey - 12} q-5 9 0 11 q5 -2 0 -11' fill='#7ad1ff'/>`;
    mo = `<path d='M86 ${fy + 20} q4 -5 7 0 t7 0 t7 0 t7 0' stroke='${D}' stroke-width='3' fill='none' stroke-linecap='round'/>`;
  } else if (m == "relief") {
    e = A(100 - ex, -12) + A(100 + ex, -12);
    mo = `<ellipse cx='100' cy='${fy + 19}' rx='7' ry='5.5' fill='#b8324f' stroke='${D}' stroke-width='2.2'/>`;
  } else if (m == "shy") {
    e = `<g transform='translate(0 4)'>${E(100 - ex)}${E(100 + ex)}</g><path d='M${100 - ex - 14} ${ey - 16} L${100 - ex + 10} ${ey - 11} M${100 + ex + 14} ${ey - 16} L${100 + ex - 10} ${ey - 11}' stroke='${D}' stroke-width='3' stroke-linecap='round'/><ellipse cx='${100 - ex - 10}' cy='${fy + 14}' rx='14' ry='9' fill='#ff5c8a' opacity='.6'/><ellipse cx='${100 + ex + 10}' cy='${fy + 14}' rx='14' ry='9' fill='#ff5c8a' opacity='.6'/><path d='M${100 + ex + 18} ${ey - 10} q-5 9 0 11 q5 -2 0 -11' fill='#7ad1ff'/>`;
    mo = `<path d='M93 ${fy + 19} q7 -6 14 0' stroke='${D}' stroke-width='3' fill='none' stroke-linecap='round'/>`;
  } else if (m == "crazy") {
    e = `<ellipse cx='${100 - ex}' cy='${ey}' rx='13' ry='15' fill='#fff' stroke='${D}' stroke-width='3'/><ellipse cx='${100 + ex}' cy='${ey - 2}' rx='13' ry='15' fill='#fff' stroke='${D}' stroke-width='3'/><circle class='eyes' cx='${100 - ex + 4}' cy='${ey + 3}' r='5' fill='${D}'/><circle class='eyes' cx='${100 + ex - 4}' cy='${ey - 6}' r='5' fill='${D}'/>`;
    mo = `<path d='M86 ${fy + 12} Q100 ${fy + 38} 114 ${fy + 12}Z' fill='#b8324f' stroke='${D}' stroke-width='2.5' stroke-linejoin='round'/><path d='M96 ${fy + 22} q4 14 12 6 q0 -8 -4 -8Z' fill='#ff8aa8'/>`;
  }
  const nose = `<ellipse cx="100" cy="${fy + 8}" rx="4.5" ry="3.2" fill="#d9627f"/>`;
  return `<svg class="pet m-${m}" viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet"><defs><radialGradient id="${u}g" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${LT}"/><stop offset=".45" stop-color="${B}"/><stop offset="1" stop-color="${DK}"/></radialGradient></defs><g transform="translate(100 190) scale(${sc}) translate(-100 -190)"><g class="br">${outline(s)}${s}${d}${nose}${e}${mo}${acc(sc, t, 132, rx, ry)}</g></g></svg>`;
}

function grave() {
  const nm = G.name.replace(/</g, "&lt;");
  return `<div class='sky n'><i class='st s1'>✨</i><i class='st s2'>⭐</i><i class='st s3'>✨</i><i class='sun'>🌙</i></div><div class='hill'></div><div class='grass'></div>${tufts()}<div class='stone'><div class='carved'>${art({ ...G.p, body: "#b3b7c4", sec: "#d4d7e0" }, "sleep", 0.7)}</div><div class='gn'>${nm}</div><div class='gd'>${(G.age / 300).toFixed(1)} días kuro</div><div class='rip'>Descansa en paz</div></div><i class='ff f1'></i><i class='ff f2'></i>`;
}

function eggArt(p) {
  const u = "g" + (window.U = (window.U || 0) + 1),
    ph = G ? Math.min(3, (G.age / 5) | 0) : 0,
    C = ["M70 80 l10 12 -8 10 12 10", "M126 70 l-8 14 10 8 -6 12", "M96 150 l8 -12 10 10 -6 10"].slice(0, ph);
  return `<svg class='pet eg e${ph}' viewBox='0 0 200 200' preserveAspectRatio='xMidYMax meet'><defs><radialGradient id='${u}' cx='.35' cy='.28' r='.85'><stop offset='0' stop-color='#fff'/><stop offset='.55' stop-color='#fff6e6'/><stop offset='1' stop-color='${mx(p.body, "#8a6a5a", 0.25)}'/></radialGradient><radialGradient id='${u}l'><stop offset='0' stop-color='#fff7a0'/><stop offset='1' stop-color='#ffd34e' stop-opacity='0'/></radialGradient></defs>${ph ? `<ellipse class='gl' cx='100' cy='120' rx='${70 + ph * 12}' ry='${84 + ph * 12}' fill='url(#${u}l)'/>` : ""}<g class='br'><ellipse cx='100' cy='122' rx='54' ry='68' fill='url(#${u})' stroke='rgba(70,30,90,.4)' stroke-width='2.6'/><circle cx='78' cy='96' r='10' fill='${p.body}' opacity='.85'/><circle cx='118' cy='128' r='13' fill='${p.sec}' opacity='.85'/><circle cx='86' cy='156' r='8' fill='${p.body}' opacity='.85'/><ellipse cx='78' cy='70' rx='10' ry='16' fill='#fff' opacity='.7' transform='rotate(25 78 70)'/>${C.map((c) => `<path d='${c}' stroke='#fff3a0' stroke-width='9' fill='none' stroke-linecap='round' stroke-linejoin='round'/><path d='${c}' stroke='#5a3a2a' stroke-width='3' fill='none' stroke-linecap='round' stroke-linejoin='round'/>`).join("")}</g></svg>`;
}

function shw() {
  const st = $("#stage"),
    s = Math.min(st.clientWidth || 416, (st.clientHeight || 300) - 30) / 200;
  st.style.setProperty("--sb", 21 + 10 * s + "px");
  st.style.setProperty("--sw", (st.clientWidth || 416) + "px");
  st.style.setProperty("--k", Math.min(1.7, Math.max(1, Math.min((st.clientWidth || 416) / 416, (st.clientHeight || 300) / 300))));
  if (G.stage == 0) return Math.round(89 * s);
  const sx = { round: 1, tall: 0.88, wide: 1.12 }[G.p.shape] || 1;
  return Math.round(105 * sx * SC[G.stage] * s);
}

function tufts() {
  let s = "";
  for (let i = 0; i < 16; i++) {
    const x = 2 + i * 6.3 + ((i * 7) % 5) - 2,
      h = 9 + ((i * 5) % 9),
      c = ["#4fb85a", "#3fa84e", "#62cf6e"][i % 3];
    s += `<i class='tf' style='left:${x}%;height:${h}px;background:${c};animation-duration:${3 + (i % 4) * 0.6}s;animation-delay:${-((i * 0.7) % 4)}s'></i>`;
  }
  [
    [6, "#ff8aa8", 20],
    [13, "#fff", 17],
    [24, "#ffd45e", 15],
    [75, "#fff", 16],
    [85, "#ffd45e", 22],
    [93, "#ff9ed8", 18],
  ].forEach(([x, c, h], i) => {
    s += `<i class='fl' style='left:${x}%;height:${h}px;--c:${c};animation-duration:${3.4 + i * 0.5}s;animation-delay:${-i * 0.9}s'></i>`;
  });
  return s;
}

/* Contorno unido de la silueta: se dibuja primero toda la figura en oscuro con trazo grueso y luego encima el relleno.
   Es mucho más ligero que un filtro SVG (feMorphology), que se re-calculaba en cada cuadro de la animación. */
function outline(str) {
  const OL = "#4a2a63";
  return str
    .replace(/stroke="[^"]*" stroke-width="15"/g, `stroke="${OL}" stroke-width="21.4"`)
    .replace(/fill="(?!none)[^"]*"/g, `fill="${OL}" stroke="${OL}" stroke-width="6.4" stroke-linejoin="round"`);
}
