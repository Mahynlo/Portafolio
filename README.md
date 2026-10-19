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

El despliegue es automático con el workflow `.github/workflows/deploy.yml`: cada `push` a `main` compila y publica el sitio (también se puede lanzar a mano desde la pestaña **Actions**).

Configuración única en GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

La ruta base no está fija en el código:

- En local (`npm run dev`) el sitio se sirve en `http://localhost:4321/`.
- En GitHub Pages, el workflow toma la URL y la ruta del repositorio (p. ej. `https://mahynlo.github.io/Portafolio/`) y las pasa a Astro con las variables `SITE_URL` y `BASE_PATH`. Si renombras el repositorio no hay que cambiar nada.

Para probar localmente la versión con ruta base:

```bash
BASE_PATH=/Portafolio npm run build && npm run preview
```

## Prerrequisitos

- Node.js >= 22.12.0
- npm (incluido con Node.js)
