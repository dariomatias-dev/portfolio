import type { ContentCopy } from "../types";

/** Spanish content, translated from Brazilian Portuguese. */
export const es = {
  profile: {
    role: "Desarrollador Full Cycle",
    location: "Areial, Paraíba, Brasil",
    education:
      "Tecnólogo en Análisis y Desarrollo de Sistemas, IFPB (2024 a 2026)",
    mailSubject: "Contacto desde el portafolio",
  },
  areas: {
    web: {
      title: "Web",
      text: "Aplicaciones y sitios de producto con Next.js y TypeScript, que abarcan rutas, formularios, autenticación y consumo de APIs propias.",
    },
    mobile: {
      title: "Móvil",
      text: "Aplicaciones Flutter para Android, iOS, web y escritorio, con organización feature-first, MVVM y persistencia local. Publicación en Google Play.",
    },
    backend: {
      title: "Backend",
      text: "APIs HTTP y servicios en Go, Java y Node.js, con modelado relacional, autenticación e integración con servicios externos.",
    },
    oss: {
      title: "Open Source",
      text: "Paquetes de Flutter y Go publicados, con API pública documentada, ejemplos y control de versiones.",
    },
  },
  cycle: {
    understand: {
      verb: "Entender",
      title: "El problema antes que la solución",
      text: "Empiezo por el dominio: quién lo usa, qué necesita resolver y qué reglas sostienen el negocio. De ahí salen los requisitos y el modelo de datos.",
      proof: [
        {
          label: "My Commerce",
          detail:
            "SaaS modelado a partir de la rutina de pequeños emprendedores",
        },
        {
          label: "SQL Studio",
          detail: "Esquemas listos con datos iniciales para estudiar",
        },
      ],
    },
    design: {
      verb: "Diseñar",
      title: "Arquitectura e interfaz",
      text: "Defino límites, capas y flujos antes de la primera pantalla. MVVM, Clean Architecture y feature-first para crecer sin reescribir.",
      proof: [
        {
          label: "Academic Planner",
          detail: "Referencia de arquitectura para apps medianas y grandes",
        },
        {
          label: "Agent Skills",
          detail: "Design system, rutas y pruebas documentados como estándar",
        },
      ],
    },
    build: {
      verb: "Construir",
      title: "Web, móvil y backend",
      text: "Desarrollo el producto de punta a punta: interfaces en Next.js, apps en Flutter y APIs en Spring Boot y Go sobre bases de datos relacionales.",
      proof: [
        {
          label: "My Commerce",
          detail: "API en Spring Boot que sirve al panel en Next.js",
        },
        {
          label: "Music App",
          detail:
            "Reproducción en segundo plano y base de datos local offline-first",
        },
      ],
    },
    validate: {
      verb: "Validar",
      title: "La calidad como requisito",
      text: "Las pruebas unitarias y de punta a punta, la auditoría de accesibilidad y las políticas de seguridad forman parte de la entrega, no de una etapa posterior.",
      proof: [
        {
          label: "MacDocs",
          detail: "Vitest, Playwright, axe y Content Security Policy",
        },
        {
          label: "Flutter Result",
          detail: "Errores modelados explícitamente en lugar de excepciones",
        },
      ],
    },
    ship: {
      verb: "Entregar",
      title: "Del build a la tienda",
      text: "Build de release, publicación en tiendas, contenedores y despliegue. El producto solo existe cuando llega a las manos de quien lo usa.",
      proof: [
        {
          label: "Flutter Guide",
          detail: "Publicado en Google Play, con sitio oficial",
        },
        {
          label: "Paquetes",
          detail: "Publicados en pub.dev y pkg.go.dev",
        },
      ],
    },
    evolve: {
      verb: "Evolucionar",
      title: "Mantener y mejorar",
      text: "Control de versiones, documentación, internacionalización y betas con usuarios reales. El buen software es el que sigue siendo fácil de cambiar.",
      proof: [
        {
          label: "SQL Studio",
          detail: "Beta cerrada e interfaz en tres idiomas",
        },
        {
          label: "Paquetes",
          detail: "API pública documentada, ejemplos y versiones",
        },
      ],
    },
  },
  layers: {
    interface: {
      label: "Interfaz",
      caption:
        "Donde el usuario toca el producto. Componentes tipados, rutas, estados de carga y accesibilidad tratados como requisito.",
    },
    mobile: {
      label: "Móvil",
      caption:
        "Apps Flutter multiplataforma con MVVM, Riverpod, navegación tipada con go_router y arquitectura feature-first.",
    },
    services: {
      label: "Servicios",
      caption:
        "APIs REST con contratos claros, autenticación y capas bien separadas, del controlador al repositorio.",
    },
    data: {
      label: "Datos",
      caption:
        "Modelado relacional, consultas explícitas y persistencia local para experiencias offline-first.",
    },
    infra: {
      label: "Infra",
      caption:
        "Entornos reproducibles, control de versiones disciplinado y automatización del camino a producción.",
    },
  },
  stats: {
    experienceYears: "años con apps en producción",
    publishedApps: "apps publicadas en Google Play",
    packages: "paquetes open source publicados",
    repositories: "repositorios públicos en GitHub",
  },
  projects: {
    elevasign: {
      kind: "App móvil en Media4ALL",
      summary:
        "Plataforma de firma digital con validez jurídica, que las empresas usan para gestionar contratos y documentos. En la aplicación, llevo todo eso al celular: firmar, seguir y organizar documentos desde cualquier lugar.",
      highlight:
        "Estoy en el proyecto desde las primeras versiones: empecé como pasante y hoy trabajo como desarrollador full stack.",
      features: [
        "Firma con certificado ICP-Brasil, firma electrónica, token y aceptación digital.",
        "Seguimiento de los documentos pendientes y del avance de cada firma.",
        "Paneles con indicadores de los documentos y las firmas.",
        "Resumen inteligente, con preguntas y respuestas sobre el documento.",
      ],
      caseStudy: {
        problem:
          "Las empresas y sus colaboradores necesitaban firmar documentos con validez jurídica y seguir procesos sin depender de la computadora. El desafío era llevar la plataforma al celular sin renunciar a la seguridad ni a la claridad.",
        decisions: [
          "Organizo las funcionalidades en capas, para que las reglas de negocio, los datos y las pantallas evolucionen sin estorbarse.",
          "Escribo pruebas automatizadas para los recorridos principales de la app.",
          "Mantengo la app preparada para más de un idioma.",
        ],
        architecture:
          "La app está hecha en Flutter, con Riverpod para el estado y el código organizado por funcionalidad.",
        challenges: [
          "Cuidar flujos en los que un error sale caro, como el certificado digital, la biometría facial y la prueba de vida.",
          "Integrar recursos nativos, como la cámara y las notificaciones, en Android y en iOS.",
          "Hacer evolucionar la app con el producto en uso, sin perjudicar a quienes dependen de ella a diario.",
        ],
        result: [
          "Una aplicación publicada en Google Play, que acompaño desde la primera versión.",
          "Más de 5 mil descargas en Google Play.",
        ],
      },
    },
    "sql-studio": {
      kind: "App Android offline-first",
      summary:
        "Creé SQL Studio para quien quiere practicar SQL sin instalar nada y sin necesitar internet. La app trae bases de datos de ejemplo, un editor para escribir consultas y una consola que muestra el resultado al instante.",
      highlight:
        "Cuando una consulta falla, el error aparece con claridad, y la base de datos vuelve a su estado original con un toque. La interfaz está en portugués, inglés y español.",
      features: [
        "Bases de datos de ejemplo listas para consultar, cada una con su estructura y sus datos.",
        "Un editor con resaltado de sintaxis y modo de pantalla completa, para escribir con comodidad.",
        "Visualización de la estructura de la base de datos sin escribir SQL.",
        "Sugerencias de consultas, de las más simples a las más avanzadas, para quien está empezando.",
        "Interfaz en tres idiomas y tema claro, oscuro o del sistema.",
      ],
    },
    "my-commerce": {
      kind: "SaaS · proyecto académico",
      summary:
        "Una plataforma para que pequeños emprendedores creen y gestionen su propia tienda online. Desarrollé el proyecto solo en el IFPB, para tres asignaturas a la vez: Desarrollo de Aplicaciones Web II, Bases de Datos II y Análisis y Diseño de Sistemas.",
      highlight:
        "Me encargué de todo, del modelado al panel: una API en Spring Boot documentada con Swagger, un panel en Next.js y cada tipo de dato guardado donde tiene más sentido, con PostgreSQL, Redis, MinIO y MongoDB.",
      features: [
        "Tres perfiles de acceso: cliente, dueño de la tienda y administrador, cada uno viendo solo lo que necesita.",
        "Desde el panel, el dueño de la tienda crea y gestiona tiendas, productos y pedidos.",
        "Imágenes de tiendas y productos guardadas en un servicio de archivos propio (MinIO).",
        "Estructura de la base de datos versionada, con las reglas más importantes aplicadas directamente en PostgreSQL.",
        "Un solo comando levanta la base de datos, la API y el panel juntos, con Docker.",
      ],
      caseStudy: {
        problem:
          "Muchos pequeños emprendedores quieren vender por internet, pero no tienen conocimientos técnicos para montar una tienda. Al mismo tiempo, yo necesitaba un proyecto que cumpliera con tres asignaturas del IFPB: análisis y diseño, bases de datos y desarrollo web.",
        decisions: [
          "Separé el sistema en una API en Spring Boot, documentada con Swagger, y un panel en Next.js que la consume.",
          "Elegí un almacenamiento para cada tipo de dato: PostgreSQL para el núcleo, Redis para caché y sesiones, MinIO para imágenes y MongoDB para registros de uso.",
          "Puse las reglas más importantes directamente en la base de datos y versioné toda la estructura con Liquibase.",
          "Definí tres perfiles de acceso desde el inicio: cliente, dueño de la tienda y administrador.",
        ],
        architecture:
          "La API y el panel están en el mismo repositorio. Con Docker Compose, PostgreSQL, Redis, MinIO y MongoDB se levantan juntos, y un solo comando inicia la base de datos, la API y el panel.",
        challenges: [
          "Mantener cuatro servicios de datos funcionando bien juntos, cada uno con una responsabilidad clara.",
          "Llevar lo que modelé en la asignatura de análisis hasta la base de datos y la interfaz, sin perder la coherencia entre las tres asignaturas.",
        ],
        result: [
          "Un sistema completo, de la base de datos al panel, que cualquier persona puede ejecutar con un comando.",
          "Documentación de cada parte y de la API, con el paso a paso para instalar y ejecutar.",
        ],
      },
    },
    "adilson-hair-stylist": {
      kind: "Sitio para un salón de belleza",
      summary:
        "Sitio que creé para un salón de belleza de Areial (Paraíba), pensado para llevar al visitante a reservar: servicios con precios, horarios, ubicación, galería, preguntas frecuentes y un formulario que arma el mensaje y abre WhatsApp.",
      highlight:
        "Está en línea con dominio propio. Confirmé cada dato con el dueño del salón y pensé el diseño primero para el celular, de donde viene la mayoría de los clientes.",
      features: [
        "Un formulario de reserva que arma el mensaje y abre el WhatsApp del salón.",
        "Servicios con precios, horarios de atención y aviso de abierto o cerrado.",
        "Galería, preguntas frecuentes y ubicación con ruta en Google Maps.",
        "Preparado para posicionarse bien en buscadores y verse bien al compartirse en redes sociales.",
      ],
    },
    avero: {
      kind: "Concepto de tienda online",
      summary:
        "Un concepto de tienda de electrónicos pensado para la forma brasileña de comprar: cuotas, envío por código postal y total con Pix aparecen exactamente donde la persona espera encontrarlos.",
      highlight:
        "Lo creé para explorar qué hace que una tienda online sea fácil de usar, del escaparate al carrito.",
      features: [
        "Carrusel destacado, menú de departamentos y una búsqueda que sugiere mientras escribes.",
        "Ofertas relámpago con cuenta regresiva y vitrinas que se desplazan al arrastrar.",
        "Catálogo en cuadrícula o lista, con filtros que quedan en la dirección de la página para compartir una búsqueda lista.",
        "Página de producto con galería por color, zoom, cuotas y envío por código postal.",
        "Carrito con deshacer, guardar para después, cupón y total con Pix o tarjeta.",
      ],
    },
    zenite: {
      kind: "Concepto de tienda online",
      summary:
        "Un concepto de tienda de drones hecho para ayudar a quien no sabe cuál elegir. Usé los datos de las fichas técnicas oficiales de DJI para que cada comparación sea fiel al producto real.",
      highlight:
        "Quien visita puede comparar modelos, recibir una recomendación y descubrir qué accesorios sirven para su propio dron.",
      features: [
        "Comparación de hasta cuatro drones lado a lado, con la selección guardada en la dirección de la página.",
        "Un asistente que recomienda el dron ideal según el uso, el presupuesto y la experiencia.",
        "Búsqueda de accesorios compatibles y kits que entran al carrito de una vez.",
        "Guías de vuelo y un resumen de la normativa brasileña para quien está empezando.",
        "Carrito, favoritos, checkout y área de cuenta con pedidos y direcciones.",
      ],
    },
    "verde-fitness": {
      kind: "Concepto de sitio para gimnasio",
      summary:
        "Un sitio de una sola página para un gimnasio, que responde lo que la persona quiere saber antes de inscribirse: modalidades, instalaciones, entrenadores, planes y cómo agendar la primera visita por WhatsApp.",
      features: [
        "Modalidades destacadas, que controlas con clic, toque o teclado.",
        "Instalaciones, entrenadores con acceso directo a WhatsApp y planes con el principal resaltado.",
        "Testimonios en movimiento, preguntas frecuentes y un botón de WhatsApp siempre a mano.",
        "Pruebas automatizadas y verificación de accesibilidad.",
      ],
    },
    "flutter-guide": {
      kind: "App educativa",
      summary:
        "Una aplicación para aprender Flutter en la práctica: cada ejemplo se ejecuta dentro de la propia app, junto al código que lo genera. Está publicada en Google Play desde 2024, y sigo cuidándola desde entonces.",
      features: [
        "Un catálogo de widgets, funciones y paquetes, cada uno con código y una demostración interactiva.",
        "Temas para los ejemplos de código, favoritos y búsqueda.",
        "Interfaz en portugués, inglés y español, con tema claro y oscuro.",
      ],
    },
    "go-pkg": {
      kind: "Plataforma web",
      summary:
        "Elegir un paquete de Go suele exigir varias pestañas abiertas. En Go PKG reuní todo en un solo lugar: búsqueda, detalles de cada paquete, comparación lado a lado y un asistente con inteligencia artificial.",
      features: [
        "Búsqueda con filtros por categoría y orden por estrellas, forks o actualización.",
        "Página de cada paquete con documentación, versiones, historial de releases y nota de calidad.",
        "Comparación de varios paquetes lado a lado y favoritos guardados en el navegador.",
        "Gopher AI: un asistente con inteligencia artificial (Gemini) que explica paquetes, genera ejemplos y responde dudas sobre Go.",
        "Resumen de cada paquete generado por IA y tema claro y oscuro.",
      ],
      caseStudy: {
        problem:
          "Para elegir un paquete de Go, siempre terminaba reuniendo información de varios lugares: estrellas, licencia, versiones, releases y calidad del código. Quise crear un lugar que reuniera todo eso, como una alternativa práctica a pkg.go.dev.",
        decisions: [
          "Combiné tres fuentes de datos: la API de GitHub, el repositorio oficial de módulos de Go y Go Report Card.",
          "Dejé las claves de acceso, como las de GitHub y Gemini, solo en el servidor, lejos del navegador.",
          "Organicé el código en capas con dependencias en un solo sentido, lo que mantiene la lógica fácil de probar.",
          "Validé las respuestas de la API y estandaricé la forma de reportar errores.",
        ],
        architecture:
          "Next.js con renderizado en el servidor y la caché del propio framework. Una ruta especial acepta rutas de paquetes con barras, como golang.org/x/net, y Gopher AI usa Gemini con el contexto del paquete que estás viendo.",
        challenges: [
          "Manejar los límites y fallas de tres servicios externos sin que la página se rompa para quien la usa.",
          "Darle a la IA el contexto adecuado, para que responda sobre el paquete abierto o sobre Go en general.",
        ],
        result: [
          "Una plataforma en línea, con búsqueda, comparación, favoritos y resúmenes generados por IA.",
          "Pruebas automatizadas unitarias y de punta a punta, incluida la accesibilidad.",
          "Documentación de arquitectura, seguridad y contribución en tres idiomas.",
        ],
      },
    },
    "mac-docs": {
      kind: "Documentación de estudio",
      summary:
        "Transformé el contenido de Matemática Aplicada a la Computación en un sitio de estudio fácil de navegar, con fórmulas, búsqueda y componentes interactivos para practicar.",
      features: [
        "Cada página de contenido se convierte automáticamente en ruta, elemento de menú y resultado de búsqueda.",
        "Fórmulas matemáticas y componentes interactivos, como paso a paso, demostraciones y calculadoras de conjuntos y matrices.",
        "Un índice que acompaña tu lectura, tiempo estimado y requisitos previos de cada página.",
        "Notas por página guardadas en tu navegador, con búsqueda, exportación y deshacer.",
        "Pruebas automatizadas, auditoría de accesibilidad y políticas de seguridad configuradas.",
      ],
    },
    "music-app": {
      kind: "App Android offline-first",
      summary:
        "Un reproductor de música que convierte los archivos de tu celular en una biblioteca organizada, con playlists, letras y estadísticas de escucha.",
      features: [
        "La biblioteca se arma a partir de los archivos del dispositivo, con pistas, álbumes, artistas y portadas.",
        "Reproducción sin pausas entre pistas, transición suave, velocidad ajustable y temporizador, con controles en la notificación.",
        "Playlists que reorganizas arrastrando, favoritos, búsqueda y letras.",
        "Control del almacenamiento por carpeta y estadísticas de lo que más escuchas.",
        "Interfaz en cuatro idiomas, tema claro y oscuro y etiquetas para lectores de pantalla.",
      ],
    },
    "catch-the-cat": {
      kind: "Juego multiplataforma",
      summary:
        "Un juego de estrategia en un tablero hexagonal: en cada jugada colocas una barrera e intentas encerrar al gato antes de que escape. Funciona en Android, web y escritorio con el mismo código.",
      features: [
        "Tablero de 11 por 11 casillas, con una barrera por jugada.",
        "Tres niveles de dificultad, que cambian el tablero inicial y la astucia del gato.",
        "Marcador de victorias y derrotas guardado entre partidas.",
        "Código organizado por funcionalidad, con la lógica del juego separada de las pantallas.",
      ],
    },
    "flutter-guide-web": {
      kind: "Sitio oficial de producto",
      summary:
        "El sitio de Flutter Guide, con las funciones de la app, capturas de pantalla, política de privacidad y acceso directo a Google Play.",
      features: [
        "Disponible en portugués, inglés y español.",
        "Una página de novedades armada a partir del historial de versiones de la app, actualizada automáticamente.",
        "Enlaces que abren en la app el ejemplo compartido, con Google Play como alternativa.",
        "Accesibilidad verificada en cada página, optimización para buscadores y cabeceras de seguridad.",
      ],
    },
    "go-auth": {
      kind: "API de autenticación",
      summary:
        "Un sistema de registro, inicio de sesión y permisos en Go, con PostgreSQL, consultas tipadas y Docker Compose.",
    },
    "nestjs-auth": {
      kind: "API de autenticación",
      summary:
        "Un sistema de registro, inicio de sesión y permisos en NestJS, con Prisma, PostgreSQL y JWT.",
    },
  },
  packages: {
    scroll_infinity:
      "Desplazamiento infinito con carga paginada para listas dinámicas en Flutter.",
    flutter_syntax_highlighter:
      "Resaltado de sintaxis para Dart y Flutter con temas claro y oscuro, numeración y selección.",
    "go-validators":
      "Validadores combinables para aplicaciones Go, con una API simple y extensible.",
  },
  references: {
    academic_planner_app: {
      topic:
        "MVVM, Clean Architecture y feature-first para apps medianas y grandes.",
      tag: "Arquitectura",
    },
    flutter_http_architecture: {
      topic:
        "Capa de red desacoplada, con errores semánticos y reintentos automáticos.",
      tag: "Red",
    },
    flutter_result: {
      topic:
        "Éxito y fallo modelados explícitamente con el concepto de Result.",
      tag: "Errores",
    },
    flutter_navigation: {
      topic:
        "Del Navigator nativo a GoRouter: parámetros, redirecciones y shells.",
      tag: "Navegación",
    },
    flutter_i18n_architecture: {
      topic: "Internacionalización organizada en capas para apps Flutter.",
      tag: "Idiomas",
    },
    materials: {
      topic:
        "Materiales de estudio sobre diversas tecnologías, con referencias complementarias.",
      tag: "Estudio",
    },
  },
  experience: {
    role: "Desarrollador Full Stack",
    place: "João Pessoa, Brasil · Remoto",
    text: "Desarrollo y mantengo la aplicación de ElevaSign, plataforma de firma digital publicada en Google Play. Estoy en el proyecto desde las primeras versiones: empecé como pasante y hoy trabajo como desarrollador full stack.",
    phases: {
      contractor: "Desarrollador Full Stack",
      internship: "Desarrollador Móvil",
    },
  },
  timeline: {
    "2022": {
      title: "Primeros pasos",
      text: [
        "Empecé a programar por mi cuenta en el segundo bimestre del último año de la secundaria, sin conocer a nadie del área. Todo comenzó con **JavaScript** y, poco después, con HTML y CSS, llegaron los primeros sitios.",
        "Desde el principio adopté una regla que mantengo hasta hoy: **aprender construyendo**. Cada tecnología nueva se convertía en un proyecto propio, y así llegué a React, TypeScript y Next.js.",
      ],
      tags: ["JavaScript", "React", "Next.js"],
    },
    "2023": {
      title: "Del servidor a Flutter",
      text: [
        "Con la base web consolidada, seguí hacia el backend. Con Node.js y TypeScript construí mis **primeras APIs**, entre ellas un sistema de autenticación con NestJS.",
        "Ese mismo año empecé a explorar el desarrollo móvil. Pasé por Kotlin con Jetpack Compose y por React Native hasta que un desarrollador me recomendó **Flutter**, que desde entonces es la base de mi trabajo en móvil.",
      ],
      tags: ["Node.js", "NestJS", "Flutter"],
    },
    "2024": {
      title: "Universidad y primer empleo",
      text: [
        "En febrero entré a la carrera de **Análisis y Desarrollo de Sistemas del IFPB**. Un mes y medio después llegó el primer empleo: **pasante en Media4ALL**, desarrollando en Flutter la aplicación de ElevaSign desde las primeras versiones.",
        "La rutina pasó a repartirse entre la universidad, el trabajo y los proyectos propios. A ese ritmo, publiqué **Flutter Guide** en Google Play y los paquetes scroll_infinity y go-validators, que mantengo hasta hoy.",
      ],
      tags: ["IFPB", "Media4ALL", "Google Play", "pub.dev"],
    },
    "2025": {
      title: "Productos de punta a punta",
      text: [
        "En la universidad, **My Commerce** reunió tres asignaturas en un solo proyecto: una plataforma para que pequeños emprendedores creen sus tiendas online, con backend en Spring Boot y panel en Next.js.",
        "Por mi cuenta, empecé SQL Studio, una aplicación para practicar SQL sin conexión, y publiqué flutter_syntax_highlighter en pub.dev. Mientras tanto, ElevaSign seguía creciendo en Media4ALL, y pasé a encargarme también de las pruebas automatizadas.",
      ],
      tags: ["Spring Boot", "PostgreSQL", "Next.js"],
    },
    "2026": {
      title: "Full Stack y productos en línea",
      text: [
        "Terminé las prácticas en Media4ALL y pasé a trabajar como **desarrollador full stack**, como contratista, sin dejar ElevaSign, el proyecto que acompaño desde la primera versión.",
        "En los proyectos propios, creé en Flutter repositorios de referencia sobre arquitectura, red, manejo de errores, navegación e internacionalización. En la web, lancé **Go PKG**, una plataforma para encontrar y comparar paquetes de Go que cuenta con un asistente de inteligencia artificial. También convertí una asignatura de la universidad en **MacDocs**, un sitio de estudio con ejercicios interactivos, y puse en línea el sitio del salón Adilson Hair Stylist.",
        "Para cerrar el año, **termino la carrera en el IFPB** en diciembre.",
      ],
      tags: ["Full Stack", "Arquitectura", "Pruebas"],
    },
  },
  quotes: [
    {
      text: "La simplicidad es la máxima sofisticación.",
      author: "Leonardo da Vinci",
    },
    {
      text: "Cualquier tonto puede escribir código que una computadora entienda. Los buenos programadores escriben código que los humanos pueden entender.",
      author: "Martin Fowler",
    },
    {
      text: "La mejor manera de predecir el futuro es inventarlo.",
      author: "Alan Kay",
    },
    {
      text: "Somos lo que hacemos repetidamente. La excelencia, entonces, no es un acto, sino un hábito.",
      author: "Will Durant, sobre Aristóteles",
    },
    {
      text: "La felicidad depende más de lo que somos que de lo que tenemos.",
      author: "Arthur Schopenhauer",
    },
    {
      text: "Nada de lo que fue volverá a ser como fue un día.",
      author: "Lulu Santos y Nelson Motta",
    },
    {
      text: "No podemos enseñar nada a nadie; solo podemos ayudarle a encontrar la respuesta dentro de sí mismo.",
      author: "Galileo Galilei",
    },
    {
      text: "No hay viento favorable para quien no sabe a dónde va.",
      author: "Séneca",
    },
    {
      text: "El verdadero poder es el autocontrol.",
      author: "Buda",
    },
    {
      text: "La verdadera libertad es vivir de acuerdo con la propia esencia.",
      author: "Epicteto",
    },
    {
      text: "Tu peor pecado es haberte destruido y traicionado por nada.",
      author: "Fiódor Dostoievski",
    },
  ],
  technologies: {
    flutter: {
      about:
        "Toolkit de UI de Google para crear aplicaciones compiladas de forma nativa para móvil, web y escritorio a partir de una única base de código.",
      usage:
        "En ElevaSign, desarrollo la aplicación publicada en Google Play, con firma mediante certificado ICP-Brasil, firma electrónica y seguimiento de documentos.",
      tags: ["Multiplataforma", "MVVM", "Feature-first"],
    },
    dart: {
      about:
        "Lenguaje optimizado para el cliente, con null safety y compilación nativa, base de Flutter.",
      usage:
        "Publiqué scroll_infinity y flutter_syntax_highlighter en pub.dev, y modelé errores con el concepto de Result en el proyecto de referencia Flutter Result.",
      tags: ["Null safety", "Paquetes", "AOT"],
    },
    react: {
      about: "Biblioteca para construir interfaces a partir de componentes.",
      usage:
        "Este portafolio: secciones animadas, el explorador de tecnologías que estás usando y el panel de proyectos con navegación por teclado.",
      tags: ["Componentes", "Hooks", "UI"],
    },
    nextjs: {
      about:
        "Framework de React para producción, con renderizado híbrido, rutas y optimizaciones integradas.",
      usage:
        "En MacDocs, cada página de contenido se convierte en ruta, elemento de menú y resultado de búsqueda. En Avero, los filtros del catálogo quedan en la dirección de la página.",
      tags: ["SSR", "SSG", "App Router"],
    },
    typescript: {
      about:
        "JavaScript con tipos estáticos, que aporta seguridad y mejores herramientas a proyectos de cualquier escala.",
      usage: "Tipado de punta a punta en Go PKG, MacDocs y las APIs en NestJS.",
      tags: ["Tipos", "Seguridad", "DX"],
    },
    javascript: {
      about:
        "El lenguaje de la web, presente en el navegador y en el servidor.",
      usage:
        "Mi primer lenguaje, en 2022: los primeros sitios con HTML y CSS y la base que llevé a React y TypeScript.",
      tags: ["Web", "Navegador"],
    },
    tailwind: {
      about:
        "Framework CSS de utilidades para construir interfaces directamente en el marcado, con design tokens consistentes.",
      usage:
        "Estilos de Avero, Zênite y Verde Fitness, con diseños que se adaptan del celular al escritorio.",
      tags: ["Utilidades", "Design tokens"],
    },
    shadcn: {
      about:
        "Colección de componentes accesibles que viven en tu código, listos para personalizar.",
      usage:
        "Componentes de Go PKG y del sitio de Flutter Guide, adaptados a la identidad de cada proyecto.",
      tags: ["Componentes", "Accesibilidad"],
    },
    java: {
      about:
        "Lenguaje orientado a objetos, robusto y estándar de la industria en aplicaciones corporativas.",
      usage:
        "Lenguaje del backend de My Commerce, proyecto que unió tres asignaturas en el IFPB.",
      tags: ["POO", "JVM"],
    },
    spring: {
      about:
        "Framework que simplifica las aplicaciones Java con convención sobre configuración.",
      usage:
        "API de My Commerce, documentada y con tres perfiles de acceso: cliente, dueño de la tienda y administrador.",
      tags: ["REST", "JPA", "Seguridad"],
    },
    go: {
      about:
        "Lenguaje simple, rápido y concurrente, creado en Google para sistemas escalables.",
      usage:
        "Publiqué go-validators en pkg.go.dev y construí Go Auth, una API de autenticación con Gin.",
      tags: ["Concurrencia", "APIs", "Paquetes"],
    },
    node: {
      about:
        "Entorno de ejecución de JavaScript orientado a eventos para aplicaciones de red.",
      usage:
        "Mi primer backend, en 2023: las primeras APIs y un sistema de autenticación con NestJS.",
      tags: ["Runtime", "Eventos"],
    },
    nestjs: {
      about:
        "Framework progresivo de Node.js para aplicaciones de servidor organizadas en módulos.",
      usage: "Sistema de autenticación y autorización con Prisma y JWT.",
      tags: ["Módulos", "DI", "JWT"],
    },
    express: {
      about: "Framework web minimalista para Node.js.",
      tags: ["Minimalista", "HTTP"],
    },
    postgres: {
      about:
        "Base de datos relacional de código abierto, conocida por su confiabilidad e integridad de datos.",
      usage:
        "Base de datos principal de mis backends: My Commerce, Go Auth y NestJS Auth.",
      tags: ["Relacional", "SQL"],
    },
    sqlite: {
      about: "Base de datos SQL embebida, pequeña, rápida y sin servidor.",
      usage: "El corazón de las apps offline-first: SQL Studio y Music App.",
      tags: ["Embebida", "Offline"],
    },
    mysql: {
      about: "Base de datos relacional ampliamente adoptada en la web.",
      tags: ["Relacional"],
    },
    prisma: {
      about:
        "ORM para Node.js y TypeScript con consultas tipadas y modelado declarativo.",
      usage: "Capa de datos de NestJS Auth.",
      tags: ["ORM", "Tipos"],
    },
    firebase: {
      about:
        "Plataforma de Google con autenticación, base de datos en tiempo real y servicios para apps.",
      tags: ["BaaS", "Móvil"],
    },
    docker: {
      about:
        "Plataforma para empaquetar y ejecutar aplicaciones en contenedores reproducibles.",
      usage:
        "En My Commerce, un solo comando levanta la base de datos, la API y el panel juntos.",
      tags: ["Contenedores", "Compose"],
    },
    git: {
      about: "Control de versiones distribuido.",
      usage:
        "Más de 59 repositorios públicos en GitHub, cada uno con su historial.",
      tags: ["Control de versiones"],
    },
    actions: {
      about: "Automatización de CI/CD integrada en GitHub.",
      tags: ["CI/CD", "Automatización"],
    },
    linux: {
      about:
        "Sistema operativo de código abierto, base de la infraestructura moderna.",
      tags: ["Sistema", "Terminal"],
    },
    riverpod: {
      about:
        "Biblioteca de gestión de estado e inyección de dependencias para Flutter, con providers comprobables y seguros en tiempo de compilación.",
      usage: "Estado y dependencias en SQL Studio y Music App.",
      tags: ["Estado", "Inyección de dependencias"],
    },
    gin: {
      about:
        "Framework HTTP para Go, ligero y rápido, con enrutamiento y middlewares.",
      usage: "API de autenticación de Go Auth.",
      tags: ["Go", "HTTP", "Middlewares"],
    },
    redis: {
      about:
        "Base de datos en memoria de clave-valor, usada para caché, sesiones y colas.",
      usage: "Caché y almacenamiento de tokens en My Commerce.",
      tags: ["Caché", "Clave-valor"],
    },
    mongodb: {
      about: "Base de datos orientada a documentos, con esquema flexible.",
      usage: "Logs y datos de análisis en My Commerce.",
      tags: ["Documentos", "NoSQL"],
    },
    vitest: {
      about:
        "Framework de pruebas rápido, integrado en el ecosistema de Vite y compatible con la API de Jest.",
      usage:
        "Pruebas unitarias y de componentes en Go PKG, MacDocs y los conceptos de sitios.",
      tags: ["Pruebas", "Unitarias"],
    },
    playwright: {
      about:
        "Herramienta de Microsoft para pruebas de punta a punta en Chromium, Firefox y WebKit.",
      usage:
        "Recorridos completos y verificaciones de accesibilidad con axe en Go PKG, MacDocs y los conceptos de sitios.",
      tags: ["Pruebas", "De punta a punta"],
    },
  },
} satisfies ContentCopy;
