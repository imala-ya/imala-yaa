RYZE FENIX ULTIMATE — CLOUDFLARE PAGES

PAQUETE ESTÁTICO: no necesita npm, Node.js ni comando de build.

PUBLICAR CON CLOUDFLARE PAGES (SUBIDA DIRECTA)
1. Entra a https://dash.cloudflare.com/
2. Abre Workers & Pages.
3. Selecciona Create application / Create project y Pages.
4. Elige Upload assets (Direct Upload).
5. Sube esta carpeta descomprimida o un ZIP con su contenido.
6. Publica el proyecto y abre el dominio *.pages.dev que Cloudflare entrega.

IMPORTANTE
- index.html debe quedar en la raíz del proyecto, no dentro de una segunda carpeta.
- Para actualizar, vuelve a Upload assets y publica la nueva versión.
- Este paquete es un sitio estático; no es un Worker con lógica de servidor.
- Twitch requiere que el dominio publicado se pase como parent; script.js lo detecta automáticamente.
- Algunos perfiles/plataformas pueden bloquear la incrustación externa. Los enlaces directos siguen disponibles.

DOMINIO PERSONALIZADO
En el proyecto de Pages: Custom domains → Set up a custom domain.

LICENCIA
El paquete personalizado no tiene fecha de vencimiento. Las marcas, plataformas, reproductores y contenidos externos siguen sujetos a sus propias condiciones.
