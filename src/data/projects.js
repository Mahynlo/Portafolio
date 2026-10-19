/*
 * Lista de proyectos. Para AÑADIR uno, copia esta plantilla al arreglo:
 *
 *   {
 *     id: 'mi-proyecto',              // único, en minúsculas
 *     title: 'Mi proyecto',
 *     category: 'Web',                // las categorías del filtro se generan solas
 *     description: 'Resumen de una línea.',
 *     problem: '...',                 // opcional (se muestra en "Ver más")
 *     contribution: '...',            // opcional
 *     technologies: ['React', 'Node.js'],
 *     image: 'mi-proyecto.png',       // opcional: archivo en public/images/projects/
 *     github: 'https://github.com/...', // opcional
 *     demo: 'https://...',            // opcional
 *     featured: true,                 // opcional: aparece primero con etiqueta "Destacado"
 *     hidden: true                    // opcional: lo oculta sin borrarlo
 *   }
 *
 * Para QUITAR uno, bórralo o márcalo con `hidden: true`.
 */
export const projects = [
  {
    id: 'agua-vp',
    featured: true,
    title: 'AGUA-VP',
    category: 'Escritorio',
    description: 'Aplicación de escritorio para administrar comités de agua potable, desde clientes hasta recibos y reportes.',
    problem:
      'Los comités de agua potable gestionan lecturas, facturación y cobros en papel, lo que retrasa el servicio y genera pérdida de datos.',
    contribution:
      'Diseñé una app de escritorio que digitaliza el ciclo completo: clientes, medidores, lecturas, tarifas, pagos, recibos y reportes, almacenando todo en SQLite local.',
    technologies: ['Electron', 'React', 'Vite', 'Tailwind CSS', 'Flowbite', 'SQLite', 'Node.js'],
    image: 'agua-vp.jpg',
    github: 'https://github.com/Mahynlo/AGUA-VP'
  },
  {
    id: 'api-aguavp',
    title: 'API de AguaVP',
    category: 'Backend',
    description: 'API REST versionada para sincronizar datos de Agua-VP con autenticación, eventos en tiempo real y documentación.',
    problem:
      'La app de escritorio necesitaba sincronizar y acceder a sus datos de forma segura y remota.',
    contribution:
      'Construí una API REST versionada con autenticación JWT, WebSockets, Server-Sent Events, roles y documentación Swagger, usando SQLite y respaldo en Turso.',
    technologies: [
      'Node.js',
      'Express',
      'SQLite',
      'Drizzle ORM',
      'Turso',
      'Socket.IO',
      'Server-Sent Events',
      'JSON Web Tokens',
      'Swagger'
    ],
    image: 'api-aguavp.png',
    github: 'https://github.com/Mahynlo/Api-AguaVp'
  },
  {
    id: 'pdf-manager',
    featured: true,
    title: 'PDF Manager',
    category: 'Escritorio',
    description: 'Aplicación de escritorio para visualizar, proteger, editar y manipular archivos PDF de forma sencilla.',
    problem:
      'Gestionar PDFs de forma segura requiere herramientas separadas para ver, proteger, combinar, censurar y extraer contenido.',
    contribution:
      'Desarrollé una app de escritorio con visor, protección por contraseña, desbloqueo, censura de información sensible, OCR, anotaciones, fusión y extracción de datos.',
    technologies: ['Python', 'Flet', 'PyMuPDF', 'ONNX Runtime', 'OpenCV'],
    image: 'pdf-manager.png',
    github: 'https://github.com/Mahynlo/pdf_manager'
  },
  {
    id: 'lcchub',
    featured: true,
    title: 'LCC Hub',
    category: 'Web',
    description: 'Portal web para la comunidad LCC de la Universidad de Sonora.',
    problem:
      'La comunidad LCC de la Universidad de Sonora necesitaba un punto central de información, eventos y seguimiento académico.',
    contribution:
      'Colaboré en el frontend del portal, integrando eventos, galería de egresados, bolsa de oportunidades, autenticación con Azure AD y un mapa de progreso académico.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Azure AD'],
    image: 'lcchub.jpg',
    github: 'https://github.com/Mahynlo/lcchub-dev'
  },
  {
    id: 'rutacraft-osm',
    title: 'RutaCraftOSM',
    category: 'Geoespacial',
    description: 'Motor de navegación offline construido con datos de OpenStreetMap.',
    problem:
      'Planear rutas offline con OpenStreetMap requiere un motor rápido y un pipeline confiable de datos geográficos.',
    contribution:
      'Creé un motor de navegación offline: preparación de grafos en Python, motor C++17 con KD-Tree y A*, y wrapper TypeScript/npm para integrarlo en Electron/Node.js.',
    technologies: ['C++17', 'Python', 'TypeScript', 'OSMnx', 'uv', 'Electron', 'Node.js'],
    github: 'https://github.com/Mahynlo/RutaCraftOSM'
  },
  {
    id: 'agente-ciberseguridad',
    title: 'Agente de ciberseguridad',
    category: 'Seguridad',
    description: 'Agente CLI de ciberseguridad que interpreta y ejecuta herramientas de análisis de forma guiada.',
    problem:
      'Interpretar salidas técnicas de seguridad y ejecutar herramientas sensibles de forma segura consume tiempo y requiere precaución.',
    contribution:
      'Participé en un agente CLI basado en CAI que integra Nmap, Scapy, WHOIS, DNS y análisis de logs; pide confirmación, explica resultados y guarda sesiones.',
    technologies: ['Python', 'Linux', 'Nmap', 'Scapy', 'uv'],
    github: 'https://github.com/El-du-ia/Proyecto-topicos-ia'
  },
  {
    id: 'seminario-redes',
    title: 'Prototipo Seminario de Redes',
    category: 'Redes',
    description: 'Prototipo de monitoreo de circuitos con Arduino y visualización web en tiempo real.',
    problem:
      'Representar datos de un circuito físico en tiempo real para el seminario de redes requería unir hardware y software.',
    contribution:
      'Desarrollé un prototipo con Arduino, servidor Node/Express, SQLite y visualización p5/Socket.IO para monitorear el circuito.',
    technologies: ['JavaScript', 'Node.js', 'Express', 'Socket.IO', 'SQLite', 'p5.js', 'Arduino'],
    image: 'seminario-redes.png',
    github: 'https://github.com/Mahynlo/Prototipo_Seminario_de_Redes'
  },
  {
    id: 'torres-de-hanoi',
    title: 'Torres de Hanoi',
    category: 'Consola',
    description: 'Juego de consola en C++ para resolver el puzzle de las Torres de Hanoi.',
    problem:
      'Practicar recursividad y lógica algorítmica de forma interactiva.',
    contribution:
      'Programé el juego en C++ con menú de consola: elegir cantidad de discos, jugar, consultar instrucciones y ver créditos.',
    technologies: ['C++'],
    image: 'torres-de-hanoi.png',
    github: 'https://github.com/Mahynlo/Torres-De-Hanoi'
  }
];
