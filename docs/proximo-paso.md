# Próximo paso

> Es la nota que una sesión le deja a la siguiente. Claude la lee al empezar cada sesión (el gancho de inicio muestra las líneas que empiezan con guion). Al terminar una sesión de construcción, se reescribe entera: qué quedó hecho, qué sigue y qué falta decidir. Máximo 12 líneas con guion.

- Última sesión (2026-12-24): el plan arranca **de cero el lunes 28/12/2026**, por pedido de la persona: 12 semanas, 124 temas (dos por día y repaso el domingo), con los dos ingresos completos y las materias del 1.er cuatrimestre de las tres carreras. Hay 55 apuntes y 289 tarjetas, así que no falta cargar ninguna semana. Night: versión 1798098334-b4b4.
- **Los temas se guardan por id** (`logica-1`), no por fecha: `PLAN_TEMAS` y `temasDe(fecha)` en `app/plan.js`. Para mover un tema, cambiá solo su `fecha` y corregí los "Días del plan" de su apunte y del índice. Las marcas viejas de la tabla `temas` tienen forma de fecha: se ignoran.
- **UNdeC, sin mandar todavía (confirmado el 2026-12-24):** la documentación (paso 2, a docdigital@undec.edu.ar) y el mail que pregunta si el ingreso de febrero es virtual para las carreras a distancia. Es lo primero para ayudar.
- Calendario: cada día del 28/12 al 25/1 tiene su evento con los dos temas; desde la semana 5, el detalle de cada día está en la descripción del evento semanal. Si pide eventos diarios, se crean a partir del 26/1.
- Fuentes que no se pudieron leer (2026-12-24): SEDICI (rechaza programas), el sitio de armadillolab y el de la UV. Por eso el apunte de inglés, el de espacios vectoriales y partes de los de combinatoria, algoritmos III y CTS no tienen una fuente externa consultada, y cada uno lo dice. Si la persona consigue el programa oficial, se revisan.
- Por confirmar: el lenguaje de Algoritmos en la UNdeC (los apuntes usan Python) y la modalidad de su ingreso. Cuando se confirme: ajustar `app/plan.js`, `docs/plan-2027.md`, `QUIEN_SOS` en `app/ia.js` y el calendario.
- `app/portada.js` avisa a la app 2027 qué toca hoy: si cambian `progresoDelDia`, `temasPendientes`, `temasDe`, `estadoTarjetas` o el nombre de una tabla, revisalo.
- Falta decidir con la persona: si el repositorio pasa a privado, y los puntos 7, 8, 10, 12, 13, 14, 16, 17 y 18 de la revisión.
- Un apunte nuevo va **solo** al índice de `estudios/comun/README.md`. Los pendientes de la persona, solo a `app/carreras.js`. Los apuntes no llevan "Estado".
- Piezas para reusar en `app/`: `.dos`, `.ancho`, `.col`, `.foco`, `.linea`, `seccion()`, `casillero()`, `mdANodos()` y `diasDeSemana()`.
- Para probar: Playwright abre `app/index.html` directo (sin datos); simulá datos con `E.temas` o `E.repasos` y `renderTodo()`. Medí 360, 700 y 1280 px.
- Antes de republicar Night: `/ponytail-review`, si Ponytail está cargado.
