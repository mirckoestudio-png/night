# Mapa del código de Night

> Se genera solo con `node .claude/hooks/mapa.js` (lo corre el guardián antes de cada commit que toca `app/`). No lo edites a mano.

Para qué sirve: antes de cambiar algo, mirá acá en qué archivo y en qué líneas está, y abrí solo esa parte.
Los números son líneas. "L82 agregarFila" quiere decir que la función `agregarFila` empieza en la línea 82.

## app/app.js (1203 líneas)

- **1. Herramientas chicas** (desde L10): L12 $, L16 el, L23 dos, L25 fechaISO, L26 aFecha, L27 sumarDias, L28 fechaLarga, L29 diaCorto, L30 hoy, L33 suma, L34 promedio, L35 minutosTexto, L43 avisar, L51 mostrarAviso, L52 ocultarAviso
- **2. El estado: lo que Night sabe ahora** (desde L54): L56 E, L57 TEMAS, L60 filasDe, L61 porCreado, L62 porOrden
- **3. Grupos de botones (elegir una opción)** (desde L64): L66 grupo, L77 elegir, L78 elegido
- **4. Guardar, cambiar y borrar (con mensajes claros)** (desde L80): L82 agregarFila, L89 cambiar, L92 quitar
- **5. Piezas de lista** (desde L100): L102 botonBorrar, L107 casillero, L114 itemTarea, L117 itemCaptura, L122 numero, L123 vacio
- **6. La luna: tu progreso del día** (desde L125): L128 progresoDelDia, L137 dibujarLuna
- **7. Pantalla HOY** (desde L148): L150 renderHoy, L174 temaHecho, L176 temasPendientes, L177 marcarTema, L183 renderFoco
- **8. Pantalla ESTUDIAR** (desde L220): L224 renderEstudiar, L237 renderCrono, L254 temaElegido, L259 alternarCrono, L280 guardarSesion
- **9. Pantalla CIERRE** (desde L300): L305 renderCierre, L323 renderCharla, L327 renderModoIA, L336 errorIA, L342 contextoDelDia, L376 enviarCharla, L406 textoCharla, L413 proponer, L429 guardarCierre, L465 rehacerCierre
- **10. Pantalla CEREBRO: tu progreso (antes era la pestaña Semana)** (desde L478): L480 barra, L489 racha, L497 renderSemana
- **10b. Pantalla CEREBRO: repaso, lo que te cuesta y documentos** (desde L534): L540 INTERVALOS, L541 MAZO, L545 estadoTarjetas, L565 despertar, L576 responderTarjeta, L581 renderCerebro, L627 rutaDocumento, L636 abrirDocumento, L644 mdANodos, L715 armarDocumentos
- **11. Pantalla PLAN** (desde L743): L748 renderPlan, L773 renderTemas
- **12. Pantalla CARRERAS** (desde L797): L809 recordar, L812 diasHasta, L813 fechaTexto, L814 rangoTexto, L821 estadoFecha, L829 enlaceBoton, L830 chipsSueltos, L842 tablaSimple, L851 listaSimple, L855 seccion, L862 proximaFecha, L878 itemFecha, L888 itemMateria, L898 tarjetaMaterias, L916 sinTildes, L917 itemDocumento, L927 tarjetaDocumentos, L963 vistaCarrera, L1005 vistaComparar, L1029 renderChecks, L1044 marcarPendiente, L1049 agregarTareaCarrera, L1056 renderCarreras
- **13. Dibujar todo y navegar** (desde L1067): L1069 renderTodo, L1075 VISTAS, L1076 mostrarVista
- **14. Dictado por voz** (desde L1084): L1087 unir, L1089 prepararMic, L1102 alternarMic
- **15. Arranque** (desde L1112): L1114 suscribir, L1132 iniciar

## app/carreras.js (543 líneas)

- **(inicio)** (desde L1): L11 REPO, L14 FAMILIAS, L26 CARRERAS, L285 COMPARAR, L335 archivo, L336 carpeta, L337 OFICIAL_LAYGD, L338 ESTUDIANTES, L339 sitio, L341 FUENTES, L346 TIPOS, L351 DOCUMENTOS

## app/cerebro.js (100 líneas)

- **(inicio)** (desde L1): L3 CEREBRO

## app/datos.js (97 líneas)

- **(inicio)** (desde L1): L29 usar, L91 enCola

## app/estilo.css (350 líneas)

- L9 Colores y medidas que se repiten (variables)
- L33 Encabezado con la luna
- L57 Pestañas
- L71 Estructura general
- L87 Llamado a hacer el cierre (aparece de noche)
- L96 Números grandes
- L104 Botones y campos
- L127 Botones de elegir una opción (chips y escala 1-5)
- L140 Micrófono dentro de un campo de texto
- L151 Listas
- L167 Foco del día y pregunta para Claude
- L179 Cronómetro
- L185 Charla del cierre
- L196 Cerebro
- L214 Barras (progreso)
- L223 Plan
- L227 Línea de tiempo: un punto por semana sobre una línea vertical
- L245 Carreras
- L271 Próxima fecha, con los días que faltan
- L291 Mensaje flotante
- L302 Dos columnas en la computadora
- L321 Celular

## app/ia.js (86 líneas)

- **(inicio)** (desde L1): L11 IA, L16 QUIEN_SOS, L25 REGLAS_COACH, L38 responderCoach, L46 proponerPrioridades, L74 ERRORES_PERMANENTES, L77 mensajeErrorIA

## app/index.html (298 líneas)

- L20 <header>
- L36 <nav> #tabs
- L47 <main>
- L49 <section> #v-hoy
- L105 <section> #v-estudiar
- L143 <section> #v-cierre
- L213 <section> #v-cerebro
- L256 <section> #v-plan
- L283 <section> #v-carreras

## app/plan.js (221 líneas)

- **(inicio)** (desde L1): L9 PLAN_SEMANAS, L31 PLAN_ETAPAS, L40 APUNTES, L51 PLAN_DIAS, L209 semanaDe, L215 promptEstudio
