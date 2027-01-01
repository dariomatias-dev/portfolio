<br>
<div align="center">
  <img src="https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
</div>
<div align="center">
  <a href="https://github.com/dariomatias-dev/portfolio/actions/workflows/ci.yml"><img src="https://github.com/dariomatias-dev/portfolio/actions/workflows/ci.yml/badge.svg?branch=main" alt="Status do CI"></a>
  <img src="https://img.shields.io/badge/node-%3E%3D26-339933" alt="Node: >=26">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="Licença: MIT"></a>
</div>
<br>

<p align="center">
  <a href="README.md">English</a> · <a href="README.es.md">Español</a> · <strong>Português (Brasil)</strong>
</p>

<h1 align="center">Portfolio</h1>

<p align="center">
  Portfólio de Dário Matias, desenvolvedor full cycle: web, mobile e backend, do entendimento do problema à evolução do produto.
  <br>
  <a href="#sobre-o-projeto"><strong>Explore a documentação »</strong></a>
  <br>
  <br>
  <a href="https://dariomatias.dev">Ver o site</a> ·
  <a href="https://github.com/dariomatias-dev/portfolio/issues">Reportar bug</a>
</p>

## Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Conteúdo](#conteúdo)
- [Tecnologias](#tecnologias)
- [Arquitetura](#arquitetura)
- [Começando](#começando)
- [Scripts](#scripts)
- [Testes](#testes)
- [Deploy](#deploy)
- [Documentação](#documentação)
- [Segurança](#segurança)
- [Licença](#licença)
- [Autor](#autor)

## Sobre o Projeto

Aqui apresento meu trabalho como desenvolvedor full cycle: alguém que acompanha um produto do entendimento do problema à evolução depois de publicado, passando por web, mobile e backend. Por isso, o site não mostra só os resultados, mas também como chego até eles.

Tudo fica numa única página:

- quem sou e como trabalho, etapa por etapa;
- os projetos que construí, com capturas, tecnologias e, nos principais, o caminho do problema ao resultado;
- as tecnologias que uso e os projetos em que cada uma aparece;
- meus pacotes open source, com números atualizados todo dia direto do GitHub e do pub.dev;
- minha trajetória até aqui e como entrar em contato.

Como quem visita pode falar português, inglês ou espanhol, todo o conteúdo existe nos três idiomas. Cada idioma sai de uma única fonte, então o site e o currículo em PDF dizem sempre a mesma coisa.

## Funcionalidades

- Disponível em inglês, português e espanhol, com endereços traduzidos, como `/en/projects/<slug>`, `/pt-BR/projetos/<slug>` e `/es/proyectos/<slug>`.
- Currículo em PDF em cada idioma, em `/<locale>/resume.pdf`.
- Acessível por teclado e leitores de tela, verificado com o axe a cada mudança.
- Números de open source vindos do GitHub e do pub.dev. Se algum deles estiver fora do ar, o site continua mostrando tudo.
- Funciona sem JavaScript e imprime bem, com todo o conteúdo visível.
- Respeita a preferência por menos movimento: sem rolagem suave, cursor personalizado ou contadores animados.
- Preparado para buscadores e redes sociais: dados estruturados, sitemap com todos os idiomas e imagem de compartilhamento para cada página.
- Links da versão anterior, como `/cv.pdf` e os antigos links de seção, continuam levando ao lugar certo.

## Conteúdo

| O quê                                        | Onde                         |
| -------------------------------------------- | ---------------------------- |
| Perfil, links e contato                      | `src/content/profile.ts`     |
| Projetos, carreira, tecnologias, open source | `src/content/*.ts`           |
| Texto traduzido desses módulos               | `src/content/copy/`          |
| Currículo                                    | `src/content/resume/`        |
| Textos da interface                          | `src/messages/<locale>.json` |
| Idiomas e caminhos traduzidos                | `src/i18n/routing.ts`        |

Todos os idiomas precisam ter as mesmas chaves; a checagem de tipos e os testes unitários falham quando falta uma tradução.

## Tecnologias

| Papel       | Escolha                                                 |
| ----------- | ------------------------------------------------------- |
| Framework   | Next.js 16 (App Router), React 19, TypeScript           |
| Idiomas     | next-intl                                               |
| Estilo      | Tailwind CSS 4                                          |
| Animação    | Motion, Lenis                                           |
| Currículo   | @react-pdf/renderer                                     |
| Validação   | Zod                                                     |
| Testes      | Vitest, Testing Library, Playwright, axe, Lighthouse CI |
| Ferramentas | pnpm, ESLint, Prettier, Husky, lint-staged, commitlint  |

## Arquitetura

As rotas em `src/app/[locale]` são finas e renderizam componentes de `src/components`. Texto nunca fica em componente: os textos da interface vêm de `src/messages`, e tudo sobre a pessoa e os projetos vem de `src/content`, onde os dados neutros e o texto traduzido se juntam por id. O servidor renderiza todas as páginas e manda ao navegador só o idioma atual. Veja [docs/architecture.pt-BR.md](docs/architecture.pt-BR.md) para a estrutura, as fronteiras e as decisões por trás delas.

## Começando

### Pré-requisitos

- Node.js 26 (versão no `.nvmrc`)
- pnpm

### Instalação

```bash
git clone https://github.com/dariomatias-dev/portfolio.git
cd portfolio
pnpm install
cp .env.example .env.local
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000).

O `GITHUB_TOKEN` no `.env.local` é opcional. Sem ele, a API do GitHub permite 60 requisições por hora, o que basta para desenvolver; um token sem nenhuma permissão aumenta o limite.

## Scripts

| Comando                 | Descrição                                              |
| ----------------------- | ------------------------------------------------------ |
| `pnpm dev`              | Inicia o servidor de desenvolvimento                   |
| `pnpm build`            | Gera a build de produção                               |
| `pnpm start`            | Serve a build de produção                              |
| `pnpm lint`             | Roda o ESLint                                          |
| `pnpm typecheck`        | Checa os tipos                                         |
| `pnpm format`           | Formata com o Prettier                                 |
| `pnpm test`             | Roda os testes unitários                               |
| `pnpm test:coverage`    | Roda os testes unitários com cobertura                 |
| `pnpm test:e2e:install` | Instala o Chromium usado pelo Playwright               |
| `pnpm test:e2e`         | Roda os testes end-to-end contra a build de produção   |
| `pnpm test:lighthouse`  | Confere o orçamento do Lighthouse na build de produção |

## Testes

| Tipo       | Comando                | O que verifica                                                                   |
| ---------- | ---------------------- | -------------------------------------------------------------------------------- |
| Unitário   | `pnpm test:coverage`   | Componentes, conteúdo e utilitários; no mínimo 80% de cobertura por arquivo      |
| End-to-end | `pnpm test:e2e`        | Cada seção no desktop e num Pixel 7, com varreduras de acessibilidade do axe     |
| Lighthouse | `pnpm test:lighthouse` | Pontuações, Core Web Vitals e limites de tamanho definidos em `lighthouserc.cjs` |

Os testes end-to-end e o Lighthouse precisam de `pnpm build` antes e de `pnpm test:e2e:install` uma vez. O CI roda todos eles, além de lint, tipos, formatação e mensagens de commit, em todo pull request.

## Deploy

[dariomatias.dev](https://dariomatias.dev) roda na Vercel e publica a `main` em produção; cada pull request ganha um preview.

As versões são marcadas à mão como `vX.Y.Z`, seguindo SemVer.

| Variável       | Obrigatória | Para quê                                                                             |
| -------------- | ----------- | ------------------------------------------------------------------------------------ |
| `GITHUB_TOKEN` | não         | Aumenta o limite da API do GitHub para os números ao vivo; não precisa de permissões |

## Documentação

| Documento                                                | Cobre                                                                                   |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| [docs/architecture.pt-BR.md](docs/architecture.pt-BR.md) | Estrutura, fronteiras, fluxo do conteúdo, animação, sem JS, impressão e versões fixadas |
| [docs/security.pt-BR.md](docs/security.pt-BR.md)         | Escopo e como reportar uma vulnerabilidade                                              |

## Segurança

Achou uma vulnerabilidade? Não abra uma issue pública. Veja [docs/security.pt-BR.md](docs/security.pt-BR.md) para reportar de forma privada.

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE) para mais detalhes.

## Autor

Desenvolvido por **Dário Matias**:

- **Portfólio**: [dariomatias.dev](https://dariomatias.dev)
- **GitHub**: [dariomatias-dev](https://github.com/dariomatias-dev)
- **E-mail**: [dariomatias.dev@gmail.com](mailto:dariomatias.dev@gmail.com)
- **Instagram**: [@dariomatias_dev](https://instagram.com/dariomatias_dev)
- **LinkedIn**: [linkedin.com/in/dariomatias-dev](https://linkedin.com/in/dariomatias-dev)
