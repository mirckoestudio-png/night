# Próximo paso

> Es la nota que una sesión le deja a la siguiente. Claude la lee al empezar cada sesión (el gancho de inicio muestra las líneas que empiezan con guion). Al terminar una sesión de construcción, se reescribe entera: qué quedó hecho, qué sigue y qué falta decidir. Máximo 12 líneas con guion.

- Última sesión (2026-12-12): terminó el rediseño en 4 pasos: la base, Hoy, Plan y Carreras. El detalle está en `docs/historial.md`.
- Los 4 pasos están publicados (versión 1797055066-55f5). El arreglo de Cierre (clase `col`) está en el repo: si no figura como publicado en `docs/historial.md`, republicá los 7 archivos de `app/`.
- Piezas para reusar: `.dos` y `.ancho` (dos columnas en la compu), `.col` (tarjetas apiladas en una columna), `.foco` (tarjeta principal), `.linea` (línea de tiempo con `<details>`) y `seccion()` en `app/app.js` (sección que se abre y recuerda si la abriste).
- Sigue: la pestaña "Cerebro" (tus tarjetas de repaso, tus apuntes y tu progreso, en el celular). Ver `docs/hoja-de-ruta.md`, Fase 1. Preguntale a la persona antes de empezar.
- Para probar: Playwright abre `app/index.html` directo (sin datos) y `dibujarLuna(0.35)` ilumina la luna para la captura. Medí siempre 360, 700 y 1280 px.
- Antes de republicar Night: pasar `/ponytail-review` si está cargado (en las sesiones del rediseño no lo estaba).
