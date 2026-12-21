# RYZE FENIX ULTIMATE V4 — CREATOR EDITION

Sitio anime/gaming rojo y negro, con efectos 3D, tarjetas por creador, enlaces de redes y reproductores por plataforma. Preparado para Cloudflare Pages + Pages Functions.

## Creadores incluidos
- **ELTRUENOZ** — usa el emblema Ryze Fenix como logo de canal. Twitch e Instagram.
- **TEMIBL3** — logo enviado; Twitch, TikTok y YouTube.
- **ROJO166** — imagen enviada; Twitch, Kick y Linkfly (enlace principal de comunidad).
- **YAMUCITA** — logo enviado; Twitch y Esponsor.

## Vista previa y reproductores
- Twitch y Kick ofrecen reproductor de canal dentro de la tarjeta. El reproductor puede aparecer sin emisión cuando el canal está desconectado.
- YouTube, TikTok e Instagram no proporcionan un embed genérico fiable para cualquier perfil. En esos casos se muestra una vista previa informativa y el botón abre el canal/perfil oficial. Para insertar un video concreto, añade una URL de embed compatible en el campo `embed` del creador (por ejemplo `embed: {"YouTube":"https://www.youtube.com/embed/ID_DEL_VIDEO"}`).
- Los reproductores de Twitch requieren que el dominio final esté permitido por el propio servicio; la web calcula `parent` automáticamente.

## Publicación en Cloudflare Pages
1. Extrae el ZIP y sube la carpeta `ryze-fenix-ultimate` (o su contenido) en **Workers & Pages → Create → Pages → Upload assets**.
2. En el proyecto Pages ve a **Settings → Functions → KV namespace bindings**. Crea/selecciona un namespace y enlázalo con el nombre **`CREATORS`**.
3. En **Settings → Variables and Secrets**, crea el secret **`ADMIN_TOKEN`** con una contraseña larga y privada.
4. Guarda y vuelve a desplegar.
5. Abre `https://TU-DOMINIO/admin.html`, pega el token y pulsa **Conectar y cargar**.

## Agregar creadores después SIN volver a subir ZIP
1. Abre `/admin.html` en tu web publicada.
2. Conecta con el `ADMIN_TOKEN`.
3. Pulsa **+ AÑADIR CREADOR** o edita el JSON.
4. Completa un objeto como este (el `id` debe ser único):

```json
{
  "id": "canal-nuevo",
  "name": "CANAL NUEVO",
  "tagline": "Gaming, streams y clips",
  "avatar": "https://ejemplo.com/logo.webp",
  "platforms": {
    "Twitch": "https://www.twitch.tv/canal",
    "Kick": "https://kick.com/canal",
    "YouTube": "https://www.youtube.com/@canal",
    "TikTok": "https://www.tiktok.com/@canal",
    "Instagram": "https://www.instagram.com/canal/"
  }
}
```

5. Pulsa **Guardar cambios**. El sitio lee la lista desde Cloudflare KV; no necesitas generar ni cargar otro ZIP para los siguientes cambios.

**Importante:** el panel solo guarda de forma persistente cuando KV `CREATORS` y el secreto `ADMIN_TOKEN` están configurados. Sin esos dos ajustes, puedes ver la página con los cuatro creadores base, pero el panel no podrá guardar cambios. No publiques ni compartas tu token.

## Licencia
El código de este paquete se entrega bajo MIT, sin fecha de vencimiento ni suscripción. Consulta `LICENSE.txt`. Esta licencia no transfiere derechos sobre marcas, logos, nombres ni videos de terceros.
