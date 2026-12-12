# Mapa del código de Night

> Se genera solo con `node .claude/hooks/mapa.js` (lo corre el guardián antes de cada commit que toca `app/`). No lo edites a mano.

Para qué sirve: antes de cambiar algo, mirá acá en qué archivo y en qué líneas está, y abrí solo esa parte.
Los números son líneas. "L82 agregarFila" quiere decir que la función `agregarFila` empieza en la línea 82.

## app/app.js (1177 líneas)

- **1. Herramientas chicas** (desde L10): L12 $, L16 el, L23 dos, L25 fechaISO, L26 aFecha, L27 sumarDias, L28 fechaLarga, L29 diaCorto, L30 hoy, L33 suma, L34 promedio, L35 minutosTexto, L43 avisar, L51 mostrarAviso, L52 ocultarAviso
- **2. El estado: lo que Night sabe ahora** (desde L54): L56 E, L57 TEMAS, L60 filasDe, L61 porCreado, L62 porOrden
- **3. Grupos de botones (elegir una opción)** (desde L64): L66 grupo, L77 elegir, L78 elegido
- **4. Guardar, cambiar y borrar (con mensajes claros)** (desde L80): L82 agregarFila, L89 cambiar, L92 quitar
- **5. Piezas de lista** (desde L100): L102 botonBorrar, L107 casillero, L114 itemTarea, L117 itemCaptura, L122 numero, L123 vacio
- **6. La luna: tu progreso del día** (desde L125): L128 progresoDelDia, L137 dibujarLuna
- **7. Pantalla HOY** (desde L148): L150 renderHoy, L174 temaHecho, L176 temasPendientes, L177 marcarTema, L183 renderFoco
- **8. Pantalla ESTUDIAR** (desde L217): L221 renderEstudiar, L234 renderCrono, L251 temaElegido, L256 alternarCrono, L277 guardarSesion
- **9. Pantalla CIERRE** (desde L297): L302 renderCierre, L320 renderCharla, L324 renderModoIA, L333 errorIA, L339 contextoDelDia, L373 enviarCharla, L403 textoCharla, L410 proponer, L426 guardarCierre, L462 rehacerCierre
- **10. Pantalla CEREBRO: tu progreso (antes era la pestaña Semana)** (desde L475): L477 barra, L486 racha, L494 renderSemana
- **10b. Pantalla CEREBRO: repaso, lo que te cuesta y documentos** (desde L531): L537 INTERVALOS, L538 MAZO, L542 estadoTarjetas, L559 responderTarjeta, L564 renderCerebro, L608 rutaDocumento, L617 abrirDocumento, L625 mdANodos, L696 armarDocumentos
- **11. Pantalla PLAN** (desde L724): L729 renderPlan, L754 renderTemas
- **12. Pantalla CARRERAS** (desde L778): L790 recordar, L793 diasHasta, L794 fechaTexto, L795 rangoTexto, L802 estadoFecha, L810 enlaceBoton, L811 chipsSueltos, L823 tablaSimple, L832 listaSimple, L836 seccion, L843 proximaFecha, L859 itemFecha, L869 itemMateria, L879 tarjetaMaterias, L897 sinTildes, L898 itemDocumento, L908 tarjetaDocumentos, L944 vistaCarrera, L986 vistaComparar, L1010 renderChecks, L1025 marcarPendiente, L1030 agregarTareaCarrera, L1037 renderCarreras
- **13. Dibujar todo y navegar** (desde L1048): L1050 renderTodo, L1056 VISTAS, L1057 mostrarVista
- **14. Dictado por voz** (desde L1065): L1068 unir, L1070 prepararMic, L1083 alternarMic
- **15. Arranque** (desde L1093): L1095 suscribir, L1113 iniciar

## app/carreras.js (543 líneas)

- **(inicio)** (desde L1): L11 REPO, L14 FAMILIAS, L26 CARRERAS, L285 COMPARAR, L335 archivo, L336 carpeta, L337 OFICIAL_LAYGD, L338 ESTUDIANTES, L339 sitio, L341 FUENTES, L346 TIPOS, L351 DOCUMENTOS

## app/cerebro.js (32 líneas)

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

## app/plan.js (190 líneas)

- **(inicio)** (desde L1): L9 PLAN_SEMANAS, L31 PLAN_ETAPAS, L40 PLAN_DIAS, L178 semanaDe, L184 promptEstudio
