export const profile = {
  name: 'Malcom Navarro',
  title: 'Desarrollador de Software • Ciencias de la Computación',
  location: 'Hermosillo, Sonora, México',
  status: 'Disponible para proyectos y desarrollo',
  email: 'tu-correo@ejemplo.com',
  github: 'https://github.com/Mahynlo',
  linkedin: 'https://www.linkedin.com/in/malcom-navarro-614734232/',
  // Reemplaza '' por la URL absoluta o ruta relativa a la base (ej. 'images/photo.jpg').
  // Deja '' para mostrar un avatar con tus iniciales.
  photo: '',
  summary:
    'Egresado de Ciencias de la Computación especializado en ingeniería de software: aplicaciones de escritorio robustas, APIs distribuidas y plataformas web de alto rendimiento. Enfoque riguroso en optimización algorítmica, arquitectura offline-first y código mantenible.',
  // Cada elemento es un párrafo de la sección "Sobre mí".
  about: [
    'Soy egresado de Ciencias de la Computación en Hermosillo, Sonora. Mi objetivo es convertir procesos manuales complejos y vulnerables en software intuitivo, seguro y de alto rendimiento, aplicando principios sólidos de ingeniería en cada etapa del desarrollo.',
    'Cuento con experiencia en proyectos de diversa escala: desde motores geoespaciales en C++17 con estructuras espaciales KD-Trees y suites de escritorio en Python con IA para documentos confidenciales, hasta APIs REST en Node.js con replicación en tiempo real y aplicaciones web colaborativas con Next.js y Azure AD.',
    'Me apasiona diseñar arquitecturas resilientes con enfoque offline-first, documentar exhaustivamente las decisiones técnicas bajo estándares abiertos (Swagger/OpenAPI) y escribir código claro y modular que facilite la evolución del producto a largo plazo.'
  ],
  // Datos y métricas clave que se muestran junto a "Sobre mí".
  highlights: [
    { label: 'Formación', value: 'Lic. en Ciencias de la Computación', detail: 'Fundamentos algorítmicos sólidos' },
    { label: 'Especialidad', value: 'Escritorio, APIs y Sistemas', detail: 'Offline-First y alto rendimiento' },
    { label: 'Stack Core', value: 'C++, Python, TypeScript, Node.js', detail: 'Bases de datos SQL y NoSQL' },
    { label: 'Ubicación', value: 'Hermosillo, Sonora, México', detail: 'Modalidad remota o presencial' }
  ],
  meta: {
    title: 'Malcom Navarro | Portafolio de Ingeniería de Software',
    description:
      'Portafolio de Malcom Navarro, egresado de Ciencias de la Computación. Especialista en aplicaciones de escritorio, APIs, algoritmos en C++ y soluciones web.',
    lang: 'es-MX'
  }
};

// Redes y medios de contacto. Se usan en Hero, Contacto y Footer.
export const socials = [
  { label: 'Correo', handle: profile.email, href: `mailto:${profile.email}`, icon: 'mail' },
  { label: 'GitHub', handle: '@Mahynlo', href: profile.github, icon: 'github' },
  { label: 'LinkedIn', handle: 'Malcom Navarro', href: profile.linkedin, icon: 'linkedin' }
];

export const technologies = {
  'Lenguajes & Core': [
    'C++17',
    'Python',
    'TypeScript',
    'JavaScript (ES6+)',
    'SQL',
    'HTML5',
    'CSS3'
  ],
  'Backend & Arquitectura': [
    'Node.js',
    'Express',
    'Drizzle ORM',
    'SQLite',
    'Turso',
    'Socket.IO',
    'Server-Sent Events',
    'JSON Web Tokens',
    'Swagger / OpenAPI',
    'REST APIs'
  ],
  'Escritorio & Frontend': [
    'Electron',
    'React',
    'Next.js',
    'Flet',
    'Tailwind CSS',
    'Vite',
    'Flowbite',
    'p5.js'
  ],
  'Algoritmos, Datos & Herramientas': [
    'KD-Trees & A*',
    'PyMuPDF',
    'ONNX Runtime',
    'OpenCV',
    'OSMnx / OpenStreetMap',
    'Nmap & Scapy',
    'Azure AD',
    'Firebase',
    'Git & GitHub',
    'Linux',
    'uv'
  ]
};
