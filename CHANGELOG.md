# Changelog

Los cambios que importan a quien usa Dónde ver. Cada PR que cambia algo visible suma su
línea bajo `Unreleased`. El formato sigue
[Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). El sitio no tiene versiones
numeradas: cada merge a `main` se publica, y los cambios se anotan acá bajo `Unreleased`
hasta que se corte una versión.

## [Unreleased]

### Fixed

- Las búsquedas largas conservan un emoji en el límite y el filtro por plataforma descarta ids que no sean enteros decimales válidos.

### Changed

- La imagen que aparece al compartir el link muestra solo plataformas que el sitio ofrece (sacamos Star+) y la dirección del sitio.
- El sitio usa la fuente del sistema y los botones del encabezado van sin emojis.

### Added

- Un link `/?tmdb=<id>` abre directo un título por su id de TMDB, con sus plataformas. Así otros sitios, como synopsia, pueden mandarte a ver dónde está una película.
- README con cómo funciona "por irse del catálogo" y sus límites, y guías para contribuir y
  reportar problemas de seguridad.
