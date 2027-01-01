<strong>Idioma:</strong> <a href="architecture.md">English</a> | <a href="architecture.es.md">Español</a> | Português (Brasil)

# Arquitetura

Um site Next.js App Router com uma página por idioma. Os projetos abrem num painel de detalhes sobre ela; cada um também tem um endereço próprio, que renderiza a mesma página com o painel já aberto. Tudo é renderizado no servidor a partir de conteúdo tipado; o cliente recebe só o idioma atual e hidrata as partes interativas.

## Estrutura

```text
.
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx           # fontes, providers, metadados, CSS sem JS e de impressão
│   │   │   ├── page.tsx             # a home
│   │   │   ├── projects/[slug]/     # um projeto: a home com o painel de detalhes aberto
│   │   │   ├── resume.pdf/route.ts  # o currículo, renderizado na build
│   │   │   ├── og.png/route.tsx    # imagem de compartilhamento por idioma (projetos têm a sua)
│   │   │   ├── not-found.tsx        # 404 traduzido
│   │   │   ├── [...rest]/           # manda caminhos desconhecidos para o 404 traduzido
│   │   │   └── globals.css          # tokens, utilitários, regras de impressão
│   │   └── icon.svg, robots.ts, sitemap.ts
│   ├── components/
│   │   ├── sections/                # um arquivo por seção da home (hero, about, cycle, ...)
│   │   ├── layout/                  # cabeçalho e rodapé
│   │   ├── animated-icons/          # ícones copiados de fora, veja o README da pasta
│   │   └── *.tsx                    # peças compartilhadas: providers, intro, painel do projeto, ...
│   ├── content/
│   │   ├── *.ts                     # dados neutros (ids, links, anos, tecnologias)
│   │   ├── copy/<locale>.ts         # texto traduzido desses dados
│   │   └── resume/<locale>.ts       # texto do currículo
│   ├── messages/<locale>.json       # textos da interface (next-intl)
│   ├── i18n/                        # idiomas, rotas, configuração da requisição, metadados
│   ├── lib/                         # lógica sem marcação: dados ao vivo, currículo, URLs antigas, ...
│   ├── test/                        # utilitários, mocks e fixtures dos testes unitários
│   └── proxy.ts                     # detecção de idioma e redirecionamentos (next-intl)
├── e2e/                             # specs do Playwright, uma por seção ou assunto
└── public/projects/                 # capturas dos projetos
```

## Fronteiras

- **Rotas são finas.** Arquivos em `src/app` leem parâmetros, montam metadados e renderizam um componente de `src/components`. Não guardam layout nem texto.
- **Texto nunca fica em componente.** Os textos da interface vêm de `src/messages`; tudo sobre a pessoa e os projetos vem de `src/content`. Um componente que precisa de uma frase a pega de um dos dois.
- **`src/content` só guarda dados.** Sem React, sem formatação. Dados neutros e texto traduzido se juntam por id em `getContent(locale)` ([`src/content/index.ts`](../src/content/index.ts)), e o sistema de tipos obriga cada idioma a fornecer cada id.
- **`src/lib` guarda lógica sem marcação**, para ser testada sem renderizar e compartilhada pelo site, pelo currículo e pelos dados estruturados.
- **Servidor primeiro.** Páginas, metadados, currículo e imagens de compartilhamento rodam no servidor. Só são componentes de cliente os que animam, escutam o ponteiro ou guardam estado.

## Conteúdo e idiomas

O conteúdo é dividido em dois para que as traduções não se afastem dos dados:

| Tipo                                 | Onde                           | Exemplo                                      |
| ------------------------------------ | ------------------------------ | -------------------------------------------- |
| Dados neutros, iguais em todo idioma | `src/content/*.ts`             | slug, ano, tecnologias e links de um projeto |
| Texto desses dados                   | `src/content/copy/<locale>.ts` | resumo e funcionalidades do projeto          |
| Textos da interface                  | `src/messages/<locale>.json`   | botões, títulos, rótulos ARIA                |

`ContentCopy` é indexado pelos ids dos dados neutros, então uma tradução faltando ou com id errado falha na checagem de tipos. Os testes unitários em [`src/messages/messages.test.ts`](../src/messages/messages.test.ts) e [`src/content/content.test.ts`](../src/content/content.test.ts) também comparam chaves e placeholders.

As rotas usam [next-intl](https://next-intl.dev) com `localePrefix: "always"` e caminhos traduzidos ([`src/i18n/routing.ts`](../src/i18n/routing.ts)). [`src/proxy.ts`](../src/proxy.ts) escolhe o idioma de `/` pelo cookie ou pelo `Accept-Language`, e ignora caminhos com ponto, para que arquivos sejam servidos como arquivos.

**Decisão: `dynamicParams = false` no layout de `[locale]`.** Sem isso, uma requisição como `/favicon.ico` casava com `[locale]`, renderizava o layout com um idioma desconhecido e respondia 500. Com isso, só os três idiomas renderizam e o resto é um 404 simples.

## Envio do conteúdo ao navegador

Componentes de cliente leem o conteúdo com `useContent()` ([`src/components/content-provider.tsx`](../src/components/content-provider.tsx)), não importando `getContent`. O layout passa do servidor só o conteúdo do idioma atual.

**Decisão:** importar `getContent` num componente de cliente levava os três idiomas para o JavaScript. Passar só um idioma reduziu a home de 349 KB para 322 KB de JavaScript comprimido. Os ícones das tecnologias são componentes e não atravessam do servidor para o cliente, então `serializeContent` os remove e o provider os recoloca pelo id.

## Dados ao vivo

[`src/lib/live-data.ts`](../src/lib/live-data.ts) busca no servidor o GitHub (perfil, estrelas, último push) e o pub.dev (pontuações, versões), com cache de um dia.

- Toda resposta é validada com Zod; qualquer falha de rede, HTTP ou formato devolve `null`, e a seção usa os números estáticos. A página nunca falha porque uma API falhou.
- O `GITHUB_TOKEN` só é enviado para `api.github.com`, nunca para outro host e nunca para o navegador.

## Animação

- **Intro.** [`src/components/intro.tsx`](../src/components/intro.tsx) toca uma vez por sessão da aba (`sessionStorage`), dura no mínimo 2,1 s e só sai depois que as fontes carregam (no máximo 3 s), para o texto da hero não mudar de lugar. A hero espera por ela com um pequeno store externo ([`src/lib/intro.ts`](../src/lib/intro.ts)).
- **Rolagem suave** usa Lenis, acessível por [`src/lib/lenis.ts`](../src/lib/lenis.ts) para que o menu possa pausá-la.
- **Movimento reduzido** desliga o Lenis, o cursor personalizado e os contadores, e mostra todos os elementos no estado final.
- **Decisão: o corte da hero usa `strokeDasharray` explícito.** As linhas usam `vectorEffect="non-scaling-stroke"`, e o Motion 15 desenha `pathLength` nessas linhas com um tracejado diferente do Motion 14. Animar o dash array diretamente mantém o visual original em qualquer versão do Motion.
- **Decisão: títulos divididos mantêm um espaço não separável dentro de cada palavra.** Cada palavra é um `inline-block`, onde um espaço comum no fim some. `SplitHeading` ([`src/components/motion-primitives.tsx`](../src/components/motion-primitives.tsx)) acrescenta ` `, o que também decide onde títulos longos quebram.
- **Decisão: `detachSpaces` em volta de rich text.** O navegador pesa as quebras de linha por nó de texto. [`src/lib/rich-text.ts`](../src/lib/rich-text.ts) move o espaço antes de um trecho destacado para um nó próprio, para que parágrafos traduzidos quebrem como JSX escrito à mão.

## Sem JavaScript e na impressão

O layout define uma folha de estilo para o estado final da página (`FINAL_STATE_CSS` em [`src/app/[locale]/layout.tsx`](../src/app/[locale]/layout.tsx)) e a usa duas vezes: dentro de `<noscript>` e como `<style media="print">`. Os elementos participam por marcadores:

| Marcador             | Efeito                                                       |
| -------------------- | ------------------------------------------------------------ |
| `data-nojs="hide"`   | escondido sem JavaScript (o que precisa dele para funcionar) |
| `data-nojs="show"`   | mostrado sem JavaScript (alternativas)                       |
| `data-nojs="settle"` | estado inicial da animação removido                          |
| `data-nojs="reveal"` | visível mesmo se espera pela intro                           |
| `data-print-hide`    | fora da impressão (faixas decorativas, trilhos fixos)        |

A home evita `<Suspense>`: conteúdo em streaming chega num contêiner escondido que só o JavaScript move para o lugar.

## Currículo, metadados e endereços antigos

- **Currículo.** [`src/app/[locale]/resume.pdf/route.ts`](../src/app/[locale]/resume.pdf/route.ts) renderiza um PDF por idioma na build com `@react-pdf/renderer`, a partir de [`src/lib/resume`](../src/lib/resume) e [`src/content/resume`](../src/content/resume).
- **Metadados.** Links canônicos, `hreflang` e `x-default` vêm de [`src/i18n/metadata.ts`](../src/i18n/metadata.ts); o sitemap lista todos os idiomas. Os dados estruturados ([`src/lib/structured-data.ts`](../src/lib/structured-data.ts)) são um `@graph` por página ligado por `@id`, com `<` escapado.
- **Decisão: as imagens de compartilhamento são route handlers `og.png`, não arquivos `opengraph-image`.** O Next.js não gera esses arquivos na build quando usam `generateImageMetadata` sob segmentos dinâmicos, então cada requisição desenharia a imagem de novo.
- **Endereços antigos.** [`src/lib/legacy.ts`](../src/lib/legacy.ts) redireciona `/cv.pdf` para o currículo no idioma do leitor (307, pois depende da requisição) e reescreve as âncoras antigas de seção ao carregar.

## Versões fixadas

Toda dependência no [`package.json`](../package.json) é fixada numa versão exata e só muda por um pull request em que o CI rodou. Duas ficam abaixo do major mais recente, e o [`.github/dependabot.yml`](../.github/dependabot.yml) ignora as atualizações de major delas:

| Pacote        | Segurado em | Por quê                                                                      | Sai quando                                    |
| ------------- | ----------- | ---------------------------------------------------------------------------- | --------------------------------------------- |
| `typescript`  | 6.0.x       | O `typescript-eslint` 8.74 aceita `<6.1.0`; acima disso, o `pnpm lint` falha | o `typescript-eslint` suportar o TypeScript 7 |
| `@types/node` | 26.x        | Precisa bater com o Node.js em que o site roda (`.nvmrc`, `engines`)         | o site for para o próximo Node.js LTS         |

`next` e `eslint-config-next` têm sempre a mesma versão. Antes de atualizar o Next.js, leia as notas da versão e a documentação em `node_modules/next/dist/docs/`: esta linha de major já renomeou convenções de arquivo (`middleware.ts` virou `proxy.ts`).
