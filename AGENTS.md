# AGENTS.md

Este archivo es para agentes y personas que desarrollan Dónde ver. Para usarlo, leé el
[README](README.md); para mandar un cambio, [CONTRIBUTING.md](CONTRIBUTING.md).

<!-- BEGIN:nextjs-agent-rules -->
## Esto no es el Next.js que conocés

Next.js 16 tiene cambios que rompen: APIs, convenciones y estructura de archivos pueden no ser
las de tu entrenamiento. Antes de escribir código, leé la guía que corresponda en
`node_modules/next/dist/docs/` y hacé caso a los avisos de deprecación.
<!-- END:nextjs-agent-rules -->

## Estructura

- `src/app/`: páginas (App Router). `page.tsx` es el buscador; `watchlist/` es Mi lista.
- `src/app/api/`: rutas del servidor. Son lo único que habla con TMDB y JustWatch. Cada
  parámetro que llega a una URL de afuera se valida antes de usarse. `routes.test.ts` lo
  prueba para `type` y `maxRuntime` de `/api/discover` (lista cerrada), los ids de plataforma
  de `/api/discover` (descarta los que no son enteros positivos y los repetidos) y las
  plataformas de `/api/leaving-soon` (lista cerrada), y `id` y `type` de `/api/title` (solo
  dígitos; `movie` o `tv`). El resto (`country`, `genre`, la
  búsqueda y los parámetros de `search`, `providers` y `regions`) se valida por formato, por
  largo o, `genre`, contra la lista de géneros de TMDB, y no tiene test. Un parámetro nuevo trae su test.
- `src/components/`: componentes de cliente.
- `src/lib/tmdb.ts`, `src/lib/justwatch.ts`: clientes de las APIs. Importan `server-only`:
  no los importes desde un componente de cliente.
- `src/lib/providers.ts`: las plataformas que ofrece el sitio, con su código de JustWatch.
- `src/lib/storage.ts`: lo que se guarda en `localStorage`. Todo lo que se lee de ahí se
  valida antes de usarse.
- `src/lib/i18n.ts`: textos en español e inglés. Un texto nuevo va en los dos.

## Compilar y probar

```sh
npm run typecheck
npm run lint
npm test              # vitest; mockea fetch, no llama a TMDB ni a JustWatch
npm run build
npm audit --omit=dev --audit-level=high   # lo corre el CI
```

Para `npm run dev` hace falta `TMDB_API_KEY` en `.env.local` (ver `.env.example`).

## Convenciones

- Docs, commits, issues y textos de la interfaz en castellano rioplatense. El código y sus
  comentarios hoy están en inglés: seguí lo que tenga el archivo.
- Commits convencionales con alcance: `feat(api): …`, `fix(ui): …`, `docs: …`.
- Una rama por issue, `<tipo>/<n>-<slug>`; PR a `main` con squash.
- Los comentarios dicen por qué, en palabras.
- Lo que encuentres fuera del pedido va a un issue, no a un arreglo de paso.
- Nunca imprimir ni commitear la clave de TMDB.

## Qué no agregar

Notas de sesión, planes, specs ni handoffs: este repo es público y tiene solo código, docs de
uso y docs de contribución.

## Seguridad

Las vulnerabilidades se reportan como dice [SECURITY.md](SECURITY.md), nunca en un issue público.
