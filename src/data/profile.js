export const profile = {
  name: 'Malcom Navarro',
  title: 'Desarrollador de Software • Ciencias de la Computación',
  location: 'Hermosillo, Sonora, México',
  status: 'Disponible para proyectos y desarrollo',
  email: 'tu-correo@ejemplo.com',
  github: 'https://github.com/Mahynlo',
  linkedin: 'https://www.linkedin.com/in/malcom-navarro-614734232/',
  // Foto de la pestaña "Acerca de mí". Guárdala en public/images/ y pon aquí la ruta
  // (ej. 'images/foto.jpg'). Déjalo en '' para mostrar el recuadro de "SIN FOTO".
  photo: '',
  // Pestaña "Acerca de mí". Cada elemento es un párrafo; mantenlo breve.
  about: [
    'Egresado de Ciencias de la Computación especializado en ingeniería de software: aplicaciones de escritorio robustas, APIs distribuidas y plataformas web de alto rendimiento. Enfoque riguroso en optimización algorítmica, arquitectura offline-first y código mantenible.'
  ],
  meta: {
    title: 'Malcom Navarro | Portafolio de Ingeniería de Software',
    description:
      'Portafolio de Malcom Navarro, egresado de Ciencias de la Computación. Especialista en aplicaciones de escritorio, APIs, algoritmos en C++ y soluciones web.',
    lang: 'es-MX'
  }
};

// Redes y medios de contacto. GitHub y LinkedIn aparecen en el inicio; todos en Contacto.
export const socials = [
  { label: 'Correo', handle: profile.email, href: `mailto:${profile.email}`, icon: 'mail' },
  { label: 'GitHub', handle: '@Mahynlo', href: profile.github, icon: 'github' },
  { label: 'LinkedIn', handle: 'Malcom Navarro', href: profile.linkedin, icon: 'linkedin' }
];

