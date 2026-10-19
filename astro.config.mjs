import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// En local el sitio se sirve en la raíz (http://localhost:4321/).
// En GitHub Pages, el workflow de despliegue define SITE_URL y BASE_PATH
// (p. ej. https://mahynlo.github.io y /Portafolio) a partir de la configuración del repositorio.
// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || 'https://mahynlo.github.io',
  base: process.env.BASE_PATH || '/',
  vite: {
    plugins: [tailwindcss()]
  }
});
