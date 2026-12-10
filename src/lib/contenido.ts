import { getCollection, type CollectionEntry } from 'astro:content';
import { LISTA_SECCIONES, type Seccion } from '../consts';

export type Entrada = CollectionEntry<Seccion>;

// Los borradores se ven en desarrollo (npm run dev) pero no se publican.
const visible = (e: { data: { borrador: boolean } }) => import.meta.env.DEV || !e.data.borrador;

const porFecha = (a: Entrada, b: Entrada) => b.data.fecha.valueOf() - a.data.fecha.valueOf();

export async function entradasDe(seccion: Seccion): Promise<Entrada[]> {
  const lista = (await getCollection(seccion, visible)) as Entrada[];
  return lista.sort(porFecha);
}

export async function todasLasEntradas(): Promise<Entrada[]> {
  const listas = await Promise.all(LISTA_SECCIONES.map(entradasDe));
  return listas.flat().sort(porFecha);
}

export const urlDe = (e: Entrada) => `/${e.collection}/${e.id}/`;

export const slugEtiqueta = (t: string) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
