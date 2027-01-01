<strong>Idioma:</strong> <a href="architecture.md">English</a> | Español | <a href="architecture.pt-BR.md">Português (Brasil)</a>

# Arquitectura

Un sitio Next.js App Router con una página por idioma. Los proyectos se abren en un panel de detalles sobre ella; cada uno tiene además su propia dirección, que renderiza la misma página con el panel ya abierto. Todo se renderiza en el servidor a partir de contenido tipado; el cliente recibe solo el idioma actual e hidrata las partes interactivas.

## Estructura

```text
.
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx           # fuentes, providers, metadatos, CSS sin JS y de impresión
│   │   │   ├── page.tsx             # la página principal
│   │   │   ├── projects/[slug]/     # un proyecto: la principal con el panel de detalles abierto
│   │   │   ├── resume.pdf/route.ts  # el currículum, renderizado en la build
│   │   │   ├── og.png/route.tsx    # imagen para compartir por idioma (los proyectos tienen la suya)
│   │   │   ├── not-found.tsx        # 404 traducido
│   │   │   ├── [...rest]/           # envía rutas desconocidas al 404 traducido
│   │   │   └── globals.css          # tokens, utilidades, reglas de impresión
│   │   └── icon.svg, robots.ts, sitemap.ts
│   ├── components/
│   │   ├── sections/                # un archivo por sección de la principal (hero, about, cycle, ...)
│   │   ├── layout/                  # cabecera y pie
│   │   ├── animated-icons/          # iconos copiados de fuera, ver el README de la carpeta
│   │   └── *.tsx                    # piezas compartidas: providers, intro, panel del proyecto, ...
│   ├── content/
│   │   ├── *.ts                     # datos neutros (ids, enlaces, años, tecnologías)
│   │   ├── copy/<locale>.ts         # texto traducido de esos datos
│   │   └── resume/<locale>.ts       # texto del currículum
│   ├── messages/<locale>.json       # textos de la interfaz (next-intl)
│   ├── i18n/                        # idiomas, rutas, configuración de la solicitud, metadatos
│   ├── lib/                         # lógica sin marcado: datos en vivo, currículum, URLs antiguas, ...
│   ├── test/                        # utilidades, mocks y fixtures de las pruebas unitarias
│   └── proxy.ts                     # detección de idioma y redirecciones (next-intl)
├── e2e/                             # specs de Playwright, una por sección o tema
└── public/projects/                 # capturas de los proyectos
```

## Límites

- **Las rutas son delgadas.** Los archivos en `src/app` leen parámetros, construyen metadatos y renderizan un componente de `src/components`. No guardan diseño ni texto.
- **El texto nunca vive en un componente.** Los textos de la interfaz vienen de `src/messages`; todo lo relativo a la persona y los proyectos viene de `src/content`. Un componente que necesita una frase la toma de uno de los dos.
- **`src/content` solo guarda datos.** Sin React, sin formato. Los datos neutros y el texto traducido se unen por id en `getContent(locale)` ([`src/content/index.ts`](../src/content/index.ts)), y el sistema de tipos obliga a cada idioma a proveer cada id.
- **`src/lib` guarda lógica sin marcado**, para probarla sin renderizar y compartirla entre el sitio, el currículum y los datos estructurados.
- **Servidor primero.** Páginas, metadatos, currículum e imágenes para compartir se ejecutan en el servidor. Solo son componentes de cliente los que animan, escuchan el puntero o guardan estado.

## Contenido e idiomas

El contenido se divide en dos para que las traducciones no se alejen de los datos:

| Tipo                                  | Dónde                          | Ejemplo                                         |
| ------------------------------------- | ------------------------------ | ----------------------------------------------- |
| Datos neutros, iguales en todo idioma | `src/content/*.ts`             | slug, año, tecnologías y enlaces de un proyecto |
| Texto de esos datos                   | `src/content/copy/<locale>.ts` | resumen y funcionalidades del proyecto          |
| Textos de la interfaz                 | `src/messages/<locale>.json`   | botones, títulos, etiquetas ARIA                |

`ContentCopy` está indexado por los ids de los datos neutros, así que una traducción ausente o con un id mal escrito falla en la comprobación de tipos. Las pruebas unitarias en [`src/messages/messages.test.ts`](../src/messages/messages.test.ts) y [`src/content/content.test.ts`](../src/content/content.test.ts) también comparan claves y placeholders.

El enrutamiento usa [next-intl](https://next-intl.dev) con `localePrefix: "always"` y rutas traducidas ([`src/i18n/routing.ts`](../src/i18n/routing.ts)). [`src/proxy.ts`](../src/proxy.ts) elige el idioma de `/` por la cookie o por `Accept-Language`, e ignora rutas con punto, para que los archivos se sirvan como archivos.

**Decisión: `dynamicParams = false` en el layout de `[locale]`.** Sin esto, una solicitud como `/favicon.ico` coincidía con `[locale]`, renderizaba el layout con un idioma desconocido y respondía 500. Con esto, solo se renderizan los tres idiomas y el resto es un 404 simple.

## Envío del contenido al navegador

Los componentes de cliente leen el contenido con `useContent()` ([`src/components/content-provider.tsx`](../src/components/content-provider.tsx)), no importando `getContent`. El layout pasa desde el servidor solo el contenido del idioma actual.

**Decisión:** importar `getContent` en un componente de cliente llevaba los tres idiomas al JavaScript. Pasar un solo idioma redujo la principal de 349 KB a 322 KB de JavaScript comprimido. Los iconos de las tecnologías son componentes y no cruzan del servidor al cliente, así que `serializeContent` los quita y el provider los recoloca por id.

## Datos en vivo

[`src/lib/live-data.ts`](../src/lib/live-data.ts) obtiene en el servidor GitHub (perfil, estrellas, último push) y pub.dev (puntuaciones, versiones), con caché de un día.

- Cada respuesta se valida con Zod; cualquier fallo de red, HTTP o formato devuelve `null`, y la sección usa los números estáticos. La página nunca falla porque falló una API.
- El `GITHUB_TOKEN` solo se envía a `api.github.com`, nunca a otro host y nunca al navegador.

## Animación

- **Intro.** [`src/components/intro.tsx`](../src/components/intro.tsx) se reproduce una vez por sesión de la pestaña (`sessionStorage`), dura al menos 2,1 s y solo sale cuando cargan las fuentes (como máximo 3 s), para que el texto de la hero no se desplace. La hero la espera con un pequeño store externo ([`src/lib/intro.ts`](../src/lib/intro.ts)).
- **El desplazamiento suave** usa Lenis, accesible por [`src/lib/lenis.ts`](../src/lib/lenis.ts) para que el menú pueda pausarlo.
- **El movimiento reducido** desactiva Lenis, el cursor personalizado y los contadores, y muestra todos los elementos en su estado final.
- **Decisión: el corte de la hero usa un `strokeDasharray` explícito.** Sus líneas usan `vectorEffect="non-scaling-stroke"`, y Motion 15 dibuja `pathLength` en esas líneas con un patrón de trazos distinto al de Motion 14. Animar el dash array directamente mantiene el aspecto original con cualquier versión de Motion.
- **Decisión: los títulos divididos mantienen un espacio de no separación dentro de cada palabra.** Cada palabra es un `inline-block`, donde un espacio normal al final desaparece. `SplitHeading` ([`src/components/motion-primitives.tsx`](../src/components/motion-primitives.tsx)) añade ` `, lo que también decide dónde se cortan los títulos largos.
- **Decisión: `detachSpaces` alrededor del texto enriquecido.** El navegador pondera los saltos de línea por nodo de texto. [`src/lib/rich-text.ts`](../src/lib/rich-text.ts) mueve el espacio antes de un fragmento destacado a su propio nodo, para que los párrafos traducidos se corten como JSX escrito a mano.

## Sin JavaScript y al imprimir

El layout define una hoja de estilos para el estado final de la página (`FINAL_STATE_CSS` en [`src/app/[locale]/layout.tsx`](../src/app/[locale]/layout.tsx)) y la usa dos veces: dentro de `<noscript>` y como `<style media="print">`. Los elementos participan mediante marcadores:

| Marcador             | Efecto                                                    |
| -------------------- | --------------------------------------------------------- |
| `data-nojs="hide"`   | oculto sin JavaScript (lo que lo necesita para funcionar) |
| `data-nojs="show"`   | visible sin JavaScript (alternativas)                     |
| `data-nojs="settle"` | estado inicial de la animación eliminado                  |
| `data-nojs="reveal"` | visible aunque espere a la intro                          |
| `data-print-hide`    | fuera de la impresión (franjas decorativas, rieles fijos) |

La principal evita `<Suspense>`: el contenido en streaming llega en un contenedor oculto que solo JavaScript mueve a su lugar.

## Currículum, metadatos y direcciones antiguas

- **Currículum.** [`src/app/[locale]/resume.pdf/route.ts`](../src/app/[locale]/resume.pdf/route.ts) renderiza un PDF por idioma en la build con `@react-pdf/renderer`, a partir de [`src/lib/resume`](../src/lib/resume) y [`src/content/resume`](../src/content/resume).
- **Metadatos.** Los enlaces canónicos, `hreflang` y `x-default` vienen de [`src/i18n/metadata.ts`](../src/i18n/metadata.ts); el sitemap lista todos los idiomas. Los datos estructurados ([`src/lib/structured-data.ts`](../src/lib/structured-data.ts)) son un `@graph` por página enlazado por `@id`, con `<` escapado.
- **Decisión: las imágenes para compartir son route handlers `og.png`, no archivos `opengraph-image`.** Next.js no genera esos archivos en la build cuando usan `generateImageMetadata` bajo segmentos dinámicos, así que cada petición volvería a dibujar la imagen.
- **Direcciones antiguas.** [`src/lib/legacy.ts`](../src/lib/legacy.ts) redirige `/cv.pdf` al currículum en el idioma del lector (307, porque depende de la solicitud) y reescribe las anclas antiguas de sección al cargar.

## Versiones fijadas

Cada dependencia en [`package.json`](../package.json) está fijada en una versión exacta y solo cambia mediante un pull request en el que corrió el CI. Dos se mantienen por debajo de su major más reciente, y [`.github/dependabot.yml`](../.github/dependabot.yml) ignora sus actualizaciones de major:

| Paquete       | Retenido en | Por qué                                                                      | Se libera cuando                         |
| ------------- | ----------- | ---------------------------------------------------------------------------- | ---------------------------------------- |
| `typescript`  | 6.0.x       | `typescript-eslint` 8.74 acepta `<6.1.0`; por encima, `pnpm lint` falla      | `typescript-eslint` soporte TypeScript 7 |
| `@types/node` | 26.x        | Debe coincidir con el Node.js en el que corre el sitio (`.nvmrc`, `engines`) | el sitio pase al siguiente Node.js LTS   |

`next` y `eslint-config-next` comparten siempre la versión. Antes de actualizar Next.js, lee sus notas y la documentación incluida en `node_modules/next/dist/docs/`: esta línea de major ya renombró convenciones de archivos (`middleware.ts` pasó a ser `proxy.ts`).
