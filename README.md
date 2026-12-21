# RYZE FENIX ULTIMATE — sitio web

## Cómo publicarlo
1. Descomprime el ZIP.
2. Sube el contenido de esta carpeta a la raíz de tu hosting (por ejemplo, Cloudflare Pages o GitHub Pages).
3. Abre `index.html`.

## Contenido incluido
- Diseño responsive con estética anime/3D, energía azul y violeta.
- Logo entregado por el usuario.
- Secciones de streams, clips, shorts y creadores.
- ElTruenoZ: reproductor de Twitch y enlaces a Instagram.
- Temibl3: reproductor de YouTube y enlaces a Twitch, TikTok y YouTube.
- Linkfly RedesRed166 como enlace principal.
- Yamucita: enlace a Esponsor.

## Añadir creadores más adelante
Duplica una tarjeta `<article class="creator-card">...</article>` dentro de `.creator-grid` en `index.html`.
Cambia el nombre, descripción, enlaces y el contenido del bloque de vista previa/reproductor.
Para Twitch, usa `data-twitch="nombre_del_canal"` en el iframe; `script.js` configura automáticamente el parámetro `parent` del dominio publicado.

## Importante sobre reproductores
Las plataformas controlan sus propios reproductores y sus políticas. Twitch solo reproduce directos disponibles. Instagram y TikTok no ofrecen un reproductor oficial universal para incrustar una página de perfil completa; por eso se muestran accesos directos. YouTube puede no mostrar videos si el canal no permite la lista de subidas o no tiene contenido público disponible. Linkfly y Esponsor se enlazan directamente porque pueden bloquear la incrustación externa.

## Licencia
Este paquete es un desarrollo estático personalizado y no incluye una licencia de software con fecha de vencimiento. Puedes alojar y modificar estos archivos. Los servicios, marcas, reproductores y contenidos de terceros siguen sujetos a sus propias condiciones y derechos; este paquete no concede derechos sobre esos contenidos.
