# Próximo paso

> Es la nota que una sesión le deja a la siguiente. Claude la lee al empezar cada sesión (el gancho de inicio muestra las líneas que empiezan con guion). Al terminar una sesión de construcción, se reescribe entera: qué quedó hecho, qué sigue y qué falta decidir. Máximo 12 líneas con guion.

- Última sesión (2026-12-11): rediseño, paso 1 de 4 (la base): todo alineado con `--ancho`, dos columnas desde 1000 px (clases `dos` y `ancho`), luna visible con porcentaje y pestañas con ícono.
- Si la base todavía no se republicó, republicala primero (los 7 archivos de `app/`).
- Sigue el paso 2, **Hoy**: el tema del día arriba de todo, como tarjeta principal (en la compu, a todo el ancho), y abajo Prioridades y Captura de a pares. Hoy Prioridades queda con espacio vacío en la compu.
- Paso 3, **Plan**: línea de tiempo con la semana actual abierta y las demás cerradas (hoy la tabla mide unas 6 pantallas en el celular).
- Paso 4, **Carreras**: la próxima fecha arriba, con los días que faltan, y las secciones cerradas hasta abrirlas.
- Detalle a mirar: en Cierre, en la compu, los pasos 1 y 3 quedan con espacio vacío al lado de los pasos 2 y 4.
- Para probar: Playwright abre `app/index.html` directo (sin datos) y `dibujarLuna(0.35)` ilumina la luna para la captura.
- Antes de republicar Night: pasar `/ponytail-review` si está cargado (en esta sesión no lo estaba).
- Después del rediseño: la pestaña "Cerebro" (ver `docs/hoja-de-ruta.md`, Fase 1).
