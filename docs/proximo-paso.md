# Próximo paso

> Es la nota que una sesión le deja a la siguiente. Claude la lee al empezar cada sesión (el gancho de inicio muestra las líneas que empiezan con guion). Al terminar una sesión de construcción, se reescribe entera: qué quedó hecho, qué sigue y qué falta decidir. Máximo 12 líneas con guion.

- Última sesión (2026-12-12): pestaña **Temas** (lo que no hacés un día queda pendiente, lo más viejo primero) y pestaña **Cerebro** (tarjetas, lo que te cuesta, documentos con buscador y tu progreso; reemplaza a Semana). Detalle en `docs/historial.md`.
- Semanas 2 y 3 cargadas en `PLAN_DIAS` (un día por fecha hasta el 31/12), con 6 apuntes en `estudios/comun/apuntes/`, 50 tarjetas con `dia` y el botón "Leer el apunte" en Hoy. Revisados por el corrector y publicada (versión 1797069113-3630). El calendario de Google tiene el plan y las fechas clave.
- `/repaso` ahora tiene un paso 0: pasar al mazo lo que la persona contestó en Night (tabla `repasos`, `sync: false`) y marcarlo `sync: true` después de republicar.
- `app/cerebro.js` se arma solo (`.claude/hooks/cerebro.js`, desde el guardián). No lo edites a mano.
- La persona va a mandar apuntes de universidades según `estudios/comun/apuntes-a-buscar.md`: se usan de referencia, se escribe uno propio y no se sube el original. Para SQL ya está The SQL Booklet (adaptar los ejemplos de SQL Server a SQLite).
- El 12/12 se revisaron muchas fuentes (cursos, bibliotecas de Drive): el resumen está en `estudios/comun/registro.md`. Del Repositorio de la UNC y de SEDICI (UNLP) salieron libros abiertos para funciones, ecuaciones, inecuaciones, sistemas y probabilidad (ver `apuntes-a-buscar.md`). Falta el cuadernillo de la UNSL para oferta y demanda y porcentajes: la persona lo va a mandar. La semana 7 ahora suma crear tablas y modificar datos en SQL.
- Falta: cargar la semana 4 (1 al 7/1: SQL II con `GROUP BY` y `HAVING`, que ya tiene apunte en `2027-01-01_sql-group-by-having.md` y le faltan las tarjetas; nivel 3 de `estudios/sql/ejercicios.md`; la base de ventas de El Tío Tech para las tablas dinámicas, ver `apuntes-a-buscar.md`; tablas dinámicas y gráficos en Excel; primeros pasos en GeoGebra) antes del 31/12, con su apunte, sus tarjetas (`--dia`) y sus eventos en el calendario. Fechas nuevas, sin tocar las que pasaron.
- Piezas para reusar: `.dos`, `.ancho`, `.col`, `.foco`, `.linea`, `seccion()`, `casillero()` y `mdANodos()` (muestra un `.md` como página).
- Para probar: Playwright abre `app/index.html` directo (sin datos); simulá datos con `E.temas` o `E.repasos` y `renderTodo()`. Medí 360, 700 y 1280 px.
- Antes de republicar Night: pasar `/ponytail-review` si está cargado.
