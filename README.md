# Dónde ver

[![CI](https://github.com/malenitaa/donde-ver/actions/workflows/ci.yml/badge.svg)](https://github.com/malenitaa/donde-ver/actions/workflows/ci.yml)
[![Sitio en vivo](https://img.shields.io/badge/sitio-en%20vivo-6b46c1)](https://catalogio.vercel.app)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

**Buscás una película o serie y te dice en cuál de tus plataformas está, sin cuenta y sin login.**

Funciona con Netflix, HBO Max, Disney+, Prime Video, Paramount+, Apple TV+, MUBI, Claro
video, Movistar y Crunchyroll. Tus plataformas y tu lista quedan en tu navegador.

## Usarlo

No hay que instalar nada: es una página web. Entrá a
**[catalogio.vercel.app](https://catalogio.vercel.app)**.

La primera vez elegís tu país y qué plataformas tenés. Desde ahí todo se filtra solo.

## Qué hace

- **Buscador:** tipeás un título y te dice en cuál de tus plataformas está. Si no está en
  ninguna, te dice en cuáles otras sí.
- **Catálogo:** lo que hay en tus plataformas, filtrable por tipo (película o serie), género
  y duración.
- **Por irse del catálogo:** qué títulos de tus plataformas dejan de estar en los próximos
  30 días. Tiene límites: ver [abajo](#por-irse-del-catálogo-qué-agarra-y-qué-no).
- **Mi lista:** guardás títulos para ver después.
- **Idioma:** español o inglés.
- **Link a un título:** `catalogio.vercel.app/?tmdb=<id>` abre directo esa película por su id
  de [TMDB](https://www.themoviedb.org/); para una serie, `&type=tv`. Lo usa
  [synopsia](https://synopsia.vercel.app) para mandarte a ver dónde está una película.

## Preguntas frecuentes

**¿Necesito crear una cuenta?**
No. No hay cuentas ni login: tus plataformas y tu lista se guardan en tu navegador
(`localStorage`). Si borrás los datos del sitio o cambiás de navegador, empezás de cero.

**¿Manda mis datos a algún lado?**
Tu país, tus plataformas y tu lista quedan en tu navegador. No hay cookies, analytics ni
publicidad.

Lo que sí sale de tu navegador es cada consulta: lo que buscás, el país y qué plataformas
tenés. Va a nuestro servidor (en Vercel), que se la pasa a las fuentes de datos:

- **Vercel** registra tu IP, tu navegador y la consulta en sus logs.
- **[TMDB](https://www.themoviedb.org/)** recibe lo que buscás, el país, el idioma y las
  plataformas. No ve tu IP: la consulta le llega desde Vercel.
- **[JustWatch](https://www.justwatch.com/)** recibe las plataformas, el país y el idioma
  (para "por irse del catálogo"), también desde Vercel.

**¿Es gratis?**
Sí. No tiene publicidad ni pide pagos.

## Qué no hace

- **No reproduce nada:** te dice dónde está el título; lo ves en la app de la plataforma.
- **No sincroniza entre dispositivos:** sin cuentas, tu lista vive en un solo navegador.
- **No cubre todas las plataformas:** solo las diez de arriba. Están elegidas para el
  mercado argentino (`src/lib/providers.ts`).
- **No garantiza "por irse":** ver la sección siguiente.

## Por irse del catálogo: qué agarra y qué no

TMDB no publica cuándo un título deja una plataforma, así que esta parte le pregunta a
JustWatch por su endpoint GraphQL interno (`apis.justwatch.com/graphql`), el que usa su propia
web. **No es una API pública ni documentada:** puede cambiar o dejar de andar sin aviso, y
esta sección se rompería sin que el resto del sitio se entere.

- **Cuánto mira:** las primeras 500 posiciones del ranking de popularidad de cada plataforma
  (5 páginas de 100). Un título viejo o poco visto, más abajo en el ranking, puede irse sin
  aparecer acá.
- **Cuándo cuenta:** solo ofertas por suscripción (no alquiler ni compra) con fecha de salida
  dentro de los próximos 30 días.
- **Cuándo no sabe:** JustWatch no publica fechas de salida para algunas plataformas en
  algunos países (por ejemplo, Netflix en Argentina). En ese caso el sitio avisa que para esa
  plataforma no hay fechas.
- **Si JustWatch tarda:** cada consulta se corta a los 8 segundos y se muestra lo que llegó.

## Para desarrolladores

Next.js 16 con React 19 y TypeScript, desplegado en Vercel. Las rutas de `src/app/api/`
hablan con TMDB y JustWatch desde el servidor, así la clave de TMDB nunca llega al navegador.

```mermaid
flowchart LR
  N[Navegador<br/>localStorage] --> A[Vercel<br/>src/app/api/*]
  A --> T[TMDB<br/>búsqueda, catálogo, plataformas]
  A --> J[JustWatch<br/>por irse del catálogo]
```

Requisitos: Node.js 24 (el que usa el CI) y una API key gratuita de
[TMDB](https://www.themoviedb.org/settings/api).

```bash
git clone https://github.com/malenitaa/donde-ver.git
cd donde-ver
npm ci
cp .env.example .env.local   # completá TMDB_API_KEY
npm run dev
```

Abrí http://localhost:3000. Los chequeos que corre el CI en cada PR y en cada push a `main`:

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm audit --omit=dev --audit-level=high
```

Un push a `main` despliega a producción en Vercel; cada PR tiene su vista previa.

### Mapa de carpetas

| Carpeta | Qué hay |
|---|---|
| `src/app/` | Las páginas: el buscador (`page.tsx`) y Mi lista (`watchlist/`). También el ícono y las imágenes para redes. |
| `src/app/api/` | Seis rutas: `search`, `discover`, `title`, `providers`, `regions` (TMDB) y `leaving-soon` (JustWatch). Validan los parámetros y cachean las respuestas una hora o un día en la CDN. |
| `src/components/` | Los componentes de la interfaz: buscador, filtros, grilla, onboarding, pie con el crédito a TMDB y JustWatch. |
| `src/lib/` | `tmdb.ts` y `justwatch.ts` (clientes), `providers.ts` (plataformas ofrecidas), `storage.ts` (lo que se guarda en el navegador), `i18n.ts` (textos en español e inglés). |

### Por qué las plataformas se buscan por nombre

`src/lib/providers.ts` no guarda los ids de TMDB de cada plataforma: compara el nombre
exacto, en minúsculas, contra la lista que TMDB devuelve para el país elegido. La
comparación es exacta y no por substring para que no entren combos como "MUBI Amazon
Channel". Cada plataforma tiene además su código de JustWatch (`nfx`, `dnp`…), que usa
"por irse del catálogo".

## Contribuir

- **Lo que falta:** [los issues](https://github.com/malenitaa/donde-ver/issues) son el roadmap.
- **Cómo mandar un cambio:** [CONTRIBUTING.md](CONTRIBUTING.md). Las reglas para agentes
  de código están en [AGENTS.md](AGENTS.md).
- **Si encontrás una vulnerabilidad:** [SECURITY.md](SECURITY.md). Nunca en un issue público.
- **Qué cambió:** [CHANGELOG.md](CHANGELOG.md).

## ¿Te sirvió?

Si te resultó útil y querés bancar el proyecto:

- [Cafecito](https://cafecito.app/rezamalena)
- [Ko-fi](https://ko-fi.com/malenitaa)

## Licencia

MIT: ver [LICENSE](LICENSE).
