ROJO166 · CREATOR NETWORK UPDATE
=================================
Actualización del sitio ROJO166 con diseño original rojo/negro, anime/gaming, logos y cuatro tarjetas de creadores.

INCLUIDOS
- ELTRUENOZ: Twitch + Instagram (logo Ryze Fenix proporcionado).
- TEMIBL3: Twitch + TikTok + YouTube (logo proporcionado).
- ROJO166: Twitch + Kick + Linkfly como enlace principal (imagen proporcionada).
- YAMUCITA: Twitch + Esponsor (logo proporcionado).

VISTAS PREVIAS Y REPRODUCTORES
- Twitch y Kick: reproductores integrados en la tarjeta.
- YouTube, TikTok, Instagram, Linkfly y Esponsor: vista previa informativa + enlace al perfil oficial. No existe un reproductor genérico de perfil universal fiable para esas plataformas. Se pueden añadir URLs de videos concretos si se dispone de ellas.

LICENCIA
El código incluido usa licencia MIT, sin vencimiento, suscripción ni renovación. No concede derechos sobre marcas, nombres, logos, contenido audiovisual ni plataformas de terceros.

PUBLICAR / ACTUALIZAR EN CLOUDFLARE WORKERS
Este ZIP contiene la carpeta public/ (sitio estático) y src/index.js (Worker API). No puedo publicar directamente en tu cuenta de Cloudflare desde aquí.

1) Instala Node.js y abre una terminal en esta carpeta.
2) Ejecuta: npm install -D wrangler
3) Crea un KV: npx wrangler kv namespace create CREATORS
4) Copia el id que devuelve Cloudflare y reemplaza REEMPLAZA_CON_TU_KV_NAMESPACE_ID en wrangler.jsonc.
5) Configura el token secreto: npx wrangler secret put ADMIN_TOKEN
6) Despliega: npx wrangler deploy
7) Si ya existe un Worker con el mismo nombre, configura el nombre correcto en wrangler.jsonc y usa ese mismo Worker/route.
8) Abre https://TU-DOMINIO/admin.html, pega el ADMIN_TOKEN y pulsa CARGAR CREADORES.

AGREGAR CREADORES DESPUÉS SIN VOLVER A SUBIR ZIP
Abre /admin.html, carga la lista, agrega/edita/elimina objetos JSON y pulsa GUARDAR CAMBIOS. Los datos quedan guardados en Cloudflare KV. Para un logo nuevo usa una URL pública de imagen o una ruta de asset ya alojada.

EJEMPLO DE OBJETO
{
  "id":"canal-nuevo",
  "name":"CANAL NUEVO",
  "tagline":"Streamer · Gaming",
  "description":"Descripción breve.",
  "avatar":"https://ejemplo.com/logo.webp",
  "primaryLink":"https://twitch.tv/canal",
  "platforms":{"Twitch":"https://twitch.tv/canal","YouTube":"https://youtube.com/@canal"}
}

SEGURIDAD
No compartas ADMIN_TOKEN. No lo escribas en archivos públicos ni en el JSON de creadores.
