# Web personal de FF Tomás

Sitio estático con Astro 7, publicado en GitHub Pages (https://tomi2001.github.io).
Autor: Faustino Fernando Tomás Iglesias, firma "FF Tomás". Todo el contenido y la interfaz en español.

## Cómo está organizado

- `src/content/<seccion>/*.md` — el contenido. Secciones: `blog`, `materiales`, `laboratorio`, `notas`.
- `src/content.config.ts` — esquema de la cabecera de cada sección. Si una entrada no lo cumple, la compilación falla.
- `src/consts.ts` — título del sitio y lista de secciones (nombre y descripción).
- `src/pages/sobre-mi.md` — página de perfil.
- `public/img/` — imágenes. Se referencian como `/img/archivo.webp`.
- `public/admin/config.yml` — panel de edición web (Sveltia CMS). Sus campos deben coincidir con `content.config.ts`.
- `.github/workflows/publicar.yml` — compila y publica al hacer push a `main`.

## Reglas

- Para crear o editar entradas, usa la skill `nueva-entrada`.
- Al añadir o cambiar un campo del esquema, actualiza a la vez `src/content.config.ts` y `public/admin/config.yml`.
- Al añadir una sección nueva: `src/consts.ts`, `src/content.config.ts`, carpeta en `src/content/` y colección en `public/admin/config.yml`. Las páginas se generan solas.
- Antes de hacer commit, ejecuta `npm run build` y corrige cualquier error.
- Mensajes de commit en español, cortos y en imperativo ("Añadir entrada sobre...").
- Las entradas `ejemplo-*` con `borrador: true` son plantillas de referencia: no se publican y no deben borrarse salvo que el autor lo pida.
- Estilo del autor: sobrio y directo, sin adornos ni autobombo.

## Comandos

- `npm run dev` — servidor local en http://localhost:4321 (muestra también los borradores).
- `npm run build` — compila a `dist/`.
