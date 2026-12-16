/**
 * ============================================================================
 * GUÍA RÁPIDA: CÓMO AGREGAR UN NUEVO PROYECTO
 * ============================================================================
 * 
 * 1. Copia y pega la plantilla de abajo al inicio del arreglo `projects`.
 * 2. Completa los campos con la información de tu proyecto.
 * 3. (Opcional) Guarda la imagen en `public/images/projects/tu-imagen.png`.
 *    - Si no tienes imagen aún, déjalo como `image: ''` y el portafolio generará
 *      automáticamente un banner visual elegante con gradiente y tipografía técnica.
 * 4. ¡Listo! Los filtros de categorías, el buscador y las tarjetas se actualizan solos.
 *
 * PLANTILLA PARA COPIAR:
 * 
 * {
 *   id: 'nombre-unico-del-proyecto',
 *   title: 'Nombre del Proyecto',
 *   tagline: 'Una frase de alto impacto que resume qué hace y su valor técnico',
 *   category: 'Escritorio', // Opciones: 'Escritorio', 'Backend', 'Web', 'Sistemas', 'Seguridad', 'IoT', etc.
 *   description: 'Explicación general en 2 o 3 líneas sobre el propósito y alcance del proyecto.',
 *   problem: '¿Qué problema del mundo real o reto técnico busca resolver?',
 *   solution: '¿Cómo lo resolviste técnica y funcionalmente?',
 *   highlights: [
 *     'Característica técnica destacada o decisión arquitectónica relevante.',
 *     'Métrica de rendimiento, optimización o beneficio concreto obtenido.',
 *     'Detalle clave de integración o tecnología implementada.'
 *   ],
 *   technologies: ['Tecnología 1', 'Tecnología 2', 'Tecnología 3'],
 *   github: 'https://github.com/Mahynlo/tu-repo', // null o enlace
 *   demo: null, // null o enlace desplegado
 *   image: 'tu-imagen.png', // archivo en public/images/projects/ o '' para banner generado
 *   featured: false, // true para que aparezca primero con badge destacado
 *   badge: 'Offline-First' // Opcional: texto para insignia personalizada
 * },
 */

/**
 * @typedef {Object} Project
 * @property {string} id - Identificador único en minúsculas y con guiones
 * @property {string} title - Nombre del proyecto
 * @property {string} tagline - Frase concisa de impacto técnico
 * @property {string} category - Categoría para filtros (se auto-generan)
 * @property {string} description - Resumen comprensible para cualquier lector
 * @property {string} [problem] - Problema específico o necesidad identificada
 * @property {string} [solution] - Solución técnica y arquitectónica desarrollada
 * @property {string[]} [highlights] - 2 a 3 puntos clave de impacto o innovación técnica
 * @property {string[]} technologies - Lista de herramientas y lenguajes utilizados
 * @property {string} [github] - URL del repositorio de código
 * @property {string} [demo] - URL de demostración o sitio web en producción
 * @property {string} [image] - Nombre del archivo de imagen en public/images/projects/
 * @property {boolean} [featured] - Si debe posicionarse al inicio como destacado
 * @property {string} [badge] - Insignia personalizada (ej: 'Offline-First', 'Open Source')
 * @property {boolean} [hidden] - true para ocultarlo temporalmente del portafolio
 */

/** @type {Project[]} */
export const projects = [
  {
    id: 'agua-vp',
    featured: true,
    badge: 'Offline-First',
    title: 'AGUA-VP',
    tagline: 'Sistema de escritorio para administración y facturación integral de comités de agua potable.',
    category: 'Escritorio',
    description:
      'Solución integral para digitalizar la gestión comunitaria de agua potable: padrón de clientes, lectura de medidores, esquemas tarifarios, emisión de recibos y reportería financiera.',
    problem:
      'Los comités locales operaban con registros manuales en papel y libretas, propiciando extravío de información contable, cobros inconsistentes y retrasos de días en la entrega de recibos a la comunidad.',
    solution:
      'Diseñé e implementé una aplicación de escritorio moderna con Electron y React respaldada por una base de datos local SQLite. El sistema funciona sin requerir conexión a internet y automatiza todo el flujo administrativo en pocos clics.',
    highlights: [
      'Arquitectura 100% offline-first con SQLite embebido para garantizar cero pérdida de datos en zonas rurales.',
      'Módulo de facturación automatizado que calcula cobros por consumo y genera recibos PDF listos para imprimir.',
      'Control de auditoría con historial cronológico de lecturas, pagos y balances deudores en tiempo real.'
    ],
    technologies: ['Electron', 'React', 'Vite', 'Tailwind CSS', 'Flowbite', 'SQLite', 'Node.js'],
    image: 'agua-vp.jpg',
    github: 'https://github.com/Mahynlo/AGUA-VP',
    demo: null
  },
  {
    id: 'api-aguavp',
    featured: true,
    badge: 'Real-Time Sync',
    title: 'API de AguaVP',
    tagline: 'Backend RESTful distribuido con eventos en tiempo real, replicación Turso y documentación OpenAPI.',
    category: 'Backend',
    description:
      'Servicio backend para la sincronización multi-sucursal y remota del ecosistema AguaVP, con control estricto de roles, WebSockets y respaldo en la nube.',
    problem:
      'La aplicación de escritorio requería comunicarse de manera segura con plataformas móviles y paneles de supervisión remota sin comprometer la integridad ni la privacidad de los registros fiscales.',
    solution:
      'Construí una API REST modular en Node.js y Express con autenticación robusta mediante JWT y control de acceso basado en roles (RBAC). Incorpora WebSockets y Server-Sent Events (SSE) para notificaciones instantáneas y persistencia con Drizzle ORM sobre SQLite con réplica en Turso.',
    highlights: [
      'Canales en tiempo real vía WebSockets y SSE para reflejar pagos y cortes de servicio al instante.',
      'Documentación interactiva exhaustiva bajo el estándar OpenAPI / Swagger para consumo ágil de clientes.',
      'Capa de persistencia desacoplada con Drizzle ORM y estrategia de respaldo distribuido en Turso.'
    ],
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
    github: 'https://github.com/Mahynlo/Api-AguaVp',
    demo: null
  },
  {
    id: 'pdf-manager',
    featured: true,
    badge: 'Privacidad Total',
    title: 'PDF Manager',
    tagline: 'Suite de escritorio para manipulación segura, OCR local con IA y anonimización de documentos.',
    category: 'Escritorio',
    description:
      'Herramienta de alto rendimiento en Python diseñada para visualizar, procesar por lotes, proteger con cifrado y redactar información confidencial en documentos PDF sin depender de la nube.',
    problem:
      'Subir documentos con datos personales o sensibles a convertidores online gratuitos vulnera la privacidad y normativas de datos; las alternativas de escritorio privativas suelen ser costosas o lentas.',
    solution:
      'Desarrollé una suite de escritorio basada en Flet y PyMuPDF, integrada con modelos locales ONNX Runtime y OpenCV. Permite reconocimiento óptico de caracteres (OCR), censura permanente de datos sensibles (PII), cifrado con contraseña y manipulación de páginas.',
    highlights: [
      'Procesamiento 100% en local: los documentos nunca abandonan el dispositivo del usuario, garantizando total privacidad.',
      'Detección y anonimización de texto con soporte de visión artificial mediante OpenCV y ONNX Runtime.',
      'Operaciones avanzadas de documentos: compresión, división, unión, extracción de tablas y metadatos.'
    ],
    technologies: ['Python', 'Flet', 'PyMuPDF', 'ONNX Runtime', 'OpenCV'],
    image: 'pdf-manager.png',
    github: 'https://github.com/Mahynlo/pdf_manager',
    demo: null
  },
  {
    id: 'lcchub',
    featured: true,
    badge: 'Colaborativo',
    title: 'LCC Hub',
    tagline: 'Plataforma comunitaria universitaria con autenticación institucional y mapa curricular interactivo.',
    category: 'Web',
    description:
      'Punto de encuentro digital para estudiantes y egresados de Ciencias de la Computación de la Universidad de Sonora, integrando oportunidades profesionales, directorio y mapa de ruta académica.',
    problem:
      'La comunidad universitaria carecía de un espacio centralizado para enterarse de eventos académicos, conectar con egresados en la industria y planificar visualmente la trayectoria de materias.',
    solution:
      'Colaboré en el desarrollo frontend con Next.js, React y TypeScript, integrando autenticación federada con Azure Active Directory (Azure AD), almacenamiento reactivo en Firebase y un visualizador gráfico del plan de estudios con requisitos.',
    highlights: [
      'Inicio de sesión institucional federado mediante Azure Active Directory para validar a miembros activos.',
      'Visualizador interactivo de avance curricular para simulación de trayectorias académicas y materias seriadas.',
      'Secciones comunitarias: bolsa de vacantes, galería de proyectos destacados y directorio de exalumnos.'
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Azure AD'],
    image: 'lcchub.jpg',
    github: 'https://github.com/Mahynlo/lcchub-dev',
    demo: null
  },
  {
    id: 'rutacraft-osm',
    featured: false,
    badge: 'High Performance',
    title: 'RutaCraftOSM',
    tagline: 'Motor de cálculo de rutas offline en C++17 indexado con KD-Trees y empaquetado para Node.js.',
    category: 'Geoespacial & C++',
    description:
      'Motor de navegación y enrutamiento geoespacial de alta velocidad que procesa topologías de OpenStreetMap en entornos completamente desconectados de internet.',
    problem:
      'El cálculo de rutas suele depender de servicios en la nube costosos, con latencias elevadas e inviables en aplicaciones de escritorio de misión crítica o áreas sin conectividad.',
    solution:
      'Construí una solución híbrida: pipeline de descarga y refinamiento de grafos viales en Python con OSMnx, motor central ultra-optimizado en C++17 con indexación espacial KD-Tree y algoritmo A*, y wrapper en TypeScript/npm para su consumo en Node.js y Electron.',
    highlights: [
      'Indexación espacial 2D mediante KD-Tree para resolución de nodos más cercanos en microsegundos.',
      'Algoritmo A* altamente optimizado sobre grafos dirigidos con pesos de velocidad y tipo de vía.',
      'Diseño modular con empaquetado npm para integración directa con aplicaciones frontend y de escritorio.'
    ],
    technologies: ['C++17', 'Python', 'TypeScript', 'OSMnx', 'uv', 'Electron', 'Node.js'],
    github: 'https://github.com/Mahynlo/RutaCraftOSM',
    demo: null
  },
  {
    id: 'agente-ciberseguridad',
    featured: false,
    badge: 'Seguridad Defensiva',
    title: 'Agente de Ciberseguridad (CLI)',
    tagline: 'Asistente de terminal interactivo para diagnóstico de redes, auditoría guiada y análisis de logs.',
    category: 'Ciberseguridad',
    description:
      'Herramienta CLI inteligente que guía al auditor en tareas de reconocimiento, análisis de paquetes de red y detección de vectores de riesgo con mecanismos de salvaguarda.',
    problem:
      'Correr herramientas de red manuales (Nmap, Scapy) requiere memorizar docenas de banderas complejas, interpretar salidas densas y extremar precauciones para no disparar alertas o acciones invasivas indeseadas.',
    solution:
      'Participé en el desarrollo de un asistente CLI en Python estructurado con CAI framework. Orquesta utilidades de escaneo, solicita confirmaciones explícitas antes de ejecutar acciones de red, parsea resultados y ofrece explicaciones comprensibles.',
    highlights: [
      'Guardrails de seguridad interactivos: confirmación explícita previa a cualquier escaneo activo de puertos.',
      'Módulo de diagnóstico integral: inspección de paquetes con Scapy, escaneo Nmap, consultas DNS y WHOIS.',
      'Persistencia de sesiones de auditoría y reportes estructurados para documentación técnica.'
    ],
    technologies: ['Python', 'Linux', 'Nmap', 'Scapy', 'uv'],
    github: 'https://github.com/El-du-ia/Proyecto-topicos-ia',
    demo: null
  },
  {
    id: 'seminario-redes',
    featured: false,
    badge: 'IoT & Telemetría',
    title: 'Prototipo Seminario de Redes',
    tagline: 'Sistema de telemetría IoT con Arduino, streaming Socket.IO y visualización interactiva en p5.js.',
    category: 'IoT & Redes',
    description:
      'Plataforma de captura y visualización de señales electrónicas en tiempo real, uniendo hardware físico con una interfaz web dinámica para análisis de laboratorio.',
    problem:
      'El monitoreo de señales analógicas de circuitos requería instrumentos físicos costosos en laboratorio y no permitía transmitir ni almacenar las series temporales para análisis remoto.',
    solution:
      'Implementé un pipeline completo: microcontrolador Arduino recolectando muestras, servidor en Node.js/Express leyendo el puerto serie y transmitiendo vía WebSockets (Socket.IO), almacenamiento local en SQLite y dashboard interactivo en p5.js.',
    highlights: [
      'Transmisión de telemetría bidireccional continua con latencia imperceptible.',
      'Visualizador dinámico basado en p5.js para trazado de ondas y estados de circuitos en el navegador.',
      'Registro histórico de pruebas en base de datos SQLite para su posterior cotejo y análisis.'
    ],
    technologies: ['JavaScript', 'Node.js', 'Express', 'Socket.IO', 'SQLite', 'p5.js', 'Arduino'],
    image: 'seminario-redes.png',
    github: 'https://github.com/Mahynlo/Prototipo_Seminario_de_Redes',
    demo: null
  },
  {
    id: 'torres-de-hanoi',
    featured: false,
    badge: 'Algoritmos',
    title: 'Torres de Hanoi',
    tagline: 'Simulador algorítmico interactivo en C++ con resolución recursiva óptima y visualización en terminal.',
    category: 'Algoritmos & Consola',
    description:
      'Implementación del puzzle clásico de las Torres de Hanoi en C++ moderno, orientado a la demostración interactiva de conceptos de recursividad, estructuras de datos y complejidad computacional.',
    problem:
      'Comprender la recursividad matemática y la gestión de pilas de datos en memoria resulta abstracto sin una herramienta interactiva paso a paso.',
    solution:
      'Programé un juego de consola modular en C++ con verificación estricta de reglas lógicas, modo de resolución automática paso a paso que ejecuta el árbol recursivo de complejidad O(2^n) y representación gráfica en la consola.',
    highlights: [
      'Estructura de datos basada en pilas (LIFO) para garantizar la integridad física de los discos.',
      'Motor de resolución óptima que ilustra paso a paso la secuencia mínima de movimientos.',
      'Menú interactivo con selector dinámico de discos, temporizador y cálculo de puntuación.'
    ],
    technologies: ['C++'],
    image: 'torres-de-hanoi.png',
    github: 'https://github.com/Mahynlo/Torres-De-Hanoi',
    demo: null
  }
];
