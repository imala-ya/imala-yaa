# ROJO166 — Sitio web reconstruido

## Contenido
- `index.html`: página principal.
- `styles.css`: diseño responsive oscuro/rojo.
- `script.js`: menú móvil, año automático y reproductores Twitch.
- `site-config.js`: configuración opcional de enlaces de videos.
- `assets/eltruenoz-ryze-fenix-ultimate.webp`: logo proporcionado para Eltruenoz.

## Publicar en Cloudflare Workers
1. Descomprime el ZIP.
2. En Cloudflare, abre el proyecto Worker que sirve `lasexta-ima.lasexta.workers.dev`.
3. Sustituye los archivos estáticos por los de esta carpeta, manteniendo la estructura `assets/`.
4. Despliega/publica la nueva versión.
5. Comprueba la página en escritorio y móvil.

Si tu Worker actual usa un `wrangler.toml`, un `src/worker.js` o una configuración de assets, conserva esa configuración y copia los archivos del sitio a la carpeta pública configurada (`public/`, `assets/` u otra según tu proyecto).

## Reproductores y limitaciones
- Los directos de Twitch se insertan con el dominio actual como parámetro `parent`, requisito de Twitch.
- El reproductor de Twitch muestra contenido cuando el canal está en directo.
- Instagram y TikTok no ofrecen un reproductor universal del perfil completo; por eso se incluyen enlaces directos al perfil.
- El canal de YouTube se enlaza directamente. Para insertar un video concreto, añade su URL en `site-config.js` y adapta el bloque si quieres mostrar un reproductor permanente.

## Importante
Este paquete reconstruye la página a partir de la estructura pública visible y de los enlaces facilitados. No incluye la configuración privada ni el código fuente original de tu Worker/Cloudflare.

## Enlace principal
El enlace https://linkfly.to/RedesRed166 quedó destacado como acceso principal en la marca, navegación, botón principal del inicio y sección de redes.


## Enlace principal de redes
El botón destacado del inicio, el menú superior y la sección final enlazan a https://linkfly.to/RedesRed166 como página principal de todas las redes de ROJO166.
