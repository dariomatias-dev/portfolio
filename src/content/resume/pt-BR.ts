import type { ResumeCopy } from "./types";

export const pt: ResumeCopy = {
  filename: "Dario-Matias-Curriculo.pdf",
  title: "Currículo",
  label: "CURRÍCULO",
  keywords:
    "Desenvolvedor Full Cycle, Desenvolvedor Full Stack, Next.js, TypeScript, Flutter, Spring Boot, Go, PostgreSQL",
  areas: "Web, mobile e backend",
  summary: [
    "Desenvolvedor full cycle que acompanha o produto do entendimento do problema à evolução em produção. Atuo em web, mobile e backend com Next.js, Flutter, Spring Boot e Go, com atenção a arquitetura, testes e manutenção a longo prazo.",
    "Autodidata desde 2022, aprendo cada tecnologia construindo projetos próprios: comecei pela web, passei pelo backend e adotei o Flutter como base do meu trabalho no mobile. Na {company} desde 2024, comecei como estagiário no aplicativo de uma plataforma de assinatura digital com validade jurídica e hoje atuo como desenvolvedor full stack.",
  ],
  sections: {
    summary: "RESUMO",
    experience: "EXPERIÊNCIA",
    education: "FORMAÇÃO",
    skills: "COMPETÊNCIAS",
    journey: "TRAJETÓRIA",
    projects: "PROJETOS",
    openSource: "CÓDIGO ABERTO",
  },
  experience: {
    product:
      "Aplicativo do ElevaSign, plataforma de assinatura digital com validade jurídica publicada na Google Play.",
    roles: {
      contractor: [
        "Desenvolvo e mantenho o aplicativo em Flutter, integrado às APIs da plataforma.",
        "Evoluo os fluxos de assinatura do aplicativo, com certificado ICP-Brasil, assinatura eletrônica, token e aceite digital.",
      ],
      internship: [
        "Participei desde as primeiras versões do aplicativo, implementando funcionalidades em Flutter integradas às APIs da plataforma.",
        "Contribuí para o crescimento do app, que passou a reunir assinatura, acompanhamento de documentos, atendimento e painéis de indicadores.",
      ],
    },
  },
  education: {
    degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    institution: "Instituto Federal da Paraíba (IFPB)",
    note: "conclusão prevista para dezembro de 2026",
  },
  skills: {
    interface: "Web",
    mobile: "Mobile",
    services: "Backend",
    data: "Dados",
    infra: "Infra",
    practices: "Práticas",
    practicesList:
      "MVVM, Clean Architecture, organização por funcionalidade, testes automatizados, acessibilidade, internacionalização, documentação técnica",
  },
  technologies: "Tecnologias",
  present: "até o momento",
  period: "{start} a {end}",
  updated: "Atualizado em {date}",
  page: "Página {n} de {total}",
  quality:
    "{points}/{max} pontos de qualidade no pub.dev · {downloads} downloads nos últimos 30 dias",
  unavailable: "Currículo temporariamente indisponível.",
  projects: {
    "my-commerce": {
      desc: "Plataforma para pequenos empreendedores criarem e gerenciarem lojas virtuais, desenvolvida no IFPB como projeto integrador de Desenvolvimento de Aplicações Web II, Banco de Dados II e Análise e Projeto de Sistemas.",
      points: [
        "Desenvolvi sozinho, do levantamento de requisitos à entrega: modelagem, banco de dados, API e painel, mantendo a coerência entre as três disciplinas.",
        "Criei uma API em Spring Boot documentada com Swagger, com três perfis de acesso: cliente, dono da loja e administrador.",
        "Guardei cada tipo de dado no armazenamento adequado: PostgreSQL para o núcleo, Redis para cache e sessões, MinIO para imagens e MongoDB para registros de uso.",
        "Construí o painel em Next.js para gerir lojas, produtos e pedidos, e deixei todo o ambiente pronto para subir com um único comando via Docker.",
      ],
    },
    "go-pkg": {
      desc: "Plataforma web para encontrar e comparar pacotes da linguagem Go, reunindo em um só lugar dados do GitHub, do repositório oficial de módulos e do Go Report Card.",
      points: [
        "Reuni em cada página documentação, versões, histórico de releases e nota de qualidade, com comparação lado a lado entre pacotes.",
        "Integrei um assistente com inteligência artificial (Gemini) que explica pacotes, gera exemplos de uso e resume cada projeto.",
        "Protegi as chaves de acesso no servidor, tratei falhas dos serviços externos e cobri o projeto com testes automatizados, incluindo acessibilidade.",
      ],
    },
    "adilson-hair-stylist": {
      desc: "Site que criei por iniciativa própria para um salão de beleza de Areial (PB), no ar com domínio próprio.",
      points: [
        "Criei um agendamento que monta a mensagem e abre o WhatsApp do salão, junto com serviços, preços, horários e rota pelo Google Maps.",
        "Validei o conteúdo com o dono do salão e pensei o layout primeiro para o celular, onde está a maioria dos clientes.",
        "Preparei o site para buscadores e para compartilhamento em redes sociais.",
      ],
    },
    "sql-studio": {
      desc: "Aplicativo Android para praticar SQL sem internet, com bancos de dados de exemplo prontos para consultar, em beta fechado na Google Play.",
      points: [
        "Desenvolvi um editor com destaque de sintaxe, console de resultados e visualização da estrutura do banco sem escrever código.",
        "Incluí a restauração do banco ao estado original e sugestões de consultas para quem está começando.",
        "Interface em inglês, português e espanhol, com tema claro e escuro.",
      ],
    },
    zenite: {
      desc: "Conceito de loja de drones construído sobre os dados das fichas técnicas oficiais da DJI.",
      points: [
        "Criei a comparação de até quatro drones, um assistente que recomenda o modelo por uso e orçamento e a busca de acessórios compatíveis.",
        "Implementei carrinho, conta e pedidos completos, com testes automatizados e verificação de acessibilidade.",
      ],
    },
    avero: {
      desc: "Conceito de loja de eletrônicos pensada para o jeito de comprar no Brasil.",
      points: [
        "Parcelamento, frete por CEP, cupom, total no Pix e ofertas com contagem regressiva.",
        "Catálogo com filtros que ficam no endereço da página, permitindo compartilhar uma busca pronta.",
      ],
    },
    "mac-docs": {
      desc: "Site de estudo de Matemática Aplicada à Computação, em que cada página de conteúdo vira rota, item de menu e resultado de busca automaticamente.",
      points: [
        "Fórmulas matemáticas, calculadoras interativas e anotações pessoais salvas no navegador.",
        "Testes automatizados, auditoria de acessibilidade e políticas de segurança configuradas.",
      ],
    },
    "music-app": {
      desc: "Player de música para Android que organiza a biblioteca a partir dos arquivos do próprio aparelho.",
      points: [
        "Reprodução sem pausas entre faixas, transição suave, timer e controles na notificação.",
        "Playlists, letras, estatísticas de audição e interface em quatro idiomas, com atenção a leitores de tela.",
      ],
    },
    "flutter-guide": {
      desc: "Aplicativo publicado na Google Play que ensina Flutter com um catálogo de componentes, funções e pacotes, cada um com código e demonstração interativa.",
      points: [
        "Publiquei em 2024 e sigo mantendo desde então, com versão web e interface em três idiomas.",
      ],
    },
  },
};
