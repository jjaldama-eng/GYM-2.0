# Tiempo de Gimnasio

Temporizador de entrenamiento por intervalos, pensado para el móvil. Funciona como aplicación instalable (PWA) y sin conexión.

- Rondas con intervalos de Inicio, Actividad y Descanso, con duración libre.
- Cada 3 actividades cuentan como un ejercicio; los contadores muestran ejercicio y actividad actuales.
- Seleccionar, copiar, pegar y eliminar intervalos al editar una ronda.
- Saltar a cualquier intervalo durante el entrenamiento; el interrumpido se marca con un punto amarillo.
- Cuenta atrás con audio en los últimos 3 segundos de cada intervalo y efecto especial al terminar cada ejercicio.
- Bloqueo de pantalla con desbloqueo por pulsación larga.

Los datos (tus rondas) se guardan en el propio dispositivo (`localStorage`), no en ningún servidor.

## Archivos (todos en la raíz del repositorio, sin carpetas)

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Toda la aplicación (HTML, CSS, JavaScript y audios) |
| `manifest.webmanifest` | Nombre, colores e iconos de la app instalada |
| `sw.js` | Service worker: uso sin conexión y actualizaciones |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | Iconos de la app |
| `README.md` | Este archivo (no es necesario para que funcione) |

## Publicar en GitHub Pages

1. Crea un repositorio nuevo y público en GitHub.
2. *Add file → Upload files*: arrastra todos los archivos y pulsa *Commit changes*.
3. *Settings → Pages → Build and deployment*: *Deploy from a branch*, rama `main`, carpeta `/ (root)`. Guarda.
4. En uno o dos minutos estará en `https://TU_USUARIO.github.io/NOMBRE_DEL_REPO/`.

## Instalar en el móvil

- **Android (Chrome):** abre la dirección, menú ⋮ → *Instalar aplicación*.
- **iPhone (Safari):** Compartir → *Añadir a pantalla de inicio*.

## Actualizar la app

Sube los archivos modificados y aumenta el número de versión en `sw.js` (`const V = 'gimnasio-v8'` → `'gimnasio-v9'`). Al abrir la app con conexión se carga siempre la última versión.

## Notas

- Las rondas se guardan por dominio (`TU_USUARIO.github.io`), no por repositorio: dos repositorios del mismo usuario comparten las mismas rondas.
- Las fuentes se cargan de Google Fonts la primera vez; sin conexión se usa una fuente del sistema.
- Para un `.apk` de Android puedes usar [PWABuilder](https://www.pwabuilder.com/) con la dirección de GitHub Pages.
