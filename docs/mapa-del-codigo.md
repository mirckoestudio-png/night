# Mapa del código de Night

> Se genera solo con `node .claude/hooks/mapa.js` (lo corre el guardián antes de cada commit que toca `app/`). No lo edites a mano.

Para qué sirve: antes de cambiar algo, mirá acá en qué archivo y en qué líneas está, y abrí solo esa parte.
Los números son líneas. "L82 agregarFila" quiere decir que la función `agregarFila` empieza en la línea 82.

## app/app.js (977 líneas)

- **1. Herramientas chicas** (desde L10): L12 $, L16 el, L23 dos, L25 fechaISO, L26 aFecha, L27 sumarDias, L28 fechaLarga, L29 diaCorto, L30 hoy, L33 suma, L34 promedio, L35 minutosTexto, L43 avisar, L51 mostrarAviso, L52 ocultarAviso
- **2. El estado: lo que Night sabe ahora** (desde L54): L56 E, L57 TEMAS, L60 filasDe, L61 porCreado, L62 porOrden
- **3. Grupos de botones (elegir una opción)** (desde L64): L66 grupo, L77 elegir, L78 elegido
- **4. Guardar, cambiar y borrar (con mensajes claros)** (desde L80): L82 agregarFila, L89 cambiar, L92 quitar
- **5. Piezas de lista** (desde L100): L102 botonBorrar, L107 casillero, L114 itemTarea, L117 itemCaptura, L122 numero, L123 vacio
- **6. La luna: tu progreso del día** (desde L125): L128 progresoDelDia, L137 dibujarLuna
- **7. Pantalla HOY** (desde L148): L150 renderHoy, L174 temaHecho, L176 temasPendientes, L177 marcarTema, L183 renderFoco
- **8. Pantalla ESTUDIAR** (desde L217): L221 renderEstudiar, L234 renderCrono, L251 temaElegido, L256 alternarCrono, L277 guardarSesion
- **9. Pantalla CIERRE** (desde L297): L302 renderCierre, L320 renderCharla, L324 renderModoIA, L333 errorIA, L339 contextoDelDia, L373 enviarCharla, L403 textoCharla, L410 proponer, L426 guardarCierre, L462 rehacerCierre
- **10. Pantalla SEMANA** (desde L475): L477 barra, L486 racha, L494 renderSemana
- **11. Pantalla PLAN** (desde L530): L535 renderPlan, L560 renderTemas
- **12. Pantalla CARRERAS** (desde L584): L596 recordar, L599 diasHasta, L600 fechaTexto, L601 rangoTexto, L608 estadoFecha, L616 enlaceBoton, L617 chipsSueltos, L629 tablaSimple, L634 listaSimple, L638 seccion, L645 proximaFecha, L661 itemFecha, L671 itemMateria, L681 tarjetaMaterias, L699 sinTildes, L700 itemDocumento, L710 tarjetaDocumentos, L746 vistaCarrera, L788 vistaComparar, L812 renderChecks, L827 marcarPendiente, L832 agregarTareaCarrera, L839 renderCarreras
- **13. Dibujar todo y navegar** (desde L850): L852 renderTodo, L858 VISTAS, L859 mostrarVista
- **14. Dictado por voz** (desde L867): L870 unir, L872 prepararMic, L885 alternarMic
- **15. Arranque** (desde L895): L897 suscribir, L914 iniciar

## app/carreras.js (543 líneas)

- **(inicio)** (desde L1): L11 REPO, L14 FAMILIAS, L26 CARRERAS, L285 COMPARAR, L335 archivo, L336 carpeta, L337 OFICIAL_LAYGD, L338 ESTUDIANTES, L339 sitio, L341 FUENTES, L346 TIPOS, L351 DOCUMENTOS

## app/datos.js (97 líneas)

- **(inicio)** (desde L1): L29 usar, L91 enCola

## app/estilo.css (332 líneas)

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
- L196 Barras de la semana
- L205 Plan
- L209 Línea de tiempo: un punto por semana sobre una línea vertical
- L227 Carreras
- L253 Próxima fecha, con los días que faltan
- L273 Mensaje flotante
- L284 Dos columnas en la computadora
- L303 Celular

## app/ia.js (86 líneas)

- **(inicio)** (desde L1): L11 IA, L16 QUIEN_SOS, L25 REGLAS_COACH, L38 responderCoach, L46 proponerPrioridades, L74 ERRORES_PERMANENTES, L77 mensajeErrorIA

## app/index.html (269 líneas)

- L20 <header>
- L36 <nav> #tabs
- L47 <main>
- L49 <section> #v-hoy
- L105 <section> #v-estudiar
- L143 <section> #v-cierre
- L211 <section> #v-semana
- L228 <section> #v-plan
- L255 <section> #v-carreras

## app/plan.js (98 líneas)

- **(inicio)** (desde L1): L9 PLAN_SEMANAS, L31 PLAN_ETAPAS, L40 PLAN_DIAS, L86 semanaDe, L92 promptEstudio
