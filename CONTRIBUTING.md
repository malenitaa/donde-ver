# Contribuir a Dónde ver

Cómo preparar el entorno, mandar un PR y qué pasa al mergear. Para qué es el proyecto, ver el
[README](README.md).

Issues y pull requests son bienvenidos. Para algo más grande que un arreglo, abrí un issue
primero así acordamos el enfoque.

## Preparar el entorno

Necesitás Node.js 24 y una API key gratuita de
[TMDB](https://www.themoviedb.org/settings/api).

```sh
git clone https://github.com/malenitaa/donde-ver.git && cd donde-ver
npm ci
npm test
```

Los tests no necesitan la clave. Para ver el sitio:

```sh
cp .env.example .env.local   # completá TMDB_API_KEY
npm run dev
```

`.npmrc` tiene `ignore-scripts=true`: `npm ci` no corre scripts de instalación de las
dependencias. [AGENTS.md](AGENTS.md) tiene la estructura y las convenciones.

## Pull requests

- **Una rama por issue:** `<tipo>/<n>-<slug>`, por ejemplo `fix/12-poster-vacio`. Tipos:
  `feat`, `fix`, `docs`, `chore`, `test`.
- **Un cambio por PR, con tests.** Los tests cubren `src/app/api/` y `src/lib/`; no hay tests
  de componentes, así que un cambio de interfaz se prueba en la vista previa y se anota en
  la plantilla. Los cinco chequeos del CI en verde antes de abrirlo:
  `npm run typecheck && npm run lint && npm test && npm run build && npm audit --omit=dev --audit-level=high`.
- **Título en commit convencional con alcance:** `feat(api): …`, `fix(ui): …`, `docs: …`.
  Se mergea con squash, así que el título queda como mensaje en `main`.
- **El cuerpo sigue la plantilla** y cierra el issue con `Closes #<n>`.
- **Lo visible se documenta en el mismo PR:** el README si cambia cómo se usa, y una línea
  en el [CHANGELOG](CHANGELOG.md), bajo `Unreleased`, si cambia algo visible: lo que ve o
  puede hacer quien usa el sitio, o lo que lee en el README.
- **Textos de la interfaz en los dos idiomas** (`src/lib/i18n.ts`).

## CI

| Workflow | Cuándo | Qué chequea |
|---|---|---|
| `ci` | cada PR y cada push a `main` | `typecheck`, `lint`, `test`, `build` y `npm audit` de lo que llega a producción |

Las acciones están fijadas por commit. Dependabot (`.github/dependabot.yml`) abre PRs una
vez por semana para npm (lo menor agrupado en uno) y GitHub Actions, y espera 7 días cada
versión nueva. No propone los majors de `@types/node`, Vitest, ESLint ni TypeScript: el
motivo de cada uno está comentado en ese archivo.

## Qué pasa al mergear

Un push a `main` despliega a producción en Vercel. Antes de mergear, mirá la vista previa
que Vercel deja en el PR.

## Qué va en este repo

Código, docs de uso y docs de contribución. Notas de diseño, planes, specs y notas de
agentes quedan afuera.

## Seguridad

No abras un issue público por una vulnerabilidad: ver [SECURITY.md](SECURITY.md).
