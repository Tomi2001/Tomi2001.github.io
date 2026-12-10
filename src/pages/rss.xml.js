import rss from '@astrojs/rss';
import { SITIO } from '../consts';
import { todasLasEntradas, urlDe } from '../lib/contenido';

export async function GET(context) {
  const entradas = await todasLasEntradas();
  return rss({
    title: SITIO.titulo,
    description: SITIO.descripcion,
    site: context.site,
    customData: `<language>es-es</language>`,
    items: entradas.map((e) => ({
      title: e.data.titulo,
      description: e.data.descripcion,
      pubDate: e.data.fecha,
      link: urlDe(e),
      categories: e.data.etiquetas,
    })),
  });
}
