<strong>Idioma:</strong> <a href="security.md">English</a> | Español | <a href="security.pt-BR.md">Português (Brasil)</a>

# Política de Seguridad

## Alcance

El sitio no tiene cuentas, formularios, base de datos ni datos de usuarios. Las páginas y el currículum en PDF se generan a partir del contenido del repositorio. En el servidor llama a las API públicas de GitHub y pub.dev, opcionalmente con un `GITHUB_TOKEN` de solo lectura.

Problemas que aplican:

- una dependencia con una vulnerabilidad conocida que afecte al sitio;
- inyección de scripts a través del contenido renderizado, los datos estructurados o la URL;
- que el `GITHUB_TOKEN` llegue al navegador o a un host distinto de `api.github.com`;
- una redirección abierta a través de las redirecciones de idioma o de direcciones antiguas;
- un problema en la build o en el CI que pueda alterar lo que se publica.

Problemas que no aplican: robo de cuentas, filtraciones de datos o cualquier cosa que requiera iniciar sesión, ya que nada de eso existe.

## Versiones soportadas

Solo lo que está en `main` y publicado en [dariomatias-dev.com](https://dariomatias-dev.com). No hay versiones antiguas mantenidas.

## Cómo reportar una vulnerabilidad

No abras un issue público.

1. Usa el reporte privado de GitHub: pestaña **Security** del repositorio y luego **Report a vulnerability**.
2. Si esa opción no está disponible, envía un correo a [dariomatias.dev@gmail.com](mailto:dariomatias.dev@gmail.com) con `SECURITY` en el asunto.

Incluye lo que puedas:

- cuál es el problema y qué podría hacer un atacante con él;
- pasos para reproducirlo (una URL, un payload, una solicitud);
- el commit o la fecha en que probaste el sitio publicado.

## Qué esperar

Es un proyecto personal mantenido por una persona, sin plazo de respuesta garantizado. Los reportes se responden lo antes posible, y los problemas confirmados se corrigen antes que cualquier otra cosa. Da tiempo para la corrección antes de divulgarlo públicamente. Quien reporte recibe el crédito en la corrección, si lo desea.
