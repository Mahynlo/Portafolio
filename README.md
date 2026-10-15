# Portafolio de Malcom Navarro

Portafolio personal estático construido con **Astro 7**, **Tailwind CSS 4** y JavaScript nativo. Presenta los proyectos reales desarrollados durante mi carrera como egresado de Ciencias de la Computación.

## Tecnologías principales

- Astro 7 con generación estática (`output: 'static'`)
- Tailwind CSS 4 mediante el plugin oficial de Vite
- JavaScript nativo para menú móvil, filtros de proyectos y tema claro/oscuro
- Sin frameworks de UI como React, Vue o Svelte

## Estructura del proyecto

```text
src/
  data/
    profile.js      # Datos personales y tecnologías
    projects.js     # Proyectos destacados
  components/       # Componentes Astro reutilizables
  layouts/          # Layout principal con SEO
  pages/            # Página principal
  styles/           # Estilos globales y Tailwind
public/
  images/projects/  # Capturas de los proyectos
  js/main.js        # Scripts nativos
```

## Cómo agregar o modificar un proyecto

1. Edita `src/data/projects.js` y añade o actualiza el objeto del proyecto.
2. Coloca la captura en `public/images/projects/`.
3. Si no hay captura, usa `placeholder.svg`.
4. Para el despliegue, asegúrate de que el `base` en `astro.config.mjs` coincida con el nombre del repositorio.

## Comandos

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Generar el sitio estático
npm run build

# Previsualizar la versión de producción
npm run preview
```

## Despliegue en GitHub Pages

El proyecto está configurado para usar `base: '/portafolio'`. Si el repositorio final tiene otro nombre, actualiza `base` en `astro.config.mjs`.

```js
export default defineConfig({
  output: 'static',
  site: 'https://mahynlo.github.io',
  base: '/portafolio', // cambiar si el repo tiene otro nombre
  vite: { plugins: [tailwindcss()] }
});
```

Después de compilar con `npm run build`, sube la carpeta `dist/` a la rama `gh-pages` o usa una GitHub Action para desplegar automáticamente.

## Prerrequisitos

- Node.js >= 22.12.0
- npm (incluido con Node.js)
