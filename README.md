# TETRIS NEON

**Puzzle de bloques** con estética neón: encaja las siete piezas clásicas en un tablero de 10 × 20, completa líneas, sube de nivel y supera tu récord. Todo en español, con controles de teclado, ratón y táctiles.

Disponible como **web estática** y como **APK para Android**.

- Web: <https://jblancoantelo.github.io/tetris/>
- APK: [releases de GitHub](https://github.com/jblancoantelo/tetris/releases/latest) (`Tetris-vX.Y.Z.apk`)

---

## Cómo se juega

- El tablero mide **10 columnas × 20 filas** y las piezas salen de una **bolsa de siete**: cada grupo contiene una vez cada pieza (`I`, `O`, `T`, `S`, `Z`, `J` y `L`) antes de repetirse.
- La cola muestra las **tres siguientes piezas** y la pieza fantasma marca dónde caerá la actual.
- Puedes **guardar una pieza** en `HOLD` una vez por turno: si ya había otra guardada, intercambian; si no, sale la siguiente de la cola.
- La gravedad acelera con el nivel: el intervalo entre caídas empieza en **820 ms** y baja **65 ms por nivel**, con un mínimo de **90 ms**.
- La rotación es horaria y aplica pequeños desplazamientos laterales (*wall kicks*) para encajar junto a paredes o bloques; la pieza `O` no rota.
- La partida termina cuando una pieza nueva no cabe al aparecer.

## Puntuación y niveles

| Acción | Puntos |
| --- | --- |
| Bajar con suavidad (soft drop) | +1 por celda |
| Caída rápida (hard drop) | +2 por celda |
| 1 línea | 100 × nivel |
| 2 líneas | 300 × nivel |
| 3 líneas | 500 × nivel |
| 4 líneas (Tetris) | 800 × nivel |

- El nivel empieza en **1** y sube **un nivel cada 10 líneas** completadas.
- El récord se guarda en el dispositivo y se actualiza durante la partida.
- Al completar una línea suena un tono distinto; un Tetris (cuatro líneas) tiene un sonido propio.

## Controles

### Teclado

| Acción | Teclas |
| --- | --- |
| Mover a la izquierda / derecha | `←` / `→` o `A` / `D` |
| Bajar suavemente | `↓` o `S` |
| Rotar en sentido horario | `↑`, `W` o `X` |
| Caída rápida | `Espacio` |
| Guardar pieza (HOLD) | `C` o `Shift` |
| Pausa / reanudar | `P` o `Esc` |
| Iniciar, continuar o reintentar en el menú | `Enter` |

### Táctil y ratón

- **Botones en pantalla**: `←`, `↓`, `→`, `HOLD`, rotar y soltar. Los botones de movimiento repiten mientras se mantienen pulsados.
- **Gestos sobre el tablero**: desliza en horizontal para mover, hacia abajo para bajar y toca sin arrastrar para rotar.
- **Botones superiores**: altavoz para activar o silenciar el sonido y pausa para detener la partida.
- En Android la app se abre a pantalla completa; los controles táctiles quedan siempre accesibles.

## Audio y persistencia

- Todos los sonidos se sintetizan en tiempo real con **Web Audio**; no hay archivos de audio externos.
- El botón de sonido activa o silencia los efectos al instante.
- Solo se guarda el **récord** en `localStorage`; no hay cuentas, backend ni telemetría.

## Novedades y actualizaciones

- El botón **NOVEDADES** del menú abre el centro de actualizaciones: versión instalada, notas de esa versión extraídas de `CHANGELOG.md`, historial completo desplegable y botón **Buscar actualización**.
- En la web descarga la nueva compilación con el service worker y recarga la página; en el APK consulta la última release de GitHub y abre la descarga del `Tetris-vX.Y.Z.apk` en el navegador.
- El botón muestra un indicador dorado cuando hay una actualización disponible. No hay comprobaciones automáticas en segundo plano.

---

## Documentación

- [`docs/desarrollo.md`](docs/desarrollo.md): requisitos, comandos, estructura del proyecto, compilación Android y tecnologías.
- [`docs/publicacion.md`](docs/publicacion.md): CI, GitHub Pages y publicación de releases.
- [`AGENTS.md`](AGENTS.md): reglas de versión, changelog y publicación para agentes y contribuidores.
- [`CHANGELOG.md`](CHANGELOG.md): historial de versiones.

---

## Créditos y licencia

- Código y diseño de **Tetris Neon**, distribuido bajo la **GNU Affero General Public License v3.0** (ver [`LICENSE`](LICENSE)).
- No se utilizan imágenes, sonidos ni recursos externos: el tablero, las piezas y la interfaz se dibujan en tiempo real y el audio se genera en el navegador.
