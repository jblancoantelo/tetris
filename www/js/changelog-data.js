// Fichero generado por tools/build-meta.mjs a partir de CHANGELOG.md. No editar a mano.
export const CHANGELOG_ENTRIES = [
  {
    "date": "2026-12-29",
    "title": "Notas de versión, historial y actualizaciones en web y APK",
    "version": "1.1.0",
    "rows": [
      [
        "Cambio",
        "Detalle"
      ],
      [
        "`www/index.html`",
        "Nuevo botón «NOVEDADES» en el menú con indicador de actualización y panel modal con versión instalada, notas, historial y acciones"
      ],
      [
        "`www/js/update.js`",
        "Comprobación de actualizaciones: `version.json` y service worker en web; release más reciente de GitHub y descarga del APK con el plugin Browser en Android"
      ],
      [
        "`www/js/news.js`",
        "Render de las notas de la versión instalada y del historial desde `changelog-data.js`, y control del panel de novedades"
      ],
      [
        "`www/js/changelog-data.js`",
        "Notas del changelog incrustadas como módulo ES, generadas desde `CHANGELOG.md`"
      ],
      [
        "`www/js/version.js`",
        "Versión y fecha de compilación incrustadas, gestionadas por `npm run bump`"
      ],
      [
        "`www/sw.js`",
        "Service worker con caché versionada, activación manual mediante `SKIP_WAITING` y `version.json` siempre desde la red"
      ],
      [
        "`www/styles.css`",
        "Estilos del panel de novedades, tablas del changelog, estados de actualización y aviso del menú"
      ],
      [
        "`tools/build-meta.mjs`, `tools/write-version.mjs`",
        "Generación reproducible de `changelog-data.js` y `version.json`"
      ],
      [
        "`tools/bump-version.mjs`, `tools/check.mjs`",
        "El bump actualiza `version.js`, `version.json`, la caché del service worker y el changelog incrustado; el check verifica su coherencia"
      ],
      [
        "`.github/workflows/deploy-pages.yml`",
        "Genera `version.json` con la fecha de despliegue antes de publicar"
      ],
      [
        "`package.json`, `package-lock.json`, `android/app/capacitor.build.gradle`, `android/capacitor.settings.gradle`",
        "Nuevo script `meta` y plugin `@capacitor/browser` para abrir la descarga del APK"
      ],
      [
        "`README.md`, `docs/desarrollo.md`, `docs/publicacion.md`",
        "Documentación de novedades, actualizaciones y ficheros nuevos"
      ],
      [
        "`CHANGELOG.md`",
        "Nueva entrada para esta versión"
      ],
      [
        "`package.json`, `package-lock.json`, `android/app/build.gradle`, `www/index.html`",
        "Versión 1.0.1 → 1.1.0 (`versionName` `1.1.0`, `versionCode` 3 y pie del menú `v1.1.0`)"
      ]
    ],
    "items": [],
    "paragraphs": [],
    "groups": [
      {
        "title": "Añadido",
        "items": [
          "**Novedades de la versión actual**: el panel muestra la versión instalada, su fecha de compilación y las notas de esa versión extraídas de `CHANGELOG.md`.",
          "**Historial completo**: sección desplegable con todas las versiones del changelog, de la más reciente a la más antigua.",
          "**Buscar actualización**:",
          "Indicador dorado en el botón **NOVEDADES** del menú cuando hay una actualización disponible."
        ],
        "paragraphs": [
          "- En la web: consulta `version.json` sin caché, fuerza `reg.update()` del service worker y avisa si hay una compilación nueva esperando; el botón **Descargar actualización** activa el service worker nuevo y recarga la página. - En el APK: consulta la última release de GitHub, compara versiones semver y el botón **Descargar APK** abre la descarga del `Tetris-vX.Y.Z.apk` en el navegador del dispositivo."
        ],
        "rows": []
      },
      {
        "title": "Cambiado",
        "items": [
          "La web incorpora un service worker que precarga los recursos para funcionar sin conexión; no se activa solo al instalarse, sino que espera a que el usuario decida actualizar.",
          "La caché del service worker se llama `tetris-neon-vX.Y.Z` y se actualiza automáticamente en cada `npm run bump`.",
          "El historial que se muestra en la app se genera con `npm run meta` (y automáticamente en el bump) a partir de `CHANGELOG.md`."
        ],
        "paragraphs": [],
        "rows": []
      },
      {
        "title": "Por qué hacía falta",
        "items": [
          "Los usuarios no tenían forma de consultar qué incluye la versión que están usando ni el historial de cambios.",
          "En la web no había ninguna comprobación visible de versiones nuevas; en el APK no existía ningún aviso ni enlace de descarga de la última release."
        ],
        "paragraphs": [],
        "rows": []
      },
      {
        "title": "Qué se hizo",
        "items": [
          "Se adaptó el sistema de novedades y actualizaciones de Vanguardia Nebular a la web estática sin bundler de Tetris Neon, con un panel modal accesible desde el menú y un módulo ES para la lógica de actualizaciones.",
          "Se generan `www/js/changelog-data.js` y `www/version.json` de forma reproducible, y `npm run check` falla si no coinciden con `CHANGELOG.md` y `package.json`.",
          "Verificado con `npm run check`."
        ],
        "paragraphs": [],
        "rows": []
      }
    ]
  },
  {
    "date": "2026-12-28",
    "title": "Estructura documental, changelog versionado y publicación automática",
    "version": "1.0.1",
    "rows": [
      [
        "Cambio",
        "Detalle"
      ],
      [
        "`README.md`",
        "Pasa de un título suelto a documentación de usuario: cómo se juega, puntuación y niveles, controles, audio, persistencia, enlaces a documentación y créditos"
      ],
      [
        "`docs/desarrollo.md`",
        "Nueva guía técnica con requisitos, comandos web, estructura del proyecto, compilación Android y tecnologías"
      ],
      [
        "`docs/publicacion.md`",
        "Nueva guía con el funcionamiento técnico de CI, GitHub Pages, releases del APK y notas de compilación"
      ],
      [
        "`AGENTS.md`",
        "Nuevo fichero con la documentación canónica y las reglas de versionado, changelog, publicación, calidad, licencia y commits"
      ],
      [
        "`CHANGELOG.md`",
        "Nuevo historial con una entrada por versión y el formato exacto de las entradas"
      ],
      [
        "`tools/bump-version.mjs`",
        "Nuevo comando `npm run bump` que sube la versión en `package.json`, `package-lock.json`, `android/app/build.gradle` (con `versionCode` +1) y el pie de `www/index.html`"
      ],
      [
        "`tools/check.mjs`",
        "Nuevas comprobaciones de sintaxis, recursos de `index.html`, Capacitor, Android y coherencia entre versión, changelog, Gradle y pie del menú"
      ],
      [
        "`.github/workflows/ci.yml`",
        "Nuevo workflow de integración continua: `npm ci` y `npm run check` en cada push a `main` y en cada pull request"
      ],
      [
        "`.github/workflows/deploy-pages.yml`",
        "Nuevo workflow que publica `www/` en GitHub Pages tras un CI en verde en `main`"
      ],
      [
        "`.github/workflows/release-apk.yml`",
        "Se reescribe para publicar automáticamente la release al subir la versión en `main`, manteniendo el soporte de etiquetas `v*` y ejecución manual; el APK pasa a llamarse `Tetris-vX.Y.Z.apk`"
      ],
      [
        "`package.json`",
        "Nuevos scripts `check`, `bump`, `serve`, `apk:debug` y `apk`, y campo `private`"
      ],
      [
        "`www/index.html`, `www/styles.css`",
        "Pie del menú con la versión y estilo `.menu-foot`"
      ],
      [
        "`package.json`, `package-lock.json`, `android/app/build.gradle`, `www/index.html`",
        "Versión 1.0.0 → 1.0.1 (`versionName` `1.0.1`, `versionCode` 2 y pie del menú `v1.0.1`)"
      ]
    ],
    "items": [],
    "paragraphs": [],
    "groups": [
      {
        "title": "Añadido",
        "items": [
          "Documentación separada por responsabilidades: juego en `README.md`, desarrollo en `docs/desarrollo.md`, publicación en `docs/publicacion.md` y reglas en `AGENTS.md`.",
          "Historial versionado en `CHANGELOG.md` y comando `npm run bump patch|minor|major`.",
          "CI, despliegue en GitHub Pages y release automática del APK al subir la versión en `main`.",
          "Comprobaciones estáticas en `npm run check`, incluidas la coherencia del changelog y la versión visible en la web."
        ],
        "paragraphs": [],
        "rows": []
      },
      {
        "title": "Cambiado",
        "items": [
          "El workflow de release se dispara también en cada push a `main`, lee la versión de `package.json` y omite la compilación si la etiqueta o la release ya existen.",
          "Los scripts de desarrollo se completan con `check`, `bump`, `serve`, `apk:debug` y `apk`."
        ],
        "paragraphs": [],
        "rows": []
      },
      {
        "title": "Por qué hacía falta",
        "items": [
          "El repositorio solo tenía un `README.md` con el título y un workflow que únicamente reaccionaba a etiquetas `v*`; no había guía de desarrollo, reglas de contribución, historial de versiones ni forma reproducible de subir la versión.",
          "Las releases dependían de crear y empujar etiquetas a mano, y la versión de npm, Android y la interfaz podía quedar desincronizada."
        ],
        "paragraphs": [],
        "rows": []
      },
      {
        "title": "Qué se hizo",
        "items": [
          "Se replicó la estructura de documentación y automatización de Vanguardia Nebular, adaptada al tamaño y las características de Tetris Neon.",
          "Se añadieron los workflows de CI, Pages y release, los scripts de versión y comprobación, y el pie de versión en la pantalla de entrada.",
          "Verificado con `node tools/check.mjs`; la release `v1.0.1` se publicará automáticamente al integrar este cambio en `main`."
        ],
        "paragraphs": [],
        "rows": []
      }
    ]
  },
  {
    "date": "2026-12-25",
    "title": "Publicación inicial: Tetris Neon para web y Android",
    "version": "1.0.0",
    "rows": [
      [
        "Cambio",
        "Detalle"
      ],
      [
        "`www/index.html`, `www/styles.css`, `www/game.js`",
        "Juego completo en HTML5 + Canvas 2D + JavaScript: tablero 10 × 20, siete piezas con bolsa de siete, cola de tres, HOLD, pieza fantasma, rotación con wall kicks, puntuación, niveles, récord, pausa, audio WebAudio y controles de teclado, ratón y táctiles"
      ],
      [
        "`android/**`",
        "Proyecto nativo Capacitor 8 con `MainActivity`, iconos y splash"
      ],
      [
        "`.github/workflows/release-apk.yml`",
        "Workflow inicial que compilaba el APK al empujar una etiqueta `v*` o de forma manual y lo adjuntaba a la release"
      ],
      [
        "`capacitor.config.json`, `package.json`, `package-lock.json`, `LICENSE`",
        "Configuración de Capacitor, dependencias, scripts y licencia AGPL-3.0-only"
      ]
    ],
    "items": [],
    "paragraphs": [],
    "groups": [
      {
        "title": "Añadido",
        "items": [
          "**Tetris Neon**, puzzle de bloques con estética neón, récord persistente y audio sintetizado.",
          "Versión web estática y APK de Android empaquetado con Capacitor.",
          "Release inicial `v1.0.0` con el APK de depuración."
        ],
        "paragraphs": [],
        "rows": []
      },
      {
        "title": "Por qué hacía falta",
        "items": [
          "El repositorio solo contenía la licencia y la configuración inicial; faltaba el juego, su empaquetado Android y la automatización de publicación."
        ],
        "paragraphs": [],
        "rows": []
      },
      {
        "title": "Qué se hizo",
        "items": [
          "Se creó el juego web completo sin recursos externos, se empaquetó con Capacitor para Android y se añadió el workflow inicial de compilación y publicación del APK."
        ],
        "paragraphs": [],
        "rows": []
      }
    ]
  }
];
