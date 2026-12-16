/**
 * ============================================================================
 * GUÍA RÁPIDA: CÓMO AGREGAR UN NUEVO PROYECTO
 * ============================================================================
 * 
 * 1. Copia y pega la plantilla de abajo al inicio del arreglo `projects`.
 * 2. Completa los campos con la información de tu proyecto.
 * 3. (Opcional) Guarda la imagen en `public/images/projects/tu-imagen.png`.
 *    - Si no tienes imagen aún, déjalo como `image: ''` y el portafolio generará
 *      automáticamente una ficha de "SIN IMAGEN" con el nombre del proyecto.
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
 *   image: 'tu-imagen.png', // archivo en public/images/projects/ o '' para ficha sin imagen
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
    tagline: 'App de escritorio para comités de agua potable: padrón, lecturas por rutas, facturación, cobros y reportes.',
    category: 'Escritorio',
    description:
      'Aplicación de escritorio para Windows que digitaliza la operación de comités y organismos locales de agua potable: clientes, medidores, captura de lecturas por rutas, tarifas por rangos de consumo, facturación, pagos, convenios y reportes. Va en la versión 1.3.0 estable.',
    problem:
      'Los comités locales llevaban el padrón, las lecturas y los cobros en papel, con errores en los cálculos, pérdida de información y recibos que tardaban días. Además operan en zonas donde la conexión a internet no es confiable.',
    solution:
      'Construí una app con Electron y React que trabaja siempre contra una base SQLite local, con un servidor Express embebido donde vive la lógica de negocio. Genera recibos y reportes en PDF, organiza las rutas de lectura sobre un mapa sin conexión y, de forma opcional, mantiene una copia en la nube (Turso) que se actualiza sola.',
    highlights: [
      'Funciona sin internet: toda la operación diaria se hace contra la base local, con respaldos automáticos y restauración que se puede deshacer.',
      'Copia en la nube opcional y en un solo sentido: sube solo los cambios cada 15 minutos, se verifica a diario y nunca sobrescribe datos si detecta algo raro.',
      'Rutas de lectura sobre mapa sin conexión con Leaflet y el motor RutaCraftOSM; pruebas automatizadas por módulo con Playwright.'
    ],
    technologies: ['Electron', 'React', 'Vite', 'Tailwind CSS', 'HeroUI', 'SQLite', 'Express', 'Leaflet', 'pdfmake', 'Playwright', 'Turso'],
    image: 'agua-vp.jpg',
    github: 'https://github.com/Mahynlo/AGUA-VP',
    demo: null
  },
  {
    id: 'api-aguavp',
    featured: true,
    badge: 'Embebida',
    title: 'API de AguaVP',
    tagline: 'API REST empaquetada como módulo npm que corre dentro de la app de escritorio AguaVP.',
    category: 'Backend',
    description:
      'Servidor REST con toda la lógica del sistema de agua potable: clientes, medidores, rutas, tarifas, lecturas, facturación, pagos, deudores y convenios. Se distribuye como paquete npm (@aguavp/api-server) que la app de Electron arranca de forma local, y también puede ejecutarse sola para desarrollo.',
    problem:
      'Las reglas de negocio (tarifas, facturación, convenios, cortes) necesitaban vivir en un solo lugar, probado y versionado, separado de la interfaz, sin obligar al usuario a instalar ni mantener un servidor.',
    solution:
      'Diseñé una API con Express 5 y SQLite (better-sqlite3 + Drizzle ORM) que se publica como paquete y aplica sus migraciones al arrancar. Valida con Zod, autentica con JWT, notifica cambios por Server-Sent Events y documenta cada endpoint con OpenAPI/Swagger.',
    highlights: [
      'Se integra como dependencia: Electron la inicia con una sola llamada y ella crea la base, migra el esquema y prepara el usuario administrador.',
      'Espejo opcional en Turso Cloud en un solo sentido, con detección de cambios y protecciones para no sobrescribir la copia.',
      'Pruebas con node:test: unitarias, de sincronización y HTTP contra la app real; API versionada (/api/v2).'
    ],
    technologies: ['Node.js', 'Express', 'SQLite', 'Drizzle ORM', 'Zod', 'JSON Web Tokens', 'Server-Sent Events', 'Swagger / OpenAPI', 'Turso'],
    image: 'api-aguavp.png',
    github: 'https://github.com/Mahynlo/Api-AguaVp',
    demo: null
  },
  {
    id: 'pdf-manager',
    featured: true,
    badge: 'Todo en local',
    title: 'Extraer PDFs',
    tagline: 'Suite para ver, anotar, rellenar, censurar y manipular PDF en Windows, con OCR. Todo se procesa en tu equipo.',
    category: 'Escritorio',
    description:
      'Aplicación de escritorio para Windows (antes "PDF Manager") que reúne en una sola ventana un visor con anotaciones, sellos y firmas, formularios, OCR, censura de datos personales, combinar y extraer páginas, contraseñas y un asistente de IA en pruebas.',
    problem:
      'Para trabajar con PDF que tienen datos personales, la gente termina subiéndolos a convertidores en línea, lo que expone información sensible, o pagando editores comerciales caros.',
    solution:
      'La versión 0.2 usa una interfaz en Svelte dentro de una ventana de escritorio (pywebview + WebView2) con el backend en Python, y un solo motor de PDF: PDFium. El OCR corre con modelos de PaddleOCR sobre ONNX Runtime, sin servicios externos.',
    highlights: [
      'Censura que borra el contenido de verdad: frases, expresiones regulares y patrones como correos, teléfonos, RFC o CURP, revisando cada marca antes de aplicar.',
      'Formularios completos: rellenar, crear campos con sus propiedades y exportar o importar los datos en JSON.',
      'Asistente de IA opcional (Gemini, OpenAI u Ollama local) para resumir el documento y detectar datos sensibles.'
    ],
    technologies: ['Python', 'Svelte', 'TypeScript', 'pywebview', 'PDFium', 'ONNX Runtime', 'PaddleOCR', 'uv', 'Inno Setup'],
    image: 'pdf-manager.png',
    github: 'https://github.com/Mahynlo/pdf_manager',
    demo: null
  },
  {
    id: 'lcchub',
    featured: true,
    badge: 'Servicio Social',
    title: 'LCC Hub',
    tagline: 'Portal para estudiantes de Ciencias de la Computación de la UNISON, con acceso institucional y mapa curricular interactivo.',
    category: 'Web',
    description:
      'Portal web desarrollado como proyecto de Servicio Social (2024) para la Licenciatura en Ciencias de la Computación de la Universidad de Sonora. Concentra eventos, videos de egresados, oportunidades de proyectos y un portal de alumnos con su avance académico. Está en línea en lcc-hub.unison.mx.',
    problem:
      'La información del programa estaba dispersa y los estudiantes no tenían una forma clara de seguir su trayectoria: qué materias llevan aprobadas, cuáles siguen y cómo están seriadas.',
    solution:
      'Colaboré en el frontend con Next.js, React y TypeScript. El contenido público se administra desde un CMS; el portal de alumnos usa inicio de sesión institucional con Azure AD (MSAL) y datos académicos en Firebase Firestore.',
    highlights: [
      'Mapa interactivo de la seriación de materias (React Flow) que marca las aprobadas, reprobadas y por cursar.',
      'Portal de alumnos con acceso institucional mediante Azure AD: progreso, materias aprobadas y créditos.',
      'Secciones de eventos con calendario, "SoyLCC" con videos de egresados y una bolsa de proyectos y prácticas.'
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Azure AD (MSAL)', 'Firebase', 'React Flow'],
    image: 'lcchub.jpg',
    github: 'https://github.com/Mahynlo/lcchub-dev',
    demo: 'https://lcc-hub.unison.mx/home'
  },
  {
    id: 'rutacraft-osm',
    featured: false,
    badge: 'WebAssembly',
    title: 'RutaCraftOSM',
    tagline: 'Librería para calcular rutas de varias paradas por calles reales, sin internet y sin servidor de ruteo.',
    category: 'Geoespacial & C++',
    description:
      'Librería ligera que calcula rutas de múltiples puntos dentro de una zona (un municipio o una ciudad) usando calles de OpenStreetMap, sin instalar servidores como OSRM o Valhalla. El motor está en C++20 y se compila como ejecutable nativo y como WebAssembly; se distribuye como paquete npm.',
    problem:
      'AguaVP necesitaba generar las rutas de lectura de medidores en zonas rurales sin conexión, y montar un servidor de ruteo completo era excesivo para una app de escritorio.',
    solution:
      'Escribí un motor en C++20 con KD-Tree para ubicar cada parada en el grafo y A* sobre arreglos contiguos ordenados por la curva de Hilbert. Un paquete en TypeScript genera el grafo de cualquier zona desde OpenStreetMap y envuelve el motor para Node, Electron y el navegador.',
    highlights: [
      'Menos de 1 ms por ruta con el motor persistente; el módulo WebAssembly pesa 317 KB y da exactamente las mismas respuestas que el nativo.',
      'Reordena las paradas para recorrer menos distancia (63% a 74% menos en las pruebas) y da instrucciones en español calle por calle.',
      'Binarios para Windows, Linux y macOS compilados y probados en GitHub Actions, con demo en el navegador.'
    ],
    technologies: ['C++20', 'WebAssembly', 'TypeScript', 'Node.js', 'OpenStreetMap', 'CMake', 'GitHub Actions'],
    github: 'https://github.com/Mahynlo/RutaCraftOSM',
    demo: 'https://mahynlo.github.io/RutaCraftOSM/demo.html'
  },
  {
    id: 'agente-ciberseguridad',
    featured: false,
    badge: 'Seguridad Defensiva',
    title: 'Agente de Ciberseguridad (CLI)',
    tagline: 'Agente de IA en terminal que ejecuta herramientas de seguridad y explica los resultados en lenguaje simple.',
    category: 'Ciberseguridad',
    description:
      'Sistema de ciberseguridad basado en CAI (Cybersecurity AI) que permite pedirle a un agente de IA tareas como escanear la red, capturar tráfico o revisar logs, y recibir la interpretación de los resultados en palabras claras. Proyecto en equipo para la materia de Tópicos de IA.',
    problem:
      'Herramientas como Nmap o Scapy requieren conocer muchas opciones e interpretar salidas técnicas densas, y un comando mal elegido puede ser invasivo.',
    solution:
      'Participé en el desarrollo de un agente en Python sobre el framework CAI, conectado a un modelo de lenguaje (Gemini u OpenAI), con más de 8 herramientas propias. Antes de cualquier acción sensible pide confirmación explícita y deja todo registrado.',
    highlights: [
      'Confirmación obligatoria antes de ejecutar comandos sensibles como escaneos activos.',
      'Herramientas integradas: escaneo con Nmap, captura de tráfico con Scapy, consultas WHOIS y DNS y análisis de logs del sistema.',
      'Sesiones persistentes que se pueden buscar y reanudar, y registro de todas las acciones en JSON.'
    ],
    technologies: ['Python', 'CAI Framework', 'Gemini / OpenAI', 'Nmap', 'Scapy', 'Linux', 'uv'],
    github: 'https://github.com/El-du-ia/Proyecto-topicos-ia',
    demo: null
  },
  {
    id: 'seminario-redes',
    featured: false,
    badge: 'IoT',
    title: 'Monitoreo de sensores IoT',
    tagline: 'Estación de sensores con Arduino que transmite por radiofrecuencia a un panel web en tiempo real.',
    category: 'IoT & Redes',
    description:
      'Proyecto final del Seminario de Redes: un Arduino emisor lee temperatura, humedad, luz y humedad del suelo y envía los datos por radiofrecuencia a un Arduino receptor, que los pasa a un servidor en Node.js para mostrarlos y guardarlos.',
    problem:
      'Se necesitaba monitorear las condiciones de un lugar a distancia, sin cables entre los sensores y la computadora, y enterarse a tiempo cuando un valor se saliera de rango.',
    solution:
      'El emisor usa un DHT11, una fotorresistencia y un sensor de suelo, y transmite en binario con un módulo RF (VirtualWire). El receptor entrega las lecturas por puerto serie a un servidor Express, que las guarda en SQLite y las envía con Socket.IO a un panel con gráficas en p5.js.',
    highlights: [
      'Transmisión inalámbrica por radiofrecuencia entre dos Arduino, con aviso local por LED y zumbador cuando falla una lectura.',
      'Panel web con una gráfica en vivo por sensor, historial de lecturas y vista de configuración.',
      'Alertas por correo electrónico (Resend) e historial de alertas.'
    ],
    technologies: ['Arduino', 'C++', 'Node.js', 'Express', 'Socket.IO', 'SQLite', 'p5.js', 'Resend'],
    image: 'seminario-redes.png',
    github: 'https://github.com/Mahynlo/Prototipo_Seminario_de_Redes',
    demo: null
  },
  {
    id: 'torres-de-hanoi',
    featured: false,
    badge: 'Juego',
    title: 'Torres de Hanoi',
    tagline: 'Juego de consola en C++ del clásico rompecabezas, con gráficos ASCII a color y control con el teclado.',
    category: 'Algoritmos & Consola',
    description:
      'Versión jugable en la consola de Windows del rompecabezas de las Torres de Hanoi, hecha en C++ como proyecto de materia. Incluye menú, instrucciones y créditos.',
    problem:
      'El objetivo del proyecto era llevar un problema clásico de recursividad a una aplicación de consola interactiva y bien organizada.',
    solution:
      'Programé el juego en C++ separado en módulos (motor del juego, interfaz, arte y utilerías). Las torres y los discos se dibujan con caracteres y colores usando la API de consola de Windows, y se juega con las flechas o con WASD.',
    highlights: [
      'Partidas de 3 a 8 discos; más discos, más dificultad.',
      'Valida las reglas en cada movimiento: un disco a la vez y nunca uno grande sobre uno pequeño.',
      'Cuenta los movimientos y reta a resolverlo en el menor número posible.'
    ],
    technologies: ['C++', 'Windows Console API', 'Code::Blocks'],
    image: 'torres-de-hanoi.png',
    github: 'https://github.com/Mahynlo/Torres-De-Hanoi',
    demo: null
  }
];
