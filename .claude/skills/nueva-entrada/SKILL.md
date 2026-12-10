---
name: nueva-entrada
description: Crear o editar una entrada de la web (blog, materiales didácticos, laboratorio o notas) con el formato, la cabecera y las convenciones del sitio. Usar cuando el autor pida escribir, publicar, convertir apuntes o notas de Obsidian en una entrada, o revisar una entrada existente.
---

# Crear o editar una entrada

## 1. Elegir la sección

| Sección | Carpeta | Para qué |
|---|---|---|
| Blog | `src/content/blog/` | Entradas sueltas, opinión, novedades |
| Materiales didácticos | `src/content/materiales/` | Apuntes, prácticas, recursos de FP |
| Laboratorio | `src/content/laboratorio/` | Montajes y proyectos con hardware o código |
| Notas y lecturas | `src/content/notas/` | Matemáticas, libros, cine, montaña, lo demás |

Si el autor no lo dice y no es evidente, pregunta en una línea.

## 2. Nombre del archivo

`src/content/<seccion>/<slug>.md`, donde el slug es el título en minúsculas, sin tildes ni eñes, con guiones y sin palabras vacías innecesarias. Ejemplo: "Control de un servo con PLC" → `control-servo-plc.md`. El slug es la URL definitiva: no cambiarlo después de publicar.

## 3. Cabecera

Comunes a todas las secciones:

```yaml
---
titulo: Título claro y concreto
descripcion: Una frase que diga de qué trata (sale en listados, buscadores y RSS)
fecha: AAAA-MM-DD          # fecha de hoy si no se indica otra
etiquetas: [etiqueta1, etiqueta2]   # minúsculas, 1-4 etiquetas, reutilizar las existentes
borrador: true             # true hasta que el autor confirme que se publica
---
```

Opcionales comunes: `actualizado: AAAA-MM-DD` al revisar una entrada publicada; `imagen: /img/archivo.webp`.

Solo en **materiales**: `certificado` (p. ej. `ELEQ0311`), `modulo` (p. ej. `MF1442_3`), `nivel` (`básico`, `intermedio` o `avanzado`).

Solo en **laboratorio**: `estado` (`idea`, `en curso` o `terminado`), `repositorio` (URL completa).

Antes de inventar una etiqueta, mira las existentes con:
`grep -rh "^etiquetas:" src/content | sort | uniq -c`

## 4. Cuerpo

- Markdown. Empieza directamente con el contenido; el título ya lo pone la plantilla, así que no repitas un `# Título`.
- Secciones con `##` y `###`.
- Fórmulas con KaTeX: `$V = I \cdot R$` en línea, `$$ ... $$` en bloque.
- Código con bloque y lenguaje indicado (```` ```cpp ````, ```` ```python ````, ```` ```st ```` para texto estructurado de PLC).
- Imágenes en `public/img/`, preferiblemente WebP y de menos de 300 KB, con texto alternativo: `![Esquema del montaje](/img/montaje-hall.webp)`.
- Unidades del SI con espacio y coma decimal: `4,7 kΩ`, `12 V`.
- Tono del autor: sobrio, directo, técnico cuando toca, sin adornos ni frases de relleno.

### Notas de Obsidian

Si el material viene de la bóveda de Obsidian:
- Convierte `[[enlace]]` en texto normal, o en enlace Markdown si la nota destino está publicada en la web.
- Convierte `![[imagen.png]]` en `![descripción](/img/imagen.webp)` y copia la imagen a `public/img/`.
- Pasa las propiedades de Obsidian a los campos de la cabecera de arriba; descarta las que no existan en el esquema.
- Quita callouts no estándar (`> [!note]`) o conviértelos en citas normales.

## 5. Comprobar y publicar

1. `npm run build`. Si falla por la cabecera, el mensaje indica el campo; corrígelo.
2. Enseña al autor el resultado o un resumen y confirma si se publica. Solo entonces pon `borrador: false` (o quita la línea).
3. Commit en español en imperativo, por ejemplo `Añadir entrada: control de un servo con PLC`, y push a `main`. La web se actualiza sola en un par de minutos.
