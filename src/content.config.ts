import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Campos comunes a todas las secciones. Si falta un campo obligatorio
// o tiene un formato incorrecto, la compilación falla con un mensaje claro.
const comun = {
  titulo: z.string(),
  descripcion: z.string(),
  fecha: z.coerce.date(),
  actualizado: z.coerce.date().optional(),
  etiquetas: z.array(z.string()).default([]),
  imagen: z.string().optional(),
  borrador: z.boolean().default(false),
};

const cargador = (carpeta: string) =>
  glob({ base: `./src/content/${carpeta}`, pattern: '**/*.{md,mdx}' });

const blog = defineCollection({
  loader: cargador('blog'),
  schema: z.object(comun),
});

const materiales = defineCollection({
  loader: cargador('materiales'),
  schema: z.object({
    ...comun,
    certificado: z.string().optional(), // p. ej. ELEQ0311
    modulo: z.string().optional(), // p. ej. MF1442_3
    nivel: z.enum(['básico', 'intermedio', 'avanzado']).optional(),
  }),
});

const laboratorio = defineCollection({
  loader: cargador('laboratorio'),
  schema: z.object({
    ...comun,
    estado: z.enum(['idea', 'en curso', 'terminado']).default('en curso'),
    repositorio: z.url().optional(),
  }),
});

const notas = defineCollection({
  loader: cargador('notas'),
  schema: z.object(comun),
});

export const collections = { blog, materiales, laboratorio, notas };
