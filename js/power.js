/* js/power.js — Ahorro de energía: pausa cuando la app no se ve, modo calmado por inactividad o batería baja */

const PW = { low: false, last: Date.now() };

function setPower() {
  const root = document.documentElement;
  root.classList.toggle("bg-off", !!document.hidden);
  root.classList.toggle("eco", PW.low || Date.now() - PW.last > 90000);
  try {
    if (AC) {
      if (document.hidden) AC.suspend();
      else if (!window.MUTE) AC.resume();
    }
  } catch (e) {}
}

function initPower() {
  const touch = () => {
    PW.last = Date.now();
    if (document.documentElement.classList.contains("eco")) setPower();
  };
  ["pointerdown", "keydown"].forEach((ev) => addEventListener(ev, touch, { passive: true }));
  document.addEventListener("visibilitychange", setPower);
  setInterval(setPower, 5000);
  if (navigator.connection && navigator.connection.saveData) PW.low = true;
  if (navigator.getBattery)
    navigator
      .getBattery()
      .then((b) => {
        const f = () => {
          PW.low = (!b.charging && b.level <= 0.2) || !!(navigator.connection && navigator.connection.saveData);
          setPower();
        };
        b.addEventListener("levelchange", f);
        b.addEventListener("chargingchange", f);
        f();
      })
      .catch(() => {});
  setPower();
}
