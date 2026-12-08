# Seguridad

Cómo reportar un problema, qué garantiza el código y qué datos salen a terceros. Para qué es
el proyecto, ver el [README](README.md).

## Reportar un problema

Usá el formulario privado de GitHub:
[Report a vulnerability](https://github.com/malenitaa/donde-ver/security/advisories/new).
No abras un issue público con el detalle.

Incluí qué encontraste, cómo reproducirlo y la URL o el archivo. Te contesto dentro de una
semana. Cuando sale el arreglo, el advisory se publica con tu crédito si lo querés.

## Versiones con soporte

Solo lo que está en `main` y publicado en [catalogio.vercel.app](https://catalogio.vercel.app).
No hay versiones numeradas.

## Alcance

Cuenta como vulnerabilidad:

- **La clave de TMDB llega al navegador** o a una respuesta de `/api`.
- **Las rutas de `/api` sirven de proxy abierto:** alguien elige a qué URL o ruta de TMDB o
  JustWatch se llama, o fuerza consultas caras que la interfaz no hace.
- **Se ejecuta código** a partir de lo que devuelven TMDB o JustWatch (títulos, pósters).
- **Los datos de tu navegador** (plataformas, Mi lista) salen a un lugar que el README no
  nombra.

No cuenta, porque se ve por diseño: lo que guardás en `localStorage` lo puede leer y cambiar
cualquiera con acceso a tu navegador, y las rutas de `/api` son públicas y sin login.

## Qué garantiza

Solo entra en la tabla lo que tiene test o se verificó a mano.

| Garantía | Dónde | Test |
|---|---|---|
| La clave de TMDB solo se lee en el servidor: un componente de cliente que importe el cliente de TMDB rompe el build. | `src/lib/tmdb.ts` (`import "server-only"`) | — (lo impone Next.js en `npm run build`) |
| `/api/discover` rechaza un `type` fuera de película, serie o todo, sin llamar a TMDB; así nadie elige la ruta de la consulta. | `src/app/api/discover/route.ts` | `src/app/api/routes.test.ts` |
| `/api/discover` solo acepta las duraciones que ofrece el filtro. | `src/app/api/discover/route.ts` | `src/app/api/routes.test.ts` |
| `/api/title` solo acepta un id de dígitos y `movie` o `tv`, sin llamar a TMDB si no; así nadie elige la ruta de la consulta. | `src/app/api/title/route.ts` | `src/app/api/routes.test.ts` |
| `/api/leaving-soon` solo le pregunta a JustWatch por las plataformas que ofrece el sitio, una vez cada una. | `src/app/api/leaving-soon/route.ts` | `src/app/api/routes.test.ts` |
| Los errores de `/api` no se cachean en la CDN. | `src/lib/cacheHeaders.ts` | `src/app/api/routes.test.ts` |
| El sitio manda CSP, HSTS, `X-Frame-Options: DENY` y `nosniff`. | `next.config.ts` | — (verificado con `curl -I` contra producción, 08/12/2026) |

## Qué datos salen a terceros

- **Vercel:** tu IP, tu navegador y cada consulta, en sus logs.
- **TMDB:** lo que buscás, el país, el idioma y las plataformas, desde Vercel. No ve tu IP.
- **JustWatch:** las plataformas, el país y el idioma, desde Vercel, para "por irse del
  catálogo".
- **Imágenes:** los pósters se piden a `image.tmdb.org` e `images.justwatch.com` a través del
  optimizador de imágenes de Vercel.

## Límites

La tabla no cubre todo el código. Lo abierto tiene la etiqueta
[`seguridad`](https://github.com/malenitaa/donde-ver/issues?q=is%3Aopen+label%3Aseguridad).
