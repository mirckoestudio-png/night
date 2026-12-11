# Próximo paso

> Es la nota que una sesión le deja a la siguiente. Claude la lee al empezar cada sesión (el gancho de inicio muestra las líneas que empiezan con guion). Al terminar una sesión de construcción, se reescribe entera: qué quedó hecho, qué sigue y qué falta decidir. Máximo 12 líneas con guion.

- Última sesión (2026-12-11): rediseño, pasos 1 y 2 de 4. La base (todo alineado con `--ancho`, dos columnas desde 1000 px con las clases `dos` y `ancho`, luna con porcentaje, pestañas con ícono) y Hoy (el tema del día arriba, con el botón "Ir a estudiar").
- La base está publicada (versión 1797027067-0441). Si el paso 2 no figura como publicado en `docs/historial.md`, republicá los 7 archivos de `app/`.
- Sigue el paso 3, **Plan**: línea de tiempo con la semana actual abierta y las demás cerradas (hoy la tabla mide unas 6 pantallas en el celular). La tabla se arma en `renderPlan` (`app/app.js`) con `PLAN_SEMANAS` de `app/plan.js`.
- Paso 4, **Carreras**: la próxima fecha arriba, con los días que faltan, y las secciones cerradas hasta abrirlas.
- Detalle a mirar: en Cierre, en la compu, los pasos 1 y 3 quedan con espacio vacío al lado de los pasos 2 y 4.
- Para probar: Playwright abre `app/index.html` directo (sin datos) y `dibujarLuna(0.35)` ilumina la luna para la captura. Medí siempre 360, 700 y 1280 px.
- Antes de republicar Night: pasar `/ponytail-review` si está cargado (en esta sesión no lo estaba).
- Después del rediseño: la pestaña "Cerebro" (ver `docs/hoja-de-ruta.md`, Fase 1).
