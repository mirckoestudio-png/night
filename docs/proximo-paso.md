# Próximo paso

> Es la nota que una sesión le deja a la siguiente. Claude la lee al empezar cada sesión (el gancho de inicio muestra las líneas que empiezan con guion). Al terminar una sesión de construcción, se reescribe entera: qué quedó hecho, qué sigue y qué falta decidir. Máximo 12 líneas con guion.

- Última sesión (2026-12-12): pestaña **Temas** (lo que no hacés un día queda pendiente, lo más viejo primero) y pestaña **Cerebro** (tarjetas, lo que te cuesta, documentos con buscador y tu progreso; reemplaza a Semana). Detalle en `docs/historial.md`.
- Ver al final de esta nota si ya se republicó; si no, republicar con los 8 archivos de `app/`.
- `/repaso` ahora tiene un paso 0: pasar al mazo lo que la persona contestó en Night (tabla `repasos`, `sync: false`) y marcarlo `sync: true` después de republicar.
- `app/cerebro.js` se arma solo (`.claude/hooks/cerebro.js`, desde el guardián). No lo edites a mano.
- Falta: `PLAN_DIAS` tiene días solo para la semana 1. Hay que sumar los días de la semana 2 en adelante (fechas nuevas, sin tocar las que pasaron) para que Temas siga funcionando después del 17/12.
- Piezas para reusar: `.dos`, `.ancho`, `.col`, `.foco`, `.linea`, `seccion()`, `casillero()` y `mdANodos()` (muestra un `.md` como página).
- Para probar: Playwright abre `app/index.html` directo (sin datos); simulá datos con `E.temas` o `E.repasos` y `renderTodo()`. Medí 360, 700 y 1280 px.
- Antes de republicar Night: pasar `/ponytail-review` si está cargado.
