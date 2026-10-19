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

## Cómo editar el contenido

Todo el contenido vive en `src/data/`; los componentes no necesitan tocarse.

| Quiero…                              | Dónde                                                                 |
| ------------------------------------ | --------------------------------------------------------------------- |
| Añadir / quitar un proyecto          | `src/data/projects.js` (hay una plantilla comentada al inicio)         |
| Ocultar un proyecto sin borrarlo     | `hidden: true` en el proyecto                                          |
| Mostrar un proyecto primero          | `featured: true` en el proyecto                                        |
| Cambiar textos de "Sobre mí"         | `profile.about` y `profile.highlights` en `src/data/profile.js`        |
| Añadir / quitar una red de contacto  | `socials` en `src/data/profile.js` (se refleja en Hero, Contacto y Footer) |
| Añadir / quitar tecnologías          | `technologies` en `src/data/profile.js`                                |
| Reordenar o quitar secciones         | arreglo `sections` en `src/pages/index.astro` (el menú se actualiza solo) |

- Las capturas van en `public/images/projects/`. Si un proyecto no tiene `image`, se usa `placeholder.svg`.
- Las categorías del filtro se generan a partir de los proyectos.
- Para un ícono nuevo de red social, añádelo en `src/components/Icon.astro`.
- Para el despliegue, asegúrate de que el `base` en `astro.config.mjs` coincida con el nombre del repositorio.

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
