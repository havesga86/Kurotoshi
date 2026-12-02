# AGENTS.md – Contexto para agentes (Kurotoshi)

## Qué es
Juego tipo tamagotchi para niños de 5–10 años, en **un solo archivo** `index.html` (HTML + CSS + JS vanilla, sin dependencias ni build). Idioma de la interfaz y de los textos: **español**. Tono: tierno, colorido, sin presionar ni culpar al niño.

## Reglas de producto (no romper)
- Las estadísticas internas y la personalidad (`G.tr`) **no se muestran como números**; solo ánimo, hambre, salud, limpieza y energía como indicadores visuales/palabras.
- El crecimiento es acelerado respecto al reloj real; el progreso continúa si se cierra la pestaña (tope ~15 min de catch-up) y la salud no cae bajo un mínimo durante ese catch-up.
- Mensajes de pérdida/muerte: sin culpar al niño, invitando a empezar de nuevo.
- Reconocimiento del dibujo: **local**, sin depender de una IA concreta (opcional: IA gratuita externa como mejora, nunca obligatoria). Las fotos no se envían a ningún servidor.
- Público infantil: nada de anuncios, chat ni enlaces externos; cuidar privacidad.

## Mapa del código (dentro de `<script>`)
- Estado: `G` (mascota), guardado en `localStorage` clave `kurotoshi1` (`save`/`load`). `newEgg(p,name)` crea partida.
- Simulación: `tick(q)` (cada 2 s de juego), `run()` (catch-up por tiempo transcurrido, intervalo de 2 s). Etapas: `ST`, umbrales `TH`, escalas `SC`.
- Estado de ánimo: `mood()` devuelve `[palabra, clave]`; claves: ok, happy, sad, sick, sleep, strain, relief, shy, crazy. Estado temporal: `setTmp(k,s)` (p. ej. "relief" tras la popó).
- Acciones: `act()` (envoltorio con efectos) → `act0()` (lógica); minijuego `cups()`.
- Render: `draw()` → `draw0()` (chips ocultos, registro, botones) + `hud()` (anillos) + `memorial()` si murió. El escenario solo se re-renderiza cuando cambia `SIG(mv)`.
- Escena: `scene(mv)`, `grave()` (lápida). Personaje: `art(p,mood,escala)` + `acc()` (accesorios) + `mx()` (mezcla de colores). Huevo: `eggArt(p)`.
- Parámetros de un kurotoshi `p`: `{name, body, sec, shape: round|tall|wide, ears: none|pointy|round|long|horns, tail: none|short|long|fluffy, ex: none|spots|stripes|wings|antenna|cheeks}`.
- Dibujo del usuario: `shrink()` (foto → blob/url), `scan(url)` (análisis local), `pas()` (suaviza color), manejador `#mk`.
- Efectos y audio: `fx()` partículas, `snd()` bips, `vox(k)` voces (`VQ`), `musicStart()` música generativa (`CH`, `PR`, `PE`), `window.MUTE`.

## Deuda técnica (haz esto primero)
Las últimas versiones se añadieron **redefiniendo** funciones (en JS gana la última declaración). Consolidar y eliminar el código muerto:
- `art`: hay 3 definiciones (original, intermedia y final); `artOld` es código muerto. Dejar solo la última.
- `eggArt` (3), `mood` (2), `SIG` (2), `mv` (2), `show` (2), `$("#stage").onclick` (varias asignaciones), `$("#mk").onclick` (2) y `$("#bell").onclick` (2).
- `act` se renombró a `act0` y `draw` a `draw0`; unificar si se prefiere.
- Un posible parche inútil dentro de `scan()` (`ds(cs[0],cs[0])==0&&body==sec`) puede eliminarse.
- Después: separar en `css/` y `js/` (módulos) manteniendo que funcione sin build, o añadir Vite si se desea.

## Cómo probar
Abrir `index.html` en el navegador (o `npm run serve`). Para acelerar pruebas: en la consola, `G.age=290` (pasa a niño), `G.hun=5`, `G.dig=4` (probar popó), `G.mis=30` (travesura), `G.hea=0` (lápida), `G.poop=2`.
Revisar especialmente: caras de popó/alivio/apenado, travesura, lápida, huevo en las 4 fases, voces, música, escáner de dibujo, botones del encabezado (🔊 🔄 🔔).

## Convenciones
- Sin dependencias externas salvo la fuente de Google (con alternativa).
- Soportar modo claro/oscuro con variables CSS en `:root` (ya hay tokens).
- Respetar `prefers-reduced-motion` donde sea posible.
- Todo texto visible en español; comillas y apóstrofos tipográficos en textos.
