# Changelog

Historial de cambios de **Tetris Neon**, ordenado de más reciente a más antiguo. Cada entrada corresponde a un commit integrado en `main` y a su versión. Las reglas de versionado y publicación están en [`AGENTS.md`](AGENTS.md).

Formato de cada entrada:

```md
## [YYYY-MM-DD] — Título descriptivo del cambio

| Cambio | Detalle |
|--------|---------|
| `ruta/fichero` | Qué se cambió y con qué detalle técnico |

### Añadido
- Lo nuevo que se incorpora (si aplica).

### Cambiado
- Lo que se modifica o reorganiza (si aplica).

### Corregido
- Lo que se arregla (si aplica).

### Por qué hacía falta
- El problema o la necesidad que motivó el cambio.

### Qué se hizo
- Qué se decidió, cómo se resolvió y qué se debe saber.

- Versión **x.y.z**.
```

La entrada **1.0.0** agrupa los commits de la publicación inicial.

## [2026-12-28] — Estructura documental, changelog versionado y publicación automática

| Cambio | Detalle |
|--------|---------|
| `README.md` | Pasa de un título suelto a documentación de usuario: cómo se juega, puntuación y niveles, controles, audio, persistencia, enlaces a documentación y créditos |
| `docs/desarrollo.md` | Nueva guía técnica con requisitos, comandos web, estructura del proyecto, compilación Android y tecnologías |
| `docs/publicacion.md` | Nueva guía con el funcionamiento técnico de CI, GitHub Pages, releases del APK y notas de compilación |
| `AGENTS.md` | Nuevo fichero con la documentación canónica y las reglas de versionado, changelog, publicación, calidad, licencia y commits |
| `CHANGELOG.md` | Nuevo historial con una entrada por versión y el formato exacto de las entradas |
| `tools/bump-version.mjs` | Nuevo comando `npm run bump` que sube la versión en `package.json`, `package-lock.json`, `android/app/build.gradle` (con `versionCode` +1) y el pie de `www/index.html` |
| `tools/check.mjs` | Nuevas comprobaciones de sintaxis, recursos de `index.html`, Capacitor, Android y coherencia entre versión, changelog, Gradle y pie del menú |
| `.github/workflows/ci.yml` | Nuevo workflow de integración continua: `npm ci` y `npm run check` en cada push a `main` y en cada pull request |
| `.github/workflows/deploy-pages.yml` | Nuevo workflow que publica `www/` en GitHub Pages tras un CI en verde en `main` |
| `.github/workflows/release-apk.yml` | Se reescribe para publicar automáticamente la release al subir la versión en `main`, manteniendo el soporte de etiquetas `v*` y ejecución manual; el APK pasa a llamarse `Tetris-vX.Y.Z.apk` |
| `package.json` | Nuevos scripts `check`, `bump`, `serve`, `apk:debug` y `apk`, y campo `private` |
| `www/index.html`, `www/styles.css` | Pie del menú con la versión y estilo `.menu-foot` |
| `package.json`, `package-lock.json`, `android/app/build.gradle`, `www/index.html` | Versión 1.0.0 → 1.0.1 (`versionName` `1.0.1`, `versionCode` 2 y pie del menú `v1.0.1`) |

### Añadido
- Documentación separada por responsabilidades: juego en `README.md`, desarrollo en `docs/desarrollo.md`, publicación en `docs/publicacion.md` y reglas en `AGENTS.md`.
- Historial versionado en `CHANGELOG.md` y comando `npm run bump patch|minor|major`.
- CI, despliegue en GitHub Pages y release automática del APK al subir la versión en `main`.
- Comprobaciones estáticas en `npm run check`, incluidas la coherencia del changelog y la versión visible en la web.

### Cambiado
- El workflow de release se dispara también en cada push a `main`, lee la versión de `package.json` y omite la compilación si la etiqueta o la release ya existen.
- Los scripts de desarrollo se completan con `check`, `bump`, `serve`, `apk:debug` y `apk`.

### Por qué hacía falta
- El repositorio solo tenía un `README.md` con el título y un workflow que únicamente reaccionaba a etiquetas `v*`; no había guía de desarrollo, reglas de contribución, historial de versiones ni forma reproducible de subir la versión.
- Las releases dependían de crear y empujar etiquetas a mano, y la versión de npm, Android y la interfaz podía quedar desincronizada.

### Qué se hizo
- Se replicó la estructura de documentación y automatización de Vanguardia Nebular, adaptada al tamaño y las características de Tetris Neon.
- Se añadieron los workflows de CI, Pages y release, los scripts de versión y comprobación, y el pie de versión en la pantalla de entrada.
- Verificado con `node tools/check.mjs`; la release `v1.0.1` se publicará automáticamente al integrar este cambio en `main`.

- Versión **1.0.1**.

## [2026-12-25] — Publicación inicial: Tetris Neon para web y Android

| Cambio | Detalle |
|--------|---------|
| `www/index.html`, `www/styles.css`, `www/game.js` | Juego completo en HTML5 + Canvas 2D + JavaScript: tablero 10 × 20, siete piezas con bolsa de siete, cola de tres, HOLD, pieza fantasma, rotación con wall kicks, puntuación, niveles, récord, pausa, audio WebAudio y controles de teclado, ratón y táctiles |
| `android/**` | Proyecto nativo Capacitor 8 con `MainActivity`, iconos y splash |
| `.github/workflows/release-apk.yml` | Workflow inicial que compilaba el APK al empujar una etiqueta `v*` o de forma manual y lo adjuntaba a la release |
| `capacitor.config.json`, `package.json`, `package-lock.json`, `LICENSE` | Configuración de Capacitor, dependencias, scripts y licencia AGPL-3.0-only |

### Añadido
- **Tetris Neon**, puzzle de bloques con estética neón, récord persistente y audio sintetizado.
- Versión web estática y APK de Android empaquetado con Capacitor.
- Release inicial `v1.0.0` con el APK de depuración.

### Por qué hacía falta
- El repositorio solo contenía la licencia y la configuración inicial; faltaba el juego, su empaquetado Android y la automatización de publicación.

### Qué se hizo
- Se creó el juego web completo sin recursos externos, se empaquetó con Capacitor para Android y se añadió el workflow inicial de compilación y publicación del APK.

- Versión **1.0.0**.
