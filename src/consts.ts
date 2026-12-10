// Datos generales del sitio. Cambiar aquí y se actualiza en todas las páginas.
export const SITIO = {
  titulo: 'FF Tomás',
  autor: 'Faustino Fernando Tomás Iglesias',
  descripcion:
    'Electrónica, automatismos, formación profesional y otras cosas que me interesan. Desde Gijón.',
  idioma: 'es',
};

// Secciones de contenido. La clave coincide con la carpeta en src/content/
// y con la URL (/blog, /materiales, ...). Para añadir una sección nueva:
// 1) añadirla aquí, 2) definir su colección en src/content.config.ts,
// 3) crear la carpeta src/content/<clave>/, 4) añadirla al panel en public/admin/config.yml
export const SECCIONES = {
  blog: {
    nombre: 'Blog',
    descripcion: 'Entradas, reflexiones y cosas que voy aprendiendo.',
  },
  materiales: {
    nombre: 'Materiales didácticos',
    descripcion: 'Apuntes, prácticas y recursos para formación profesional.',
  },
  laboratorio: {
    nombre: 'Laboratorio',
    descripcion: 'Montajes y proyectos: electrónica, microcontroladores, FPGAs, PLCs, impresión 3D.',
  },
  notas: {
    nombre: 'Notas y lecturas',
    descripcion: 'Matemáticas, libros, cine, montaña y todo lo demás.',
  },
} as const;

export type Seccion = keyof typeof SECCIONES;
export const LISTA_SECCIONES = Object.keys(SECCIONES) as Seccion[];
