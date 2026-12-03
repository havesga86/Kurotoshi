# AGENTS.md – Contexto para agentes (Kurotoshi)

## Qué es
Juego tipo tamagotchi para niños de 5–10 años. HTML + CSS + JS vanilla, **sin build ni dependencias de ejecución**. Idioma de la interfaz: **español**. Tono: tierno, colorido, sin presionar ni culpar al niño.

## Reglas de producto (no romper)
- Estadísticas internas y personalidad (`G.tr`) **no se muestran como números**: solo ánimo y anillos/palabras de hambre, salud, limpieza y energía.
- El crecimiento es acelerado; el progreso continúa si se cierra la pestaña (tope ~15 min) y la salud no cae bajo un mínimo en ese catch-up.
- Mensajes de pérdida: sin culpar al niño, breves, invitando a empezar de nuevo.
- Reconocimiento del dibujo **local** (sin IA obligatoria; si se añade una IA gratuita, solo como mejora opcional). Las fotos no se envían a ningún servidor.
- Público infantil: sin anuncios, chats ni enlaces externos; cuidar la privacidad.
- Usar solo emojis de amplio soporte (evitar los muy recientes: p. ej. 🫧 se ve como cuadro vacío en algunos dispositivos).

## Estructura
`index.html` (markup) · `css/styles.css` · `js/*.js` · `assets/` · `tools/build-single.js` · `tests/smoke.js` · `docs/`.
Los JS son **scripts clásicos con ámbito global compartido**; el orden de carga está en `index.html` (config → utils → state → sim → audio → art → scan → ui → games → main). `main.js` ejecuta el arranque y conecta eventos, por eso va al final. No usar módulos ES sin actualizar el flujo de build.

## Mapa del código
- `state.js`: `G` (mascota), `save/load` (localStorage `kurotoshi1`), `newEgg`, `say`.
- `sim.js`: `tick(q)` (2 s de juego), `run()` (catch-up), `mood()` → `[palabra, clave]` (ok, happy, sad, sick, sleep, strain, relief, shy, crazy), `setTmp`.
- `art.js`: `art(p,mood,escala)`, `acc`, `eggArt`, `scene`, `grave`, `tufts`, `shw` (ancho de la sombra). Las sombras son un `div.shd` aparte del SVG para que no se muevan con el personaje.
- `ui.js`: `draw()` → `draw0()` + `hud()` (o `memorial()` si murió, idempotente para que no parpadee). `act()` → `act0()`; limpiar popó pasa por `cleanPoop()` (la animación ocurre sobre la popó, no sobre el kuro). `ringTip()` muestra un texto breve al tocar un anillo, el nombre o la barra de crecimiento (`data-k`); no hay textos de estadísticas fijos en pantalla (la altura es limitada). `fx()` partículas, `cups()` minijuego, `SIG()` firma para no re-renderizar el escenario sin necesidad.
- `games.js`: `games()` (menú), `gStar`, `gCups`, `gSimon`, `gameEnd`; cada juego usa un token (`GA.id`) para poder cancelarse sin dejar bucles vivos. El kuro participa dibujado con `art()`.
- `audio.js`: `snd`, `vox`, `musicStart` (música generativa), `window.MUTE`.
- `scan.js`: `shrink`, `scan(url)` → parámetros del kurotoshi.
- Parámetros `p`: `{name, body, sec, shape: round|tall|wide, ears: none|pointy|round|long|horns, tail: none|short|long|fluffy, ex: none|spots|stripes|wings|antenna|cheeks}`.

## Diseño adaptable
Una columna en móvil vertical y tablet vertical; dos columnas (escenario a la izquierda, HUD/registro/botones a la derecha) cuando `(min-width:600px) and (orientation:landscape)` o `min-width:1000px`; en horizontal muy bajo (≤520 px de alto) los botones muestran solo iconos. Las animaciones del escenario usan `%` o la variable `--sw` (ancho del escenario) y `--k` (escala de la lápida), que calcula `shw()`. El fondo que sube son puntitos de colores en `body::before` (animación `bgm`). `hudEl()` crea el contenedor `#hud` si no existe (necesario para el mensaje de despedida al cargar una partida terminada).

## Flujo de trabajo
`npm install` · `npm test` (construye `dist/` y corre la prueba de humo) · `npm run lint` · `npm run format`. Antes de entregar cambios: correr test y lint.

## Pendiente sugerido
Ver la hoja de ruta del README. Mejoras técnicas: renombrar `draw0`/`act0` a nombres descriptivos, convertir en módulos ES con Vite si el proyecto crece, y probar el aspecto en dispositivos reales (no hay pruebas visuales automáticas).
