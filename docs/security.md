<strong>Language:</strong> English | <a href="security.es.md">Español</a> | <a href="security.pt-BR.md">Português (Brasil)</a>

# Security Policy

## Scope

The site has no accounts, no forms, no database and no user data. Its pages and the résumé PDF are generated from content in the repository. On the server it calls the public GitHub and pub.dev APIs, optionally with a read-only `GITHUB_TOKEN`.

Issues that apply:

- a dependency with a known vulnerability that affects the site;
- script injection through rendered content, structured data or the URL;
- `GITHUB_TOKEN` reaching the browser or a host other than `api.github.com`;
- an open redirect through the language or old-address redirects;
- a problem in the build or CI that could alter what gets deployed.

Issues that do not apply: account takeover, data breaches or anything that needs a login, since none exist.

## Supported versions

Only what is on `main` and deployed at [dariomatias-dev.com](https://dariomatias-dev.com). There are no maintained older versions.

## Reporting a vulnerability

Please do not open a public issue.

1. Use GitHub's private reporting: the repository's **Security** tab, then **Report a vulnerability**.
2. If that option is not available, email [dariomatias.dev@gmail.com](mailto:dariomatias.dev@gmail.com) with `SECURITY` in the subject.

Include what you can:

- what the issue is and what an attacker could do with it;
- steps to reproduce (a URL, a payload, a request);
- the commit or the date you tested the live site.

## What to expect

This is a personal project maintained by one person, with no guaranteed response time. Reports are acknowledged as soon as possible, and confirmed issues are fixed before anything else. Please allow time for a fix before disclosing publicly. Reporters are credited in the fix if they want to be.
