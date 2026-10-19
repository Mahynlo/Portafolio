export const profile = {
  name: 'Malcom Navarro',
  title: 'Desarrollador de software',
  location: 'Hermosillo, Sonora, México',
  email: 'tu-correo@ejemplo.com',
  github: 'https://github.com/Mahynlo',
  linkedin: 'https://www.linkedin.com/in/malcom-navarro-614734232/',
  // Reemplaza '' por la URL absoluta o ruta relativa a la base (ej. 'images/photo.jpg').
  // Deja '' para mostrar un placeholder con tus iniciales.
  photo: '',
  summary:
    'Egresado de Ciencias de la Computación en Hermosillo, Sonora. Construyo aplicaciones de escritorio, APIs y soluciones web enfocadas en resolver problemas reales de forma clara y mantenible.',
  // Cada elemento es un párrafo de la sección "Sobre mí".
  about: [
    'Soy egresado de Ciencias de la Computación en Hermosillo, Sonora. Me enfoco en convertir procesos manuales y repetitivos en software útil, con especial atención a la claridad del código, la experiencia del usuario y la mantenibilidad a largo plazo.',
    'He trabajado desde aplicaciones de escritorio con Electron y Python hasta APIs con Node.js y plataformas web con Next.js. Me interesa resolver problemas concretos y documentar lo suficiente para que cualquier proyecto pueda seguir creciendo.'
  ],
  // Datos breves que se muestran junto a "Sobre mí". Añade o quita libremente.
  highlights: [
    { label: 'Ubicación', value: 'Hermosillo, Sonora' },
    { label: 'Formación', value: 'Ciencias de la Computación' },
    { label: 'Enfoque', value: 'Escritorio, APIs y web' }
  ],
  meta: {
    title: 'Malcom Navarro | Portafolio',
    description:
      'Portafolio de Malcom Navarro, egresado de Ciencias de la Computación. Proyectos en escritorio, APIs, seguridad y soluciones web.',
    lang: 'es-MX'
  }
};

// Redes y medios de contacto. Se usan en Hero, Contacto y Footer.
// `icon` debe existir en src/components/Icon.astro. Quita un elemento para ocultarlo en todo el sitio.
export const socials = [
  { label: 'Correo', handle: profile.email, href: `mailto:${profile.email}`, icon: 'mail' },
  { label: 'GitHub', handle: '@Mahynlo', href: profile.github, icon: 'github' },
  { label: 'LinkedIn', handle: 'Malcom Navarro', href: profile.linkedin, icon: 'linkedin' }
];

export const technologies = {
  Lenguajes: ['C++', 'CSS', 'HTML', 'JavaScript', 'Python', 'SQL', 'TypeScript'],
  Frameworks: [
    'CAI framework',
    'Electron',
    'Express',
    'Flet',
    'Flowbite',
    'Next.js',
    'Node.js',
    'p5.js',
    'React',
    'Tailwind CSS',
    'Vite'
  ],
  Herramientas: [
    'Arduino',
    'Azure AD',
    'Drizzle ORM',
    'Firebase',
    'Git',
    'GitHub',
    'Linux',
    'JSON Web Tokens',
    'Nmap',
    'ONNX Runtime',
    'OpenCV',
    'OpenStreetMap',
    'OSMnx',
    'PyMuPDF',
    'Scapy',
    'SerialPort',
    'Server-Sent Events',
    'Socket.IO',
    'SQLite',
    'Swagger',
    'Turso',
    'uv'
  ]
};
