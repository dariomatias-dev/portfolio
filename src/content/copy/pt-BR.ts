import type { ContentCopy } from "../types";

/** Brazilian Portuguese content. The source language: other locales translate from here. */
export const pt = {
  profile: {
    role: "Desenvolvedor Full Cycle",
    location: "Areial, Paraíba, Brasil",
    education:
      "Tecnólogo em Análise e Desenvolvimento de Sistemas, IFPB (2024 a 2026)",
    mailSubject: "Contato pelo portfólio",
  },
  areas: {
    web: {
      title: "Web",
      text: "Aplicações e sites de produto com Next.js e TypeScript, cobrindo rotas, formulários, autenticação e consumo de APIs próprias.",
    },
    mobile: {
      title: "Mobile",
      text: "Aplicações Flutter para Android, iOS, web e desktop, com organização feature-first, MVVM e persistência local. Publicação na Google Play.",
    },
    backend: {
      title: "Backend",
      text: "APIs HTTP e serviços em Go, Java e Node.js, com modelagem relacional, autenticação e integração com serviços externos.",
    },
    oss: {
      title: "Open Source",
      text: "Pacotes Flutter e Go publicados, com API pública documentada, exemplos e versionamento.",
    },
  },
  cycle: {
    understand: {
      verb: "Entender",
      title: "Problema antes da solução",
      text: "Começo pelo domínio: quem usa, o que precisa resolver e quais regras sustentam o negócio. Daí saem os requisitos e o modelo de dados.",
      proof: [
        {
          label: "My Commerce",
          detail: "SaaS modelado a partir da rotina de pequenos empreendedores",
        },
        {
          label: "SQL Studio",
          detail: "Esquemas prontos com dados iniciais para estudo",
        },
      ],
    },
    design: {
      verb: "Projetar",
      title: "Arquitetura e interface",
      text: "Defino fronteiras, camadas e fluxos antes da primeira tela. MVVM, Clean Architecture e feature-first para crescer sem reescrever.",
      proof: [
        {
          label: "Academic Planner",
          detail: "Referência de arquitetura para apps de médio e grande porte",
        },
        {
          label: "Agent Skills",
          detail: "Design system, rotas e testes documentados como padrão",
        },
      ],
    },
    build: {
      verb: "Construir",
      title: "Web, mobile e backend",
      text: "Implemento o produto de ponta a ponta: interfaces em Next.js, apps em Flutter e APIs em Spring Boot e Go sobre bancos relacionais.",
      proof: [
        {
          label: "My Commerce",
          detail: "API em Spring Boot servindo o painel em Next.js",
        },
        {
          label: "Music App",
          detail: "Reprodução em segundo plano e banco local offline-first",
        },
      ],
    },
    validate: {
      verb: "Validar",
      title: "Qualidade como requisito",
      text: "Testes unitários e ponta a ponta, auditoria de acessibilidade e políticas de segurança fazem parte da entrega, não de uma etapa posterior.",
      proof: [
        {
          label: "MacDocs",
          detail: "Vitest, Playwright, axe e Content Security Policy",
        },
        {
          label: "Flutter Result",
          detail: "Erros modelados explicitamente em vez de exceções",
        },
      ],
    },
    ship: {
      verb: "Entregar",
      title: "Do build à loja",
      text: "Build de release, publicação em loja, conteinerização e deploy. O produto só existe quando chega às mãos de quem usa.",
      proof: [
        {
          label: "Flutter Guide",
          detail: "Publicado na Google Play, com site oficial",
        },
        {
          label: "Pacotes",
          detail: "Publicados em pub.dev e pkg.go.dev",
        },
      ],
    },
    evolve: {
      verb: "Evoluir",
      title: "Manter e melhorar",
      text: "Versionamento, documentação, internacionalização e beta com usuários reais. Software bom é o que continua fácil de mudar.",
      proof: [
        {
          label: "SQL Studio",
          detail: "Beta fechado e interface em três idiomas",
        },
        {
          label: "Pacotes",
          detail: "API pública documentada, exemplos e versões",
        },
      ],
    },
  },
  layers: {
    interface: {
      label: "Interface",
      caption:
        "Onde o usuário toca o produto. Componentes tipados, rotas, estados de carregamento e acessibilidade tratados como requisito.",
    },
    mobile: {
      label: "Mobile",
      caption:
        "Apps Flutter multiplataforma com MVVM, Riverpod, navegação tipada com go_router e arquitetura feature-first.",
    },
    services: {
      label: "Serviços",
      caption:
        "APIs REST com contratos claros, autenticação e camadas bem separadas, do controller ao repositório.",
    },
    data: {
      label: "Dados",
      caption:
        "Modelagem relacional, consultas explícitas e persistência local para experiências offline-first.",
    },
    infra: {
      label: "Infra",
      caption:
        "Ambientes reprodutíveis, versionamento disciplinado e automação do caminho até a produção.",
    },
  },
  stats: {
    experienceYears: "anos com apps em produção",
    publishedApps: "apps publicados na Google Play",
    packages: "pacotes open source publicados",
    repositories: "repositórios públicos no GitHub",
  },
  projects: {
    elevasign: {
      kind: "App mobile na Media4ALL",
      summary:
        "Plataforma de assinatura digital com validade jurídica, usada por empresas para gerir contratos e documentos. No aplicativo, levo tudo isso para o celular: assinar, acompanhar e organizar documentos de qualquer lugar.",
      highlight:
        "Estou no projeto desde as primeiras versões: comecei como estagiário e hoje atuo como desenvolvedor full stack.",
      features: [
        "Assinatura com certificado ICP-Brasil, assinatura eletrônica, token e aceite digital.",
        "Acompanhamento dos documentos pendentes e do andamento de cada assinatura.",
        "Painéis com indicadores dos documentos e das assinaturas.",
        "Resumo inteligente, com perguntas e respostas sobre o documento.",
      ],
      caseStudy: {
        problem:
          "Empresas e seus colaboradores precisavam assinar documentos com validade jurídica e acompanhar processos sem depender do computador. O desafio era levar a plataforma para o celular sem abrir mão de segurança nem de clareza.",
        decisions: [
          "Organizo as funcionalidades em camadas, para que regras de negócio, dados e telas evoluam sem se atrapalhar.",
          "Escrevo testes automatizados para as jornadas principais do app.",
          "Mantenho o app preparado para mais de um idioma.",
        ],
        architecture:
          "O app é feito em Flutter, com Riverpod para o estado e o código organizado por funcionalidade.",
        challenges: [
          "Cuidar de fluxos em que um erro custa caro, como certificado digital, biometria facial e prova de vida.",
          "Integrar recursos nativos, como câmera e notificações, no Android e no iOS.",
          "Evoluir o app com o produto em uso, sem atrapalhar quem depende dele no dia a dia.",
        ],
        result: [
          "Um aplicativo publicado na Google Play, que acompanho desde a primeira versão.",
          "Mais de 5 mil downloads na Google Play.",
        ],
      },
    },
    "sql-studio": {
      kind: "App Android offline-first",
      summary:
        "Criei o SQL Studio para quem quer praticar SQL sem instalar nada e sem precisar de internet. O app vem com bancos de exemplo, um editor para escrever consultas e um console que mostra o resultado na hora.",
      highlight:
        "Quando uma consulta dá errado, o erro aparece de forma clara, e o banco volta ao estado original com um toque. A interface está em português, inglês e espanhol.",
      features: [
        "Bancos de dados de exemplo prontos para consultar, cada um com sua estrutura e seus dados.",
        "Um editor com destaque de sintaxe e modo tela cheia, para escrever com conforto.",
        "Visualização da estrutura do banco sem precisar escrever SQL.",
        "Sugestões de consultas, das mais simples às mais avançadas, para quem está começando.",
        "Interface em três idiomas e tema claro, escuro ou do sistema.",
      ],
    },
    "my-commerce": {
      kind: "SaaS · projeto acadêmico",
      summary:
        "Uma plataforma para pequenos empreendedores criarem e cuidarem da própria loja virtual. Desenvolvi o projeto sozinho no IFPB, para três disciplinas ao mesmo tempo: Desenvolvimento de Aplicações Web II, Banco de Dados II e Análise e Projeto de Sistemas.",
      highlight:
        "Cuidei de tudo, da modelagem ao painel: uma API em Spring Boot documentada com Swagger, um painel em Next.js e cada tipo de dado guardado onde faz mais sentido, com PostgreSQL, Redis, MinIO e MongoDB.",
      features: [
        "Três perfis de acesso: cliente, dono da loja e administrador, cada um vendo apenas o que precisa.",
        "Pelo painel, o dono da loja cria e gerencia lojas, produtos e pedidos.",
        "Imagens de lojas e produtos guardadas em um serviço de arquivos próprio (MinIO).",
        "Estrutura do banco versionada, com as regras mais importantes aplicadas direto no PostgreSQL.",
        "Um único comando sobe banco, API e painel juntos, com Docker.",
      ],
      caseStudy: {
        problem:
          "Muitos pequenos empreendedores querem vender pela internet, mas não têm conhecimento técnico para montar uma loja. Ao mesmo tempo, eu precisava de um projeto que atendesse a três disciplinas do IFPB: análise e projeto, banco de dados e desenvolvimento web.",
        decisions: [
          "Separei o sistema em uma API em Spring Boot, documentada com Swagger, e um painel em Next.js que a consome.",
          "Escolhi um armazenamento para cada tipo de dado: PostgreSQL para o núcleo, Redis para cache e sessões, MinIO para imagens e MongoDB para registros de uso.",
          "Coloquei as regras mais importantes direto no banco e versionei toda a estrutura com Liquibase.",
          "Defini três perfis de acesso desde o início: cliente, dono da loja e administrador.",
        ],
        architecture:
          "API e painel ficam no mesmo repositório. Com o Docker Compose, PostgreSQL, Redis, MinIO e MongoDB sobem juntos, e um único comando inicia banco, API e painel.",
        challenges: [
          "Manter quatro serviços de dados conversando bem, cada um com uma responsabilidade clara.",
          "Levar o que modelei na disciplina de análise até o banco e a interface, sem perder a coerência entre as três disciplinas.",
        ],
        result: [
          "Um sistema completo, do banco ao painel, que qualquer pessoa consegue rodar com um comando.",
          "Documentação de cada parte e da API, com o passo a passo para instalar e executar.",
        ],
      },
    },
    "adilson-hair-stylist": {
      kind: "Site para salão de beleza",
      summary:
        "Site que criei para um salão de beleza de Areial (PB), pensado para levar o visitante ao agendamento: serviços com preços, horários, localização, galeria, perguntas frequentes e um formulário que monta a mensagem e abre o WhatsApp.",
      highlight:
        "Está no ar com domínio próprio. Confirmei cada informação com o dono do salão e pensei o layout primeiro para o celular, de onde vem a maior parte dos clientes.",
      features: [
        "Um formulário de agendamento que monta a mensagem e abre o WhatsApp do salão.",
        "Serviços com preços, horários de funcionamento e aviso de aberto ou fechado.",
        "Galeria, perguntas frequentes e localização com rota pelo Google Maps.",
        "Preparado para aparecer bem nos buscadores e ao ser compartilhado nas redes sociais.",
      ],
    },
    avero: {
      kind: "Conceito de loja virtual",
      summary:
        "Um conceito de loja de eletrônicos pensado para o jeito brasileiro de comprar: parcelas, frete por CEP e total no Pix aparecem exatamente onde a pessoa espera encontrar.",
      highlight:
        "Criei para explorar o que deixa uma loja online fácil de usar, da vitrine ao carrinho.",
      features: [
        "Carrossel de destaque, menu de departamentos e uma busca que sugere enquanto você digita.",
        "Ofertas relâmpago com contagem regressiva e vitrines que rolam com o arraste.",
        "Catálogo em grade ou lista, com filtros que ficam no endereço da página para compartilhar uma busca pronta.",
        "Página de produto com galeria por cor, zoom, parcelas e frete por CEP.",
        "Carrinho com desfazer, salvar para depois, cupom e total no Pix ou no cartão.",
      ],
    },
    zenite: {
      kind: "Conceito de loja virtual",
      summary:
        "Um conceito de loja de drones feito para ajudar quem não sabe qual escolher. Usei os dados das fichas técnicas oficiais da DJI para que cada comparação seja fiel ao produto real.",
      highlight:
        "Quem visita pode comparar modelos, receber uma recomendação e descobrir quais acessórios servem no próprio drone.",
      features: [
        "Comparação de até quatro drones lado a lado, com a seleção salva no endereço da página.",
        "Um assistente que recomenda o drone ideal a partir do uso, do orçamento e da experiência.",
        "Busca de acessórios compatíveis e kits que entram no carrinho de uma vez.",
        "Guias de voo e um resumo das regras brasileiras para quem está começando.",
        "Carrinho, favoritos, checkout e área da conta com pedidos e endereços.",
      ],
    },
    "verde-fitness": {
      kind: "Conceito de site para academia",
      summary:
        "Um site de página única para academia, que responde o que a pessoa quer saber antes de se matricular: modalidades, estrutura, professores, planos e como agendar a primeira visita pelo WhatsApp.",
      features: [
        "Modalidades em destaque, que você controla com clique, toque ou teclado.",
        "Estrutura, professores com atalho para o WhatsApp e planos com o principal em evidência.",
        "Depoimentos em movimento, perguntas frequentes e um botão de WhatsApp sempre à mão.",
        "Testes automatizados e verificação de acessibilidade.",
      ],
    },
    "flutter-guide": {
      kind: "App educacional",
      summary:
        "Um aplicativo para aprender Flutter na prática: cada exemplo roda dentro do próprio app, ao lado do código que o gera. Está publicado na Google Play desde 2024, e sigo cuidando dele desde então.",
      features: [
        "Um catálogo de widgets, funções e pacotes, cada um com código e demonstração interativa.",
        "Temas para os exemplos de código, favoritos e busca.",
        "Interface em português, inglês e espanhol, com tema claro e escuro.",
      ],
    },
    "go-pkg": {
      kind: "Plataforma web",
      summary:
        "Escolher um pacote Go costuma exigir várias abas abertas. No Go PKG, reuni tudo em um só lugar: busca, detalhes de cada pacote, comparação lado a lado e um assistente com inteligência artificial.",
      features: [
        "Busca com filtros por categoria e ordenação por estrelas, forks ou atualização.",
        "Página de cada pacote com documentação, versões, histórico de releases e nota de qualidade.",
        "Comparação de vários pacotes lado a lado e favoritos salvos no navegador.",
        "Gopher AI: um assistente com inteligência artificial (Gemini) que explica pacotes, gera exemplos e responde dúvidas sobre Go.",
        "Resumo de cada pacote gerado por IA e tema claro e escuro.",
      ],
      caseStudy: {
        problem:
          "Para escolher um pacote Go, eu sempre acabava juntando informação de vários lugares: estrelas, licença, versões, releases e qualidade do código. Quis criar um lugar que reunisse tudo isso, como uma alternativa prática ao pkg.go.dev.",
        decisions: [
          "Combinei três fontes de dados: a API do GitHub, o repositório oficial de módulos Go e o Go Report Card.",
          "Deixei as chaves de acesso, como as do GitHub e do Gemini, apenas no servidor, longe do navegador.",
          "Organizei o código em camadas com dependência em um só sentido, o que mantém a lógica fácil de testar.",
          "Validei as respostas da API e padronizei a forma de reportar erros.",
        ],
        architecture:
          "Next.js com renderização no servidor e o cache do próprio framework. Uma rota especial aceita endereços de pacotes com barras, como golang.org/x/net, e o Gopher AI usa o Gemini com o contexto do pacote que você está vendo.",
        challenges: [
          "Lidar com limites e falhas de três serviços externos sem que a página quebre para quem está usando.",
          "Dar à IA o contexto certo, para que ela responda sobre o pacote aberto ou sobre Go em geral.",
        ],
        result: [
          "Uma plataforma no ar, com busca, comparação, favoritos e resumos gerados por IA.",
          "Testes automatizados de unidade e de ponta a ponta, incluindo acessibilidade.",
          "Documentação de arquitetura, segurança e contribuição em três idiomas.",
        ],
      },
    },
    "mac-docs": {
      kind: "Documentação de estudo",
      summary:
        "Transformei o conteúdo de Matemática Aplicada à Computação em um site de estudo fácil de navegar, com fórmulas, busca e componentes interativos para praticar.",
      features: [
        "Cada página de conteúdo vira, automaticamente, rota, item de menu e resultado de busca.",
        "Fórmulas matemáticas e componentes interativos, como passo a passo, provas e calculadoras de conjuntos e matrizes.",
        "Um sumário que acompanha sua leitura, tempo estimado e pré-requisitos de cada página.",
        "Anotações por página salvas no seu navegador, com busca, exportação e desfazer.",
        "Testes automatizados, auditoria de acessibilidade e políticas de segurança configuradas.",
      ],
    },
    "music-app": {
      kind: "App Android offline-first",
      summary:
        "Um player de música que transforma os arquivos do seu celular em uma biblioteca organizada, com playlists, letras e estatísticas de audição.",
      features: [
        "A biblioteca é montada a partir dos arquivos do aparelho, com faixas, álbuns, artistas e capas.",
        "Reprodução sem pausa entre faixas, transição suave, velocidade ajustável e timer, com controles na notificação.",
        "Playlists que você reorganiza arrastando, favoritos, busca e letras.",
        "Controle do armazenamento por pasta e estatísticas do que você mais ouve.",
        "Interface em quatro idiomas, tema claro e escuro e rótulos para leitores de tela.",
      ],
    },
    "catch-the-cat": {
      kind: "Jogo multiplataforma",
      summary:
        "Um jogo de estratégia em tabuleiro hexagonal: a cada jogada você coloca uma barreira e tenta cercar o gato antes que ele escape. Roda em Android, web e desktop a partir do mesmo código.",
      features: [
        "Tabuleiro de 11 por 11 casas, com uma barreira por jogada.",
        "Três níveis de dificuldade, que mudam o tabuleiro inicial e a esperteza do gato.",
        "Placar de vitórias e derrotas guardado entre as partidas.",
        "Código organizado por funcionalidade, com a lógica do jogo separada das telas.",
      ],
    },
    "flutter-guide-web": {
      kind: "Site oficial de produto",
      summary:
        "O site do Flutter Guide, com os recursos do app, capturas de tela, política de privacidade e acesso direto à Google Play.",
      features: [
        "Disponível em português, inglês e espanhol.",
        "Uma página de novidades montada a partir do histórico de versões do app, atualizada automaticamente.",
        "Links que abrem no app o exemplo compartilhado, com a Google Play como alternativa.",
        "Acessibilidade verificada em cada página, otimização para buscadores e cabeçalhos de segurança.",
      ],
    },
    "go-auth": {
      kind: "API de autenticação",
      summary:
        "Um sistema de cadastro, login e permissões em Go, com PostgreSQL, consultas tipadas e Docker Compose.",
    },
    "nestjs-auth": {
      kind: "API de autenticação",
      summary:
        "Um sistema de cadastro, login e permissões em NestJS, com Prisma, PostgreSQL e JWT.",
    },
  },
  packages: {
    scroll_infinity:
      "Rolagem infinita com carregamento paginado para listas dinâmicas em Flutter.",
    flutter_syntax_highlighter:
      "Realce de sintaxe para Dart e Flutter com temas claro e escuro, numeração e seleção.",
    "go-validators":
      "Validadores combináveis para aplicações Go, com API simples e extensível.",
  },
  references: {
    academic_planner_app: {
      topic:
        "MVVM, Clean Architecture e feature-first para apps de médio e grande porte.",
      tag: "Arquitetura",
    },
    flutter_http_architecture: {
      topic:
        "Camada de rede desacoplada, com erros semânticos e retentativa automática.",
      tag: "Rede",
    },
    flutter_result: {
      topic:
        "Sucesso e falha modelados explicitamente com o conceito de Result.",
      tag: "Erros",
    },
    flutter_navigation: {
      topic:
        "Do Navigator nativo ao GoRouter: parâmetros, redirecionamentos e shells.",
      tag: "Navegação",
    },
    flutter_i18n_architecture: {
      topic: "Internacionalização organizada em camadas para apps Flutter.",
      tag: "Idiomas",
    },
    materials: {
      topic:
        "Materiais de estudo sobre diversas tecnologias, com referências complementares.",
      tag: "Estudo",
    },
  },
  experience: {
    role: "Desenvolvedor Full Stack",
    place: "João Pessoa, PB · Remoto",
    text: "Desenvolvo e mantenho o aplicativo do ElevaSign, plataforma de assinatura digital publicada na Google Play. Estou no projeto desde as primeiras versões: comecei como estagiário e hoje atuo como desenvolvedor full stack.",
    phases: {
      contractor: "Desenvolvedor Full Stack",
      internship: "Desenvolvedor Mobile",
    },
  },
  timeline: {
    "2022": {
      title: "Primeiros passos",
      text: [
        "Comecei a programar por conta própria no segundo bimestre do terceiro ano do ensino médio, sem conhecer ninguém da área. Tudo começou pelo **JavaScript** e, logo depois, com HTML e CSS, vieram os primeiros sites.",
        "Desde o início, adotei uma regra que mantenho até hoje: **aprender construindo**. Cada tecnologia nova virava um projeto próprio, e foi assim que cheguei ao React, ao TypeScript e ao Next.js.",
      ],
      tags: ["JavaScript", "React", "Next.js"],
    },
    "2023": {
      title: "Do servidor ao Flutter",
      text: [
        "Com a base da web consolidada, segui para o backend. Usando Node.js e TypeScript, construí minhas **primeiras APIs**, entre elas um sistema de autenticação com NestJS.",
        "No mesmo ano, comecei a explorar o mobile. Passei pelo Kotlin com Jetpack Compose e pelo React Native até que um desenvolvedor me indicou o **Flutter**, que desde então é a base do meu trabalho no mobile.",
      ],
      tags: ["Node.js", "NestJS", "Flutter"],
    },
    "2024": {
      title: "Faculdade e primeiro emprego",
      text: [
        "Em fevereiro, entrei no curso de **Análise e Desenvolvimento de Sistemas do IFPB**. Um mês e meio depois, veio o primeiro emprego: **estagiário na Media4ALL**, desenvolvendo em Flutter o aplicativo do ElevaSign desde as primeiras versões.",
        "A rotina passou a dividir espaço entre faculdade, trabalho e projetos próprios. Nesse ritmo, publiquei o **Flutter Guide** na Google Play e os pacotes scroll_infinity e go-validators, que mantenho até hoje.",
      ],
      tags: ["IFPB", "Media4ALL", "Google Play", "pub.dev"],
    },
    "2025": {
      title: "Produtos de ponta a ponta",
      text: [
        "Na faculdade, o **My Commerce** reuniu três disciplinas em um só projeto: uma plataforma para pequenos empreendedores criarem suas lojas virtuais, com backend em Spring Boot e painel em Next.js.",
        "Por conta própria, comecei o SQL Studio, um aplicativo para praticar SQL offline, e publiquei o flutter_syntax_highlighter no pub.dev. Enquanto isso, o ElevaSign seguia crescendo na Media4ALL, e passei a cuidar também dos testes automatizados.",
      ],
      tags: ["Spring Boot", "PostgreSQL", "Next.js"],
    },
    "2026": {
      title: "Full Stack e produtos no ar",
      text: [
        "Concluí o estágio na Media4ALL e passei a atuar como **desenvolvedor full stack**, em contrato PJ, sem sair do ElevaSign, o projeto que acompanho desde a primeira versão.",
        "Nos projetos próprios, criei em Flutter repositórios de referência sobre arquitetura, rede, tratamento de erros, navegação e internacionalização. Na web, lancei o **Go PKG**, uma plataforma para encontrar e comparar pacotes Go que conta com um assistente de inteligência artificial. Também transformei uma disciplina da faculdade no **MacDocs**, um site de estudo com exercícios interativos, e coloquei no ar o site do salão Adilson Hair Stylist.",
        "Para fechar o ano, **concluo a graduação no IFPB** em dezembro.",
      ],
      tags: ["Full Stack", "Arquitetura", "Testes"],
    },
  },
  quotes: [
    {
      text: "A simplicidade é o último grau de sofisticação.",
      author: "Leonardo da Vinci",
    },
    {
      text: "Qualquer tolo consegue escrever código que um computador entenda. Bons programadores escrevem código que humanos entendam.",
      author: "Martin Fowler",
    },
    {
      text: "A melhor maneira de prever o futuro é inventá-lo.",
      author: "Alan Kay",
    },
    {
      text: "Nós somos o que fazemos repetidamente. A excelência, portanto, não é um ato, mas um hábito.",
      author: "Will Durant, sobre Aristóteles",
    },
    {
      text: "A felicidade depende mais do que somos do que do que temos.",
      author: "Arthur Schopenhauer",
    },
    {
      text: "Nada do que foi será de novo do jeito que já foi um dia.",
      author: "Lulu Santos e Nelson Motta",
    },
    {
      text: "Não podemos ensinar nada a ninguém; só podemos ajudá-los a encontrar a resposta dentro de si mesmos.",
      author: "Galileo Galilei",
    },
    {
      text: "Não existe vento favorável para quem não sabe para onde ir.",
      author: "Sêneca",
    },
    {
      text: "O verdadeiro poder é o autocontrole.",
      author: "Buda",
    },
    {
      text: "A verdadeira liberdade é viver de acordo com a própria essência.",
      author: "Epicteto",
    },
    {
      text: "O seu pior pecado é ter se destruído e se traído por nada.",
      author: "Fiódor Dostoiévski",
    },
  ],
  technologies: {
    flutter: {
      about:
        "Toolkit de UI do Google para criar aplicações compiladas nativamente para mobile, web e desktop a partir de uma única base.",
      usage:
        "No ElevaSign, desenvolvo o aplicativo publicado na Google Play, com assinatura por certificado ICP-Brasil, assinatura eletrônica e acompanhamento de documentos.",
      tags: ["Multiplataforma", "MVVM", "Feature-first"],
    },
    dart: {
      about:
        "Linguagem otimizada para o cliente, com null safety e compilação nativa, base do Flutter.",
      usage:
        "Publiquei o scroll_infinity e o flutter_syntax_highlighter no pub.dev, e modelei erros com o conceito de Result no projeto de referência Flutter Result.",
      tags: ["Null safety", "Pacotes", "AOT"],
    },
    react: {
      about: "Biblioteca para construir interfaces a partir de componentes.",
      usage:
        "Este portfólio: seções animadas, o explorador de tecnologias que você está usando e o painel de projetos com navegação por teclado.",
      tags: ["Componentes", "Hooks", "UI"],
    },
    nextjs: {
      about:
        "Framework React para produção, com renderização híbrida, rotas e otimizações embutidas.",
      usage:
        "No MacDocs, cada página de conteúdo vira rota, item de menu e resultado de busca. No Avero, os filtros do catálogo ficam no endereço da página.",
      tags: ["SSR", "SSG", "App Router"],
    },
    typescript: {
      about:
        "JavaScript com tipos estáticos, trazendo segurança e ferramentas melhores para projetos de qualquer escala.",
      usage:
        "Tipagem de ponta a ponta no Go PKG, no MacDocs e nas APIs em NestJS.",
      tags: ["Tipos", "Segurança", "DX"],
    },
    javascript: {
      about: "A linguagem da web, presente no navegador e no servidor.",
      usage:
        "Minha primeira linguagem, em 2022: os primeiros sites com HTML e CSS e a base que levei para o React e o TypeScript.",
      tags: ["Web", "Navegador"],
    },
    tailwind: {
      about:
        "Framework CSS utilitário para construir interfaces direto na marcação, com design tokens consistentes.",
      usage:
        "Estilização do Avero, do Zênite e do Verde Fitness, com layouts que se adaptam do celular ao desktop.",
      tags: ["Utilitário", "Design tokens"],
    },
    shadcn: {
      about:
        "Coleção de componentes acessíveis que vivem no seu código, prontos para customizar.",
      usage:
        "Componentes do Go PKG e do site do Flutter Guide, adaptados à identidade de cada projeto.",
      tags: ["Componentes", "Acessibilidade"],
    },
    java: {
      about:
        "Linguagem orientada a objetos, robusta e padrão da indústria em aplicações corporativas.",
      usage:
        "Linguagem do backend do My Commerce, projeto que uniu três disciplinas no IFPB.",
      tags: ["POO", "JVM"],
    },
    spring: {
      about:
        "Framework que simplifica aplicações Java com convenção sobre configuração.",
      usage:
        "API do My Commerce, documentada e com três perfis de acesso: cliente, dono da loja e administrador.",
      tags: ["REST", "JPA", "Segurança"],
    },
    go: {
      about:
        "Linguagem simples, rápida e concorrente, criada no Google para sistemas escaláveis.",
      usage:
        "Publiquei o go-validators no pkg.go.dev e construí o Go Auth, uma API de autenticação com Gin.",
      tags: ["Concorrência", "APIs", "Pacotes"],
    },
    node: {
      about:
        "Ambiente de execução JavaScript orientado a eventos para aplicações de rede.",
      usage:
        "Meu primeiro backend, em 2023: as primeiras APIs e um sistema de autenticação com NestJS.",
      tags: ["Runtime", "Eventos"],
    },
    nestjs: {
      about:
        "Framework Node.js progressivo para aplicações de servidor organizadas em módulos.",
      usage: "Sistema de autenticação e autorização com Prisma e JWT.",
      tags: ["Módulos", "DI", "JWT"],
    },
    express: {
      about: "Framework web minimalista para Node.js.",
      tags: ["Minimalista", "HTTP"],
    },
    postgres: {
      about:
        "Banco relacional de código aberto, conhecido por confiabilidade e integridade de dados.",
      usage:
        "Banco principal dos meus backends: My Commerce, Go Auth e NestJS Auth.",
      tags: ["Relacional", "SQL"],
    },
    sqlite: {
      about: "Banco SQL embutido, pequeno, rápido e sem servidor.",
      usage: "Coração dos apps offline-first: SQL Studio e Music App.",
      tags: ["Embutido", "Offline"],
    },
    mysql: {
      about: "Banco relacional amplamente adotado na web.",
      tags: ["Relacional"],
    },
    prisma: {
      about:
        "ORM para Node.js e TypeScript com consultas tipadas e modelagem declarativa.",
      usage: "Camada de dados do NestJS Auth.",
      tags: ["ORM", "Tipos"],
    },
    firebase: {
      about:
        "Plataforma do Google com autenticação, banco em tempo real e serviços para apps.",
      tags: ["BaaS", "Mobile"],
    },
    docker: {
      about:
        "Plataforma para empacotar e executar aplicações em contêineres reprodutíveis.",
      usage:
        "No My Commerce, um único comando sobe banco, API e painel juntos.",
      tags: ["Contêineres", "Compose"],
    },
    git: {
      about: "Controle de versão distribuído.",
      usage:
        "Mais de 59 repositórios públicos no GitHub, cada um com seu histórico.",
      tags: ["Versionamento"],
    },
    actions: {
      about: "Automação de CI/CD integrada ao GitHub.",
      tags: ["CI/CD", "Automação"],
    },
    linux: {
      about:
        "Sistema operacional de código aberto, base da infraestrutura moderna.",
      tags: ["Sistema", "Terminal"],
    },
    riverpod: {
      about:
        "Biblioteca de gerenciamento de estado e injeção de dependências para Flutter, com providers testáveis e seguros em tempo de compilação.",
      usage: "Estado e dependências no SQL Studio e no Music App.",
      tags: ["Estado", "Injeção de dependências"],
    },
    gin: {
      about:
        "Framework HTTP para Go, leve e rápido, com roteamento e middlewares.",
      usage: "API de autenticação do Go Auth.",
      tags: ["Go", "HTTP", "Middlewares"],
    },
    redis: {
      about:
        "Banco de dados em memória de chave e valor, usado para cache, sessões e filas.",
      usage: "Cache e armazenamento de tokens no My Commerce.",
      tags: ["Cache", "Chave e valor"],
    },
    mongodb: {
      about: "Banco de dados orientado a documentos, com esquema flexível.",
      usage: "Logs e dados de análise no My Commerce.",
      tags: ["Documentos", "NoSQL"],
    },
    vitest: {
      about:
        "Framework de testes rápido, integrado ao ecossistema do Vite e compatível com a API do Jest.",
      usage:
        "Testes de unidade e de componentes no Go PKG, no MacDocs e nos conceitos de sites.",
      tags: ["Testes", "Unidade"],
    },
    playwright: {
      about:
        "Ferramenta da Microsoft para testes de ponta a ponta em Chromium, Firefox e WebKit.",
      usage:
        "Jornadas completas e verificações de acessibilidade com axe no Go PKG, no MacDocs e nos conceitos de sites.",
      tags: ["Testes", "Ponta a ponta"],
    },
  },
} satisfies ContentCopy;
