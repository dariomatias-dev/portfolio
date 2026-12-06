<strong>Idioma:</strong> <a href="security.md">English</a> | <a href="security.es.md">Español</a> | Português (Brasil)

# Política de Segurança

## Escopo

O site não tem contas, formulários, banco de dados nem dados de usuários. As páginas e o currículo em PDF são gerados a partir do conteúdo do repositório. No servidor, ele chama as APIs públicas do GitHub e do pub.dev, opcionalmente com um `GITHUB_TOKEN` só de leitura.

Problemas que se aplicam:

- uma dependência com vulnerabilidade conhecida que afete o site;
- injeção de script pelo conteúdo renderizado, pelos dados estruturados ou pela URL;
- o `GITHUB_TOKEN` chegar ao navegador ou a um host que não seja `api.github.com`;
- um redirecionamento aberto pelos redirecionamentos de idioma ou de endereços antigos;
- um problema na build ou no CI que possa alterar o que é publicado.

Problemas que não se aplicam: roubo de conta, vazamento de dados ou qualquer coisa que dependa de login, já que nada disso existe.

## Versões suportadas

Só o que está na `main` e publicado em [dariomatias-dev.com](https://dariomatias-dev.com). Não há versões antigas mantidas.

## Como reportar uma vulnerabilidade

Não abra uma issue pública.

1. Use o reporte privado do GitHub: aba **Security** do repositório, depois **Report a vulnerability**.
2. Se essa opção não estiver disponível, envie um e-mail para [dariomatias.dev@gmail.com](mailto:dariomatias.dev@gmail.com) com `SECURITY` no assunto.

Inclua o que puder:

- qual é o problema e o que um atacante conseguiria fazer com ele;
- passos para reproduzir (uma URL, um payload, uma requisição);
- o commit ou a data em que testou o site publicado.

## O que esperar

É um projeto pessoal mantido por uma pessoa, sem prazo de resposta garantido. Os reportes são respondidos assim que possível, e problemas confirmados são corrigidos antes de qualquer outra coisa. Dê tempo para a correção antes de divulgar publicamente. Quem reportar recebe o crédito na correção, se quiser.
