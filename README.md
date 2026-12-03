<p align="center">
  <img src="assets/logo.svg" alt="Kurotoshi" width="520">
</p>

<p align="center">
  <b>Cría, cuida y juega con tu mascota de fantasía.</b><br>
  Un juego tierno de mascotas virtuales para niños de 5 a 10 años.
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-vanilla-ff7aa8">
  <img alt="Sin dependencias" src="https://img.shields.io/badge/runtime-sin%20dependencias-4cc9a0">
  <img alt="Android" src="https://img.shields.io/badge/Android-Capacitor-4aa8ff">
  <img alt="Código" src="https://img.shields.io/badge/c%C3%B3digo-GPL--3.0-blue">
  <img alt="Arte" src="https://img.shields.io/badge/arte-CC%20BY--NC--ND-lightgrey">
  <img alt="Estado" src="https://img.shields.io/badge/estado-prototipo%20v0.4-ffa23a">
</p>

---

## ✨ ¿Qué es Kurotoshi?

Eliges un huevo, esperas a que nazca y conviertes a tu **kurotoshi** en un compañero feliz: darle de comer, jugar, bañarlo, limpiarle la popó, enseñarle trucos y mandarlo a dormir. Crece en tiempo real (acelerado), cambia de ánimo y tiene una **personalidad secreta** que se descubre cuidándolo. También puedes **dibujar tu propio kurotoshi**, tomarle una foto y el juego lo convierte en mascota, todo dentro del dispositivo.

## 🎮 Características

| | |
|---|---|
| 🥚 **Huevo y crecimiento** | Huevo con tambaleo, grietas y luz → bebé → niño → joven → adulto, con accesorios por etapa. |
| 💗 **Cuidados** | Hambre, popó, baño, sueño, enfermedad, travesuras, ánimo y salud. Solo anillos de colores arriba: toca uno y aparece un texto breve que se va solo. Al tocar el nombre del kuro (o la barra de crecimiento) se ve su edad en días kuro y los trucos que aprendió. |
| 😊 **Expresiones** | Feliz, triste, dormido, enfermo, aguantando, aliviado, apenado y travieso, cada uno con su animación. |
| 🎨 **Dibuja tu Kurotoshi** | Análisis de imagen local, sin IA externa: colores, forma, orejas, cola y rasgos. La foto no sale del dispositivo. |
| 🎮 **Minijuegos** | Atrapa estrellas (el kuro se mueve con tu dedo), Los vasitos (con mezcla animada) y Canta conmigo (el kuro canta la melodía que repites). |
| 🔊 **Sonido** | Voces tiernas sintetizadas que cambian con la edad y música de fondo generativa que casi no se repite. |
| 🌿 **Mundo vivo** | Fondo suave de puntitos de colores que suben, día y noche, paralaje, pasto que se mece y elementos tocables. |
| 📱🖥️ **Adaptable** | Móvil, tablet y PC, en vertical y horizontal. Todo cabe en pantalla sin desplazarse; en pantallas anchas el escenario queda a la izquierda y los controles a la derecha. |
| 🪦 **Despedida amable** | Una lápida con su nombre y su imagen, y un mensaje que no culpa al niño. |
| 🔋 **Ahorro de energía** | Se pausan animaciones y música cuando la app no se ve; el fondo y los detalles se calman tras 90 s sin tocar o con batería baja (≤ 20 %). |
| 🔔 **Avisos** | Notificaciones suaves que dicen la causa, sin presionar. |

## 🚀 Jugar

- **En línea:** sube el repositorio y activa GitHub Pages (**Settings → Pages → Source: GitHub Actions**). Cada `push` a `main` publica el juego.
- **En local:** abre `index.html` o ejecuta `npm run serve`.
- **Un solo archivo:** `npm run build:single` genera `dist/kurotoshi.html`, listo para compartir.

## 📱 APK de Android

Requisitos: Node.js 18+, Android Studio y JDK 17.

```bash
npm install
npm run android:add     # solo la primera vez
npm run android:sync    # cada vez que cambies el juego
npm run android:open    # Android Studio → Build > Build APK(s)
```

## 🗂️ Estructura

```
index.html            Estructura de la página
css/styles.css        Estilos y animaciones
js/                   Código del juego, un archivo por responsabilidad
  config.js           Constantes y datos (etapas, especies, textos)
  utils.js            Utilidades y color
  state.js            Estado de la partida, guardado y mensajes
  sim.js              Simulación y estados de ánimo
  audio.js            Efectos, voces y música generativa
  art.js              Personajes, huevo y escena en SVG
  scan.js             Reconocimiento local del dibujo
  ui.js               Interfaz, acciones, limpieza y pistas de los anillos
  games.js            Minijuegos
  power.js            Ahorro de energía
  main.js             Arranque y eventos
assets/               Logo (SVG y PNG)
LICENSE               Licencia del código (GPL-3.0)
LICENSE-ASSETS.md     Licencia del arte y los textos (CC BY-NC-ND 4.0)
tools/build-single.js Une todo en un solo HTML
tests/smoke.js        Prueba automática de humo
docs/                 Arquitectura y reglas del juego
```

Los archivos JS son scripts clásicos que comparten el mismo ámbito global y se cargan **en el orden** de `index.html`; `main.js` va siempre al final.

## 🧪 Desarrollo

```bash
npm install
npm test        # construye dist/ y ejecuta la prueba de humo en un DOM simulado
npm run lint    # revisa errores con ESLint
npm run format  # formatea con Prettier
```

Para depurar rápido, en la consola del navegador: `G.age=290` (crece), `G.dig=4` (popó), `G.mis=30` (travesura), `G.hea=0` (lápida).
Más detalles en [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md) y [`AGENTS.md`](AGENTS.md).

## ⚠️ Limitaciones conocidas
- Es un prototipo: las pruebas automáticas cubren la lógica, pero falta probar a fondo el aspecto y el audio en distintos dispositivos.
- El reconocimiento del dibujo es heurístico y funciona mejor con trazos de color sobre hoja blanca y buena luz.
- Las voces y la música son sintetizadas; para un resultado profesional conviene grabarlas.
- Las notificaciones web solo llegan con la pestaña abierta; en el APK se necesita `@capacitor/local-notifications`.

## 🗺️ Hoja de ruta
- [ ] Más minijuegos y dificultad que se adapte al niño
- [ ] Notificaciones locales en Android
- [ ] Monedas, tienda (comida, juguetes, ropa), álbum y logros
- [ ] Modo para padres (límite de tiempo, resumen amable)
- [ ] Exportar/importar partida y varias mascotas
- [ ] Accesibilidad: texto grande, alto contraste
- [ ] Arte ilustrado por partes y audio grabado
- [ ] Versión iOS

## 🎨 Créditos
- Logo y arte: diseño original de Kurotoshi. Tipografía [Fredoka](https://fonts.google.com/specimen/Fredoka) (SIL Open Font License).

## 💖 Dedicatoria
Kurotoshi está inspirado por y dedicado a **Gaby Vesga**. 💖 Toca el logo dentro del juego para leer su dedicatoria.

## 📄 Licencia
| Parte | Licencia |
|---|---|
| **Código** (`index.html`, `css/`, `js/`, `tools/`, `tests/`) | [GPL‑3.0](LICENSE) |
| **Logo, personajes, textos y dedicatoria** | [CC BY‑NC‑ND 4.0](LICENSE-ASSETS.md) |
| **Nombre «Kurotoshi» y su logo como marca** | Todos los derechos reservados |

© 2026 havesga86.
