# Próximo paso

> Es la nota que una sesión le deja a la siguiente. Claude la lee al empezar cada sesión (el gancho de inicio muestra las líneas que empiezan con guion). Al terminar una sesión de construcción, se reescribe entera: qué quedó hecho, qué sigue y qué falta decidir. Máximo 12 líneas con guion.

- Última sesión (2026-12-24): se sumó `app/portada.js` (avisa a la app 2027 qué toca hoy y pasa Night al día nuevo sola). Si cambian `progresoDelDia`, `temasPendientes`, `estadoTarjetas` o el nombre de una tabla, revisalo. Night publicada: versión 1798095524-781b. Antes (2026-12-12): semana 4 cargada y arreglados los puntos 1 a 6, 9, 11, 15 y 19 de `docs/revision-2026-12-12.md`.
- **Preguntale a la persona desde el lunes 14/12 (quedó para ese día, con aviso en el calendario a las 10):** si mandó la documentación de la UNdeC (paso 2, a docdigital@undec.edu.ar) y el mail que pregunta si el ingreso de febrero es virtual para las carreras a distancia.
- Sigue: cargar la semana 5 (8 al 14/1) antes del 7/1. Ya tiene los apuntes 1.1 y 1.2 del cuadernillo; faltan los de SQL III (JOIN) y Estadística descriptiva I, las tarjetas (`--dia`) y los eventos del calendario.
- Después, las semanas 6 a 8: los apuntes del cuadernillo están; faltan Normalización, Estadística descriptiva II, SQL (crear tablas, subconsultas y CTE) y Probabilidad básica. Ideas de fuentes en `estudios/comun/apuntes-a-buscar.md`.
- Cuando la UNdeC confirme la modalidad: ajustar `app/plan.js`, `docs/plan-2027.md`, `QUIEN_SOS` en `app/ia.js` y el calendario (se superpone con la LAyGD). Si le toca ese ingreso: apuntes de su Matemática (campo numérico) y su Lógica (sucesiones, razonamiento, acertijos) en `comun/`.
- Falta decidir con la persona: si el repositorio pasa a privado, y los puntos 7, 8, 10, 12, 13, 14, 16, 17 y 18 de la revisión.
- Un apunte nuevo va **solo** al índice de `estudios/comun/README.md`. Los pendientes de la persona, solo a `app/carreras.js`. Los apuntes no llevan "Estado".
- Piezas para reusar en `app/`: `.dos`, `.ancho`, `.col`, `.foco`, `.linea`, `seccion()`, `casillero()`, `mdANodos()` y `diasDeSemana()`.
- Para probar: Playwright abre `app/index.html` directo (sin datos); simulá datos con `E.temas` o `E.repasos` y `renderTodo()`. Medí 360, 700 y 1280 px.
- Antes de republicar Night: `/ponytail-review`, si Ponytail está cargado.
