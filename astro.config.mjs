// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Cuando se active el dominio propio, cambiar `site` a 'https://fftomas.es'
// y crear el archivo public/CNAME con el contenido: fftomas.es
export default defineConfig({
  site: 'https://tomi2001.github.io',
  integrations: [sitemap()],
  markdown: {
    // Procesador Markdown con soporte de fórmulas: $...$ en línea, $$...$$ en bloque
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
