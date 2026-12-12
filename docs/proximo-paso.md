# Próximo paso

> Es la nota que una sesión le deja a la siguiente. Claude la lee al empezar cada sesión (el gancho de inicio muestra las líneas que empiezan con guion). Al terminar una sesión de construcción, se reescribe entera: qué quedó hecho, qué sigue y qué falta decidir. Máximo 12 líneas con guion.

- Última sesión (2026-12-12): rediseño, pasos 1 a 3 de 4. La base (todo alineado con `--ancho`, dos columnas desde 1000 px con las clases `dos` y `ancho`, luna con porcentaje, pestañas con ícono), Hoy (el tema del día arriba) y Plan (línea de tiempo con `<details>`, clase `linea`, etapas en `PLAN_ETAPAS`).
- Los pasos 1 y 2 están publicados (versión 1797034404-e894). Si el paso 3 no figura como publicado en `docs/historial.md`, republicá los 7 archivos de `app/`.
- Sigue el paso 4, **Carreras**: la próxima fecha arriba, con los días que faltan, y las secciones cerradas hasta abrirlas (mide unas 9 pantallas en el celular). Se arma en `vistaCarrera` (`app/app.js`); podés reusar la clase `linea` para las fechas.
- Detalle a mirar: en Cierre, en la compu, los pasos 1 y 3 quedan con espacio vacío al lado de los pasos 2 y 4.
- Para probar: Playwright abre `app/index.html` directo (sin datos) y `dibujarLuna(0.35)` ilumina la luna para la captura. Medí siempre 360, 700 y 1280 px.
- Antes de republicar Night: pasar `/ponytail-review` si está cargado (en esta sesión no lo estaba).
- Después del rediseño: la pestaña "Cerebro" (ver `docs/hoja-de-ruta.md`, Fase 1).
