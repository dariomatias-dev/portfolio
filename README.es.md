<br>
<div align="center">
  <img src="https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
</div>
<div align="center">
  <a href="https://github.com/dariomatias-dev/portfolio/actions/workflows/ci.yml"><img src="https://github.com/dariomatias-dev/portfolio/actions/workflows/ci.yml/badge.svg?branch=main" alt="Estado del CI"></a>
  <img src="https://img.shields.io/badge/node-%3E%3D26-339933" alt="Node: >=26">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="Licencia: MIT"></a>
</div>
<br>

<p align="center">
  <a href="README.md">English</a> · <strong>Español</strong> · <a href="README.pt-BR.md">Português (Brasil)</a>
</p>

<h1 align="center">Portfolio</h1>

<p align="center">
  Portafolio de Dário Matias, desarrollador full cycle: web, móvil y backend, desde entender el problema hasta hacer evolucionar el producto.
  <br>
  <a href="#sobre-el-proyecto"><strong>Explora la documentación »</strong></a>
  <br>
  <br>
  <a href="https://dariomatias.dev">Ver el sitio</a> ·
  <a href="https://github.com/dariomatias-dev/portfolio/issues">Reportar un error</a>
</p>

## Índice

- [Sobre el proyecto](#sobre-el-proyecto)
- [Funcionalidades](#funcionalidades)
- [Contenido](#contenido)
- [Tecnologías](#tecnologías)
- [Arquitectura](#arquitectura)
- [Primeros pasos](#primeros-pasos)
- [Scripts](#scripts)
- [Pruebas](#pruebas)
- [Despliegue](#despliegue)
- [Documentación](#documentación)
- [Seguridad](#seguridad)
- [Licencia](#licencia)
- [Autor](#autor)

## Sobre el proyecto

Aquí presento mi trabajo como desarrollador full cycle: alguien que acompaña un producto desde entender el problema hasta hacerlo evolucionar después de publicado, pasando por web, móvil y backend. Por eso, el sitio no muestra solo los resultados, sino también cómo llego a ellos.

Todo está en una sola página:

- quién soy y cómo trabajo, paso a paso;
- los proyectos que construí, con capturas, tecnologías y, en los principales, el camino del problema al resultado;
- las tecnologías que uso y los proyectos en los que aparece cada una;
- mis paquetes de código abierto, con cifras actualizadas cada día desde GitHub y pub.dev;
- mi trayectoria hasta hoy y cómo ponerse en contacto.

Como quien visita puede hablar español, inglés o portugués, todo el contenido existe en los tres idiomas. Cada idioma sale de una única fuente, así que el sitio y el currículum en PDF dicen siempre lo mismo.

## Funcionalidades

- Disponible en inglés, portugués y español, con direcciones traducidas, como `/en/projects/<slug>`, `/pt-BR/projetos/<slug>` y `/es/proyectos/<slug>`.
- Currículum en PDF en cada idioma, en `/<locale>/resume.pdf`.
- Accesible con teclado y lectores de pantalla, comprobado con axe en cada cambio.
- Cifras de código abierto obtenidas de GitHub y pub.dev. Si alguno no responde, el sitio sigue mostrándolo todo.
- Funciona sin JavaScript y se imprime bien, con todo el contenido visible.
- Respeta la preferencia por menos movimiento: sin desplazamiento suave, cursor personalizado ni contadores animados.
- Preparado para buscadores y redes sociales: datos estructurados, sitemap con todos los idiomas e imagen para compartir en cada página.
- Los enlaces de la versión anterior, como `/cv.pdf` y los antiguos enlaces de sección, siguen llevando al lugar correcto.

## Contenido

| Qué                                             | Dónde                        |
| ----------------------------------------------- | ---------------------------- |
| Perfil, enlaces y contacto                      | `src/content/profile.ts`     |
| Proyectos, carrera, tecnologías, código abierto | `src/content/*.ts`           |
| Texto traducido de esos módulos                 | `src/content/copy/`          |
| Currículum                                      | `src/content/resume/`        |
| Textos de la interfaz                           | `src/messages/<locale>.json` |
| Idiomas y rutas traducidas                      | `src/i18n/routing.ts`        |

Todos los idiomas deben tener las mismas claves; la comprobación de tipos y las pruebas unitarias fallan cuando falta una traducción.

## Tecnologías

| Función      | Elección                                                |
| ------------ | ------------------------------------------------------- |
| Framework    | Next.js 16 (App Router), React 19, TypeScript           |
| Idiomas      | next-intl                                               |
| Estilos      | Tailwind CSS 4                                          |
| Animación    | Motion, Lenis                                           |
| Currículum   | @react-pdf/renderer                                     |
| Validación   | Zod                                                     |
| Pruebas      | Vitest, Testing Library, Playwright, axe, Lighthouse CI |
| Herramientas | pnpm, ESLint, Prettier, Husky, lint-staged, commitlint  |

## Arquitectura

Las rutas en `src/app/[locale]` son delgadas y renderizan componentes de `src/components`. El texto nunca vive en los componentes: los textos de la interfaz vienen de `src/messages`, y todo lo relativo a la persona y los proyectos viene de `src/content`, donde los datos neutros y el texto traducido se unen por id. El servidor renderiza todas las páginas y envía al navegador solo el idioma actual. Consulta [docs/architecture.es.md](docs/architecture.es.md) para la estructura, los límites y las decisiones detrás de ellos.

## Primeros pasos

### Requisitos

- Node.js 26 (versión en `.nvmrc`)
- pnpm

### Instalación

```bash
git clone https://github.com/dariomatias-dev/portfolio.git
cd portfolio
pnpm install
cp .env.example .env.local
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000).

El `GITHUB_TOKEN` en `.env.local` es opcional. Sin él, la API de GitHub permite 60 solicitudes por hora, suficiente para desarrollar; un token sin permisos aumenta el límite.

## Scripts

| Comando                 | Descripción                                                      |
| ----------------------- | ---------------------------------------------------------------- |
| `pnpm dev`              | Inicia el servidor de desarrollo                                 |
| `pnpm build`            | Genera la build de producción                                    |
| `pnpm start`            | Sirve la build de producción                                     |
| `pnpm lint`             | Ejecuta ESLint                                                   |
| `pnpm typecheck`        | Comprueba los tipos                                              |
| `pnpm format`           | Formatea con Prettier                                            |
| `pnpm test`             | Ejecuta las pruebas unitarias                                    |
| `pnpm test:coverage`    | Ejecuta las pruebas unitarias con cobertura                      |
| `pnpm test:e2e:install` | Instala el Chromium que usa Playwright                           |
| `pnpm test:e2e`         | Ejecuta las pruebas end-to-end contra la build de producción     |
| `pnpm test:lighthouse`  | Comprueba el presupuesto de Lighthouse en la build de producción |

## Pruebas

| Tipo       | Comando                | Qué comprueba                                                                     |
| ---------- | ---------------------- | --------------------------------------------------------------------------------- |
| Unitarias  | `pnpm test:coverage`   | Componentes, contenido y utilidades; al menos 80% de cobertura por archivo        |
| End-to-end | `pnpm test:e2e`        | Cada sección en escritorio y en un Pixel 7, con análisis de accesibilidad de axe  |
| Lighthouse | `pnpm test:lighthouse` | Puntuaciones, Core Web Vitals y límites de tamaño definidos en `lighthouserc.cjs` |

Las pruebas end-to-end y Lighthouse necesitan `pnpm build` antes y `pnpm test:e2e:install` una vez. El CI las ejecuta todas, además de lint, tipos, formato y mensajes de commit, en cada pull request.

## Despliegue

[dariomatias.dev](https://dariomatias.dev) corre en Vercel y publica `main` en producción; cada pull request recibe un preview.

Las versiones se etiquetan a mano como `vX.Y.Z`, siguiendo SemVer.

| Variable       | Obligatoria | Para qué                                                                             |
| -------------- | ----------- | ------------------------------------------------------------------------------------ |
| `GITHUB_TOKEN` | no          | Aumenta el límite de la API de GitHub para los números en vivo; no necesita permisos |

## Documentación

| Documento                                          | Cubre                                                                                      |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [docs/architecture.es.md](docs/architecture.es.md) | Estructura, límites, flujo del contenido, animación, sin JS, impresión y versiones fijadas |
| [docs/security.es.md](docs/security.es.md)         | Alcance y cómo reportar una vulnerabilidad                                                 |

## Seguridad

¿Encontraste una vulnerabilidad? No abras un issue público. Consulta [docs/security.es.md](docs/security.es.md) para reportarla en privado.

## Licencia

Distribuido bajo la licencia MIT. Consulta [LICENSE](LICENSE) para más detalles.

## Autor

Desarrollado por **Dário Matias**:

- **Portafolio**: [dariomatias.dev](https://dariomatias.dev)
- **GitHub**: [dariomatias-dev](https://github.com/dariomatias-dev)
- **Correo**: [dariomatias.dev@gmail.com](mailto:dariomatias.dev@gmail.com)
- **Instagram**: [@dariomatias_dev](https://instagram.com/dariomatias_dev)
- **LinkedIn**: [linkedin.com/in/dariomatias-dev](https://linkedin.com/in/dariomatias-dev)
