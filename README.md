# 🥚 Kurotoshi

Juego de crianza de mascotas virtuales para niños de 5 a 10 años. Los **kurotoshis** nacen de un huevo con una personalidad secreta y hay que alimentarlos, jugar con ellos, bañarlos, educarlos y cuidarlos mientras crecen en tiempo real (acelerado). Funciona en el navegador y se puede empaquetar como APK de Android.

> Estado: **v0.2 – prototipo jugable**. Gran parte de los últimos cambios (v0.2) se escribieron sin pruebas exhaustivas: revisa la sección *Problemas conocidos* y prueba en navegador y en móvil.

## Características

**Crianza**
- Seis kurotoshis de fantasía: Pelusín, Gruñón, Burbi, Chispi, Lunita y Trufi.
- Reloj en tiempo real con crecimiento acelerado: huevo (20 s) → bebé → niño (5 min) → joven (15 min) → adulto (30 min). El tiempo sigue corriendo (hasta ~15 min) si cierras la pestaña.
- Hambre, popó, baño, sueño, enfermedad, travesuras, ánimo y salud.
- Estadísticas y personalidad **ocultas** (apetito, juguetonería, limpieza, resistencia, inteligencia, travesura): el niño solo ve el ánimo y los indicadores visuales (anillos de colores).
- Acciones: comer, dulce, jugar (minijuego de los vasos), bañar, limpiar, dormir, enseñar trucos, medicina, mimar, regañar, elogiar.
- Partida guardada en el navegador (`localStorage`, clave `kurotoshi1`) y botón 🔄 para empezar de cero.

**Animación y escena**
- Personajes dibujados en SVG con silueta unida y contorno por filtro; respiran, parpadean, mueven orejas y cola; los ojos siguen el puntero.
- Accesorios por etapa: brote (bebé), moño (niño), bufanda (joven), corona (adulto).
- Estados con cara y animación propia: feliz, triste, dormido, enfermo, comiendo, **aguantando popó**, **alivio**, **apenado** (mientras la popó sin limpiar), **travesura** (salta por todo el escenario).
- Huevo con tambaleo progresivo, grietas, luz y chispas; el bebé aparece con un saltito.
- Fondo con paralaje, día/noche, nubes, mariposas/luciérnagas, y elementos tocables (nubes, sol, mariposas, flores).
- Animación propia por acción y efectos de partículas.

**Sonido**
- **Voces sintetizadas** (WebAudio): tono propio por kurotoshi que se vuelve más grave al madurar; sonidos para feliz, hambre, aguantando, alivio, travesura, pena y sueño.
- **Música de fondo generativa**: acordes y melodía aleatorios (cambia de progresión y tonalidad), baja de volumen cuando duerme. Botón 🔊/🔇.

**Final de la mascota**
- Cuando muere: cementerio nocturno con lápida (nombre, días de vida e imagen tallada) y un mensaje que no culpa al niño y lo invita a un nuevo huevo.

**Dibuja tu Kurotoshi (sin IA)**
- Foto de un dibujo → análisis **local** en el dispositivo (la foto no sale de él): separa dibujo y fondo, extrae colores (k‑means) y los suaviza, y deduce forma del cuerpo, orejas, cola y rasgos (manchas, rayas, antena, mejillas). Funciona mejor con hoja blanca y buena luz. No depende de ningún servicio externo.

**Notificaciones**
- El botón 🔔 pide permiso y envía un mensaje de bienvenida amable. Los avisos nombran la causa ("tiene hambre", "hizo popó"…). En web solo llegan mientras la pestaña está abierta; para el APK hay que añadir el plugin de notificaciones locales (ver Hoja de ruta).

## Estructura
```
index.html              Todo el juego (HTML + CSS + JS en un solo archivo)
AGENTS.md               Contexto para agentes de IA / IDEs (léelo primero)
docs/ARQUITECTURA.md    Mapa técnico del código y reglas del juego
package.json            Scripts para empaquetar el APK
capacitor.config.json   Configuración de Capacitor (Android)
.github/workflows/      Publicación automática en GitHub Pages
```

## Jugar y publicar
- Local: abre `index.html` o ejecuta `npm run serve`.
- GitHub Pages: sube el repo, **Settings → Pages → Source: GitHub Actions**. Cada push a `main` publica.
- Fuentes: usa Google Fonts (Fredoka) con alternativa del sistema si no hay conexión.

## Generar el APK (Android)
Requisitos: Node.js 18+, Android Studio y JDK 17.
```bash
npm install
npm run android:add     # solo la primera vez
npm run android:sync    # cada vez que cambies index.html
npm run android:open    # Android Studio → Build > Build APK(s)
```
Prueba el audio en el dispositivo: los navegadores/WebView exigen un primer toque del usuario para reproducir sonido.

## Problemas conocidos / por verificar
- La v0.2 (animaciones de popó/travesura, voces, música, lápida, huevo, reconocimiento de dibujo, logo) no se probó exhaustivamente.
- El código tiene **definiciones duplicadas** de algunas funciones (`art`, `eggArt`, `mood`, `SIG`, `mv`, `show`) porque las últimas versiones se añadieron sobrescribiendo las anteriores. Funciona porque la última definición gana, pero conviene **consolidar** (ver `AGENTS.md`).
- El reconocimiento local del dibujo es heurístico: puede equivocarse con dibujos complejos o fondos con sombras.
- Voces y música son sintetizadas; para calidad profesional conviene grabarlas.
- La personalización del dibujo cubre colores/forma/orejas/cola/rasgos, no copia el trazo exacto.

## Hoja de ruta
1. Consolidar el código (quitar duplicados) y, si se desea, separar en `css/` y `js/`.
2. Notificaciones locales en el APK (`@capacitor/local-notifications`).
3. Minijuego de los vasos con animación y más minijuegos.
4. Monedas y tienda (comida, juguetes, ropa), álbum de kurotoshis y logros.
5. Modo para padres: límite de tiempo y resumen amable.
6. Exportar/importar partida (código) o guardado en la nube; varias mascotas.
7. Accesibilidad: texto grande, modo sin sonido por defecto, alto contraste.
8. Arte ilustrado por personaje (sprites por partes) y audio grabado.
9. Versión iOS.
