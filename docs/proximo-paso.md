# Próximo paso

> Es la nota que una sesión le deja a la siguiente. Claude la lee al empezar cada sesión (el gancho de inicio muestra las líneas que empiezan con guion). Al terminar una sesión de construcción, se reescribe entera: qué quedó hecho, qué sigue y qué falta decidir. Máximo 12 líneas con guion.

- Última sesión (2026-12-12): pestaña **Temas** (lo que no hacés un día queda pendiente, lo más viejo primero) y pestaña **Cerebro** (tarjetas, lo que te cuesta, documentos con buscador y tu progreso; reemplaza a Semana). Detalle en `docs/historial.md`.
- Semana 2 cargada en `PLAN_DIAS` (18 al 24/12) y publicada (versión 1797057068-35c7, 8 archivos).
- `/repaso` ahora tiene un paso 0: pasar al mazo lo que la persona contestó en Night (tabla `repasos`, `sync: false`) y marcarlo `sync: true` después de republicar.
- `app/cerebro.js` se arma solo (`.claude/hooks/cerebro.js`, desde el guardián). No lo edites a mano.
- Falta: cargar la semana 3 (25 al 31/12, SQL I liviana por las fiestas) antes del 24/12, para que Temas siga funcionando. Fechas nuevas, sin tocar las que pasaron.
- Piezas para reusar: `.dos`, `.ancho`, `.col`, `.foco`, `.linea`, `seccion()`, `casillero()` y `mdANodos()` (muestra un `.md` como página).
- Para probar: Playwright abre `app/index.html` directo (sin datos); simulá datos con `E.temas` o `E.repasos` y `renderTodo()`. Medí 360, 700 y 1280 px.
- Antes de republicar Night: pasar `/ponytail-review` si está cargado.
