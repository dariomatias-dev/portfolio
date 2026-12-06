import type { ResumeCopy } from "./types";

export const es: ResumeCopy = {
  filename: "Dario-Matias-Curriculum.pdf",
  title: "Currículum",
  label: "CURRÍCULUM",
  keywords:
    "Desarrollador Full Cycle, Desarrollador Full Stack, Next.js, TypeScript, Flutter, Spring Boot, Go, PostgreSQL",
  areas: "Web, móvil y backend",
  summary: [
    "Desarrollador full cycle que acompaña el producto desde la comprensión del problema hasta su evolución en producción. Trabajo en web, móvil y backend con Next.js, Flutter, Spring Boot y Go, con atención a la arquitectura, las pruebas y el mantenimiento a largo plazo.",
    "Autodidacta desde 2022, aprendo cada tecnología construyendo proyectos propios: empecé por la web, pasé al backend y adopté Flutter como base de mi trabajo en móvil. En {company} desde 2024, empecé como becario en la app de una plataforma de firma digital con validez jurídica y hoy trabajo como desarrollador full stack.",
  ],
  sections: {
    summary: "RESUMEN",
    experience: "EXPERIENCIA",
    education: "FORMACIÓN",
    skills: "COMPETENCIAS",
    journey: "TRAYECTORIA",
    projects: "PROYECTOS",
    openSource: "CÓDIGO ABIERTO",
  },
  experience: {
    product:
      "App de ElevaSign, plataforma de firma digital con validez jurídica publicada en Google Play.",
    roles: {
      contractor: [
        "Desarrollo y mantengo la app en Flutter, integrada con las APIs de la plataforma.",
        "Evoluciono los flujos de firma de la app, con certificado ICP-Brasil, firma electrónica, token y aceptación digital.",
      ],
      internship: [
        "Participé desde las primeras versiones de la app, implementando funcionalidades en Flutter integradas con las APIs de la plataforma.",
        "Contribuí al crecimiento de la app, que pasó a reunir firma, seguimiento de documentos, atención y paneles de indicadores.",
      ],
    },
  },
  education: {
    degree: "Tecnólogo en Análisis y Desarrollo de Sistemas",
    institution: "Instituto Federal de Paraíba (IFPB)",
    note: "finalización prevista para diciembre de 2026",
  },
  skills: {
    interface: "Web",
    mobile: "Móvil",
    services: "Backend",
    data: "Datos",
    infra: "Infra",
    practices: "Prácticas",
    practicesList:
      "MVVM, Clean Architecture, organización por funcionalidad, pruebas automatizadas, accesibilidad, internacionalización, documentación técnica",
  },
  technologies: "Tecnologías",
  present: "actualidad",
  period: "{start} a {end}",
  updated: "Actualizado en {date}",
  page: "Página {n} de {total}",
  quality:
    "{points}/{max} puntos de calidad en pub.dev · {downloads} descargas en los últimos 30 días",
  unavailable: "Currículum temporalmente no disponible.",
  projects: {
    "my-commerce": {
      desc: "Plataforma para que pequeños emprendedores creen y gestionen tiendas en línea, desarrollada en el IFPB como proyecto integrador de Desarrollo de Aplicaciones Web II, Bases de Datos II y Análisis y Diseño de Sistemas.",
      points: [
        "La desarrollé solo, desde el levantamiento de requisitos hasta la entrega: modelado, base de datos, API y panel, manteniendo la coherencia entre las tres asignaturas.",
        "Creé una API en Spring Boot documentada con Swagger, con tres perfiles de acceso: cliente, dueño de la tienda y administrador.",
        "Guardé cada tipo de dato en el almacenamiento adecuado: PostgreSQL para el núcleo, Redis para caché y sesiones, MinIO para imágenes y MongoDB para registros de uso.",
        "Construí el panel en Next.js para gestionar tiendas, productos y pedidos, y dejé todo el entorno listo para levantarse con un solo comando vía Docker.",
      ],
    },
    "go-pkg": {
      desc: "Plataforma web para encontrar y comparar paquetes del lenguaje Go, que reúne en un solo lugar datos de GitHub, del repositorio oficial de módulos y de Go Report Card.",
      points: [
        "Reuní en cada página documentación, versiones, historial de releases y nota de calidad, con comparación lado a lado entre paquetes.",
        "Integré un asistente con inteligencia artificial (Gemini) que explica paquetes, genera ejemplos de uso y resume cada proyecto.",
        "Protegí las claves de acceso en el servidor, traté los fallos de los servicios externos y cubrí el proyecto con pruebas automatizadas, incluida la accesibilidad.",
      ],
    },
    "adilson-hair-stylist": {
      desc: "Sitio que creé por iniciativa propia para un salón de belleza de Areial (PB), en línea con dominio propio.",
      points: [
        "Creé una reserva que arma el mensaje y abre el WhatsApp del salón, junto con servicios, precios, horarios y ruta en Google Maps.",
        "Validé el contenido con el dueño del salón y pensé el diseño primero para el móvil, donde está la mayoría de los clientes.",
        "Preparé el sitio para buscadores y para compartir en redes sociales.",
      ],
    },
    "sql-studio": {
      desc: "App Android para practicar SQL sin internet, con bases de datos de ejemplo listas para consultar, en beta cerrada en Google Play.",
      points: [
        "Desarrollé un editor con resaltado de sintaxis, consola de resultados y visualización de la estructura de la base sin escribir código.",
        "Incluí la restauración de la base a su estado original y sugerencias de consultas para quien está empezando.",
        "Interfaz en inglés, portugués y español, con tema claro y oscuro.",
      ],
    },
    zenite: {
      desc: "Concepto de tienda de drones construido sobre los datos de las fichas técnicas oficiales de DJI.",
      points: [
        "Creé la comparación de hasta cuatro drones, un asistente que recomienda el modelo según uso y presupuesto, y la búsqueda de accesorios compatibles.",
        "Implementé carrito, cuenta y pedidos completos, con pruebas automatizadas y verificación de accesibilidad.",
      ],
    },
    avero: {
      desc: "Concepto de tienda de electrónica pensada para la forma de comprar en Brasil.",
      points: [
        "Pago en cuotas, envío por código postal, cupones, total en Pix y ofertas con cuenta regresiva.",
        "Catálogo con filtros que quedan en la dirección de la página, lo que permite compartir una búsqueda lista.",
      ],
    },
    "mac-docs": {
      desc: "Sitio de estudio de Matemática Aplicada a la Computación, en el que cada página de contenido se convierte automáticamente en ruta, elemento de menú y resultado de búsqueda.",
      points: [
        "Fórmulas matemáticas, calculadoras interactivas y notas personales guardadas en el navegador.",
        "Pruebas automatizadas, auditoría de accesibilidad y políticas de seguridad configuradas.",
      ],
    },
    "music-app": {
      desc: "Reproductor de música para Android que organiza la biblioteca a partir de los archivos del propio dispositivo.",
      points: [
        "Reproducción sin pausas entre pistas, transición suave, temporizador y controles en la notificación.",
        "Listas, letras, estadísticas de escucha e interfaz en cuatro idiomas, con atención a los lectores de pantalla.",
      ],
    },
    "flutter-guide": {
      desc: "App publicada en Google Play que enseña Flutter con un catálogo de componentes, funciones y paquetes, cada uno con código y demostración interactiva.",
      points: [
        "La publiqué en 2024 y la sigo manteniendo desde entonces, con versión web e interfaz en tres idiomas.",
      ],
    },
  },
};
