# Arquitectura y reglas del juego

## Bucle
`setInterval` (2 s) → `run()` calcula cuántos ticks pasaron (máx. 450) y llama `tick()`; después `draw()`.

## Ritmos aproximados (por tick, ajustados por rasgos ocultos de `G.tr`)
- Hambre −0,4 (dormido −0,12) · Felicidad −0,3 · Limpieza −0,15 · Energía −0,25 (dormido +1,4).
- Comer tarda 14–24 ticks en convertirse en popó (`G.dig`); con `G.dig ≤ 5` muestra cara de aguantarse.
- Salud baja si hambre < 10, limpieza < 15, ≥ 3 popós o enfermo; sube lentamente si todo está bien.
- Enfermedad aleatoria (más probable con suciedad, popó o muchos dulces); la medicina la cura.
- Travesura aleatoria (`G.mis` = 30 ticks): si nadie corrige, baja disciplina y felicidad.
- Muerte cuando la salud llega a 0.

## Etapas
Huevo 0–20 s · Bebé 20 s–5 min · Niño 5–15 min · Joven 15–30 min · Adulto 30 min+ (tiempo real).

## Rasgos ocultos (`G.tr`)
`app` (apetito), `pla` (juguetonería), `dirt` (suciedad), `res` (resistencia), `iq` (inteligencia, afecta aprender trucos), `tmp` (travesura).

## Datos guardados
`localStorage["kurotoshi1"]` = JSON de `G`. `localStorage["kuro_mute"]` = "1" si está silenciado.


## Módulos (js/)
config · utils · state · sim · audio · art · scan · ui · games · main (ver `AGENTS.md`). Orden de carga fijo en `index.html`.

## Escena
Cielo, colina y pasto en capas con paralaje; sombra del personaje (`.shd`) independiente del SVG; pasto y flores con balanceo individual; lápida en CSS puro con la imagen tallada.
