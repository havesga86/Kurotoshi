
# 🥚 Kurotoshi

Juego de crianza de mascotas virtuales, pensado para niños de 5 a 10 años. Los **kurotoshis** nacen de un huevo con una personalidad secreta al azar y hay que alimentarlos, jugar con ellos, bañarlos, educarlos y cuidarlos mientras crecen en tiempo real (acelerado).

## Características
- Seis kurotoshis de fantasía: Pelusín, Gruñón, Burbi, Chispi, Lunita y Trufi.
- Reloj en tiempo real con crecimiento acelerado: huevo → bebé → niño → joven → adulto.
- Hambre, popó, baño, sueño, enfermedad, travesuras, estados de ánimo y salud.
- Estadísticas y personalidad ocultas: solo se ven el ánimo y los indicadores visuales.
- Avisos en pantalla (y notificaciones del navegador si se activan con 🔔).
- Fondo animado e interactivo, efectos y sonidos suaves.
- Partida guardada en el navegador (`localStorage`) y botón 🔄 para empezar de cero.
- "Dibuja tu Kurotoshi": foto de un dibujo convertida en mascota por IA.

## Estructura
```
index.html              Todo el juego (HTML + CSS + JS en un solo archivo)
package.json           Scripts para empaquetar el APK
capacitor.config.json  Configuración de Capacitor (Android)
.github/workflows/     Publicación automática en GitHub Pages
```

## Jugar en la web (GitHub Pages)
1. Sube el proyecto a un repositorio de GitHub (rama `main`).
2. En **Settings → Pages**, elige **Source: GitHub Actions**.
3. Cada `push` a `main` publica el juego en `https://TU_USUARIO.github.io/NOMBRE_REPO/`.

Para probarlo en local: abre `index.html` en el navegador o ejecuta `npm run serve`.

## Generar el APK de Android
Requisitos: Node.js 18+, Android Studio y JDK 17.
```bash
npm install
npm run android:add     # solo la primera vez
npm run android:sync    # cada vez que cambies index.html
npm run android:open    # abre Android Studio → Build > Build APK(s)
```

## ⚠️ Función "Dibuja tu Kurotoshi" (IA)
En esta versión la conversión usa `window.claude.use("sample")`, que **solo existe dentro de la página publicada en Claude**. Fuera de ahí (GitHub Pages o APK) el juego cae en un modo de respaldo que usa solo los colores de la foto.

Para tener la IA completa en GitHub Pages o en el APK necesitas un pequeño servidor propio que reciba la foto, llame a una API de IA con visión (la clave NUNCA debe ir en el HTML) y devuelva este JSON, que es lo que ya espera el juego:
```json
{"name":"","body":"#rrggbb","sec":"#rrggbb","shape":"round|tall|wide",
 "ears":"none|pointy|round|long|horns","tail":"none|short|long|fluffy",
 "ex":"none|spots|stripes|wings|antenna|cheeks","desc":""}
```
Luego se reemplaza la llamada a `claude.use("sample")` en el manejador de `#mk` por un `fetch` a tu servidor.

## Pendiente / ideas
Minijuego animado, ropa y accesorios, tienda de comida, más etapas con cambios de diseño, música de fondo, arte ilustrado por personaje, versión iOS.
