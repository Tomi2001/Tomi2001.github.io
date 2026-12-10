# Web de FF Tomás

Código y contenido de https://tomi2001.github.io (próximamente https://fftomas.es).

## Tres formas de publicar

Las tres guardan los cambios en este repositorio, y la web se actualiza sola en un par de minutos.

1. **Desde el navegador o el móvil**: entra en `/admin/` de la web, inicia sesión con tu token de GitHub y edita.
2. **Desde el PC**: edita los archivos `.md` de `src/content/` (con Obsidian, Kate o cualquier editor) y haz `git commit` y `git push`.
3. **Con Claude**: pídele una entrada nueva; usa la skill `nueva-entrada` de este repositorio.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Entradas | `src/content/blog`, `materiales`, `laboratorio`, `notas` |
| Página "Sobre mí" | `src/pages/sobre-mi.md` |
| Imágenes | `public/img/` |
| Título del sitio y secciones | `src/consts.ts` |
| Colores y tipografía | `src/styles/global.css` (bloque `:root`) |
| Campos de cada sección | `src/content.config.ts` y `public/admin/config.yml` |

## Trabajar en local

Requiere Node 22.23 o superior.

```bash
npm install
npm run dev     # http://localhost:4321, muestra también los borradores
npm run build   # compila a dist/
```

Las entradas con `borrador: true` se ven en local pero no se publican.
