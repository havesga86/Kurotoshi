/* js/config.js — Constantes y datos del juego (etapas, especies, textos) */

const ST = ["Huevo", "Bebé", "Niño", "Joven", "Adulto"];

const TH = [20, 300, 900, 1800];

const SC = [0.55, 0.6, 0.75, 0.88, 1];

const KEY = "kurotoshi1";

const SP = [
  { name: "Pelusín", d: "gato‑nube", body: "#bfe3ff", sec: "#ffffff", shape: "round", ears: "pointy", tail: "fluffy", ex: "cheeks" },
  { name: "Gruñón", d: "osito‑dragón", body: "#ffb38a", sec: "#ffe0b0", shape: "wide", ears: "round", tail: "short", ex: "wings" },
  { name: "Burbi", d: "ranita‑burbuja", body: "#9be8b0", sec: "#d6ffe2", shape: "wide", ears: "none", tail: "none", ex: "spots" },
  { name: "Chispi", d: "zorrito eléctrico", body: "#ffd75e", sec: "#ff9b3d", shape: "tall", ears: "pointy", tail: "long", ex: "stripes" },
  { name: "Lunita", d: "conejo‑luna", body: "#e3d1ff", sec: "#b99cff", shape: "round", ears: "long", tail: "short", ex: "cheeks" },
  { name: "Trufi", d: "perrito‑hongo", body: "#d9a77b", sec: "#ff8a8a", shape: "round", ears: "round", tail: "short", ex: "spots" },
];

const EF = {
  food: ["🍎", "🍓", "🥕", "😋"],
  sweet: ["🍬", "🍭", "🍩"],
  bath: ["o", "o", "💦", "o", "✨"],
  clean: ["✨", "🧹", "💨"],
  sleep: ["💤", "🌙", "⭐"],
  teach: ["⭐", "📚", "💡"],
  med: ["💚", "✨", "💊"],
  pet: ["💖", "💗", "💕"],
  scold: ["💢", "💧"],
  praise: ["👏", "🌟", "🎉"],
};

const TP = [
  "🥚 Toca un huevo para elegirlo y espera a que nazca.",
  "🍎 Dale de comer cuando tenga hambre.",
  "💩 Si hace popó, ¡límpialo con la escoba! 🧹",
  "🛁 Báñalo, juega con él y mándalo a dormir 🌙",
  "📚 Enséñale trucos y corrígelo con cariño si hace travesuras.",
  "💖 Tócalo para consentirlo: ¡se pone feliz!",
];
