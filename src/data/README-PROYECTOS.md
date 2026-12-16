# Guía: Cómo Agregar Nuevos Proyectos a tu Portafolio

Agregar un nuevo proyecto a tu portafolio es muy sencillo y solo requiere editar un archivo. No necesitas tocar código HTML ni componentes de Astro: **las categorías, el buscador, las tarjetas y los filtros se generan automáticamente**.

---

## Paso 1: Abre `src/data/projects.js`

Al inicio del archivo encontrarás la plantilla lista para copiar. Pégala al principio del arreglo `projects`:

```javascript
{
  id: 'mi-nuevo-proyecto', // Identificador único en minúsculas y con guiones
  featured: false,         // 'true' para destacarlo arriba con insignia especial
  badge: 'Full Stack',     // Insignia opcional (ej: 'En desarrollo', 'Open Source', 'Microservicios')
  title: 'Mi Nuevo Proyecto',
  tagline: 'Una frase de alto impacto que explica qué hace y su valor técnico.',
  category: 'Backend',     // 'Backend', 'Escritorio', 'Web', 'Sistemas', 'IoT', etc.
  description:
    'Resumen comprensible en 2 o 3 líneas del proyecto y su objetivo.',
  problem:
    '¿Qué problema del mundo real o reto técnico resuelve?',
  solution:
    '¿Cómo lo resolviste técnica y funcionalmente?',
  highlights: [
    'Logro técnico o métrica de optimización alcanzada.',
    'Decisión de arquitectura o patrón de diseño relevante.',
    'Característica destacada o integración clave.'
  ],
  technologies: ['Node.js', 'PostgreSQL', 'Docker', 'TypeScript'],
  image: 'mi-nuevo-proyecto.png', // Guarda la imagen en public/images/projects/
  github: 'https://github.com/Mahynlo/mi-nuevo-proyecto', // Enlace a GitHub o null
  demo: null // Enlace al demo desplegado o null
},
```

---

## Paso 2: (Opcional) Agrega una captura del proyecto

- Guarda tu captura en: `public/images/projects/nombre-de-tu-captura.png`
- En el campo `image`, coloca el nombre exacto del archivo (por ejemplo, `'mi-captura.png'`).
- **¿No tienes imagen todavía?** No hay problema: deja `image: ''` y el portafolio generará de forma automática una cubierta visual elegante con gradiente y tipografía técnica.

---

## Paso 3: Guarda y visualiza los cambios

¡Eso es todo!
- Si creaste una categoría nueva (por ejemplo, `'Mobile'` o `'DevOps'`), el filtro se añadirá automáticamente a la lista de categorías con su contador respectivo.
- El buscador instantáneo indexará automáticamente el nuevo proyecto por título, descripción, tecnologías y categoría.
