# Mapa del código de Night

> Se genera solo con `node .claude/hooks/mapa.js` (lo corre el guardián antes de cada commit que toca `app/`). No lo edites a mano.

Para qué sirve: antes de cambiar algo, mirá acá en qué archivo y en qué líneas está, y abrí solo esa parte.
Los números son líneas. "L82 agregarFila" quiere decir que la función `agregarFila` empieza en la línea 82.

## app/app.js (1211 líneas)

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
- **11. Pantalla PLAN** (desde L743): L748 renderPlan, L772 diasDeSemana, L780 renderTemas
- **12. Pantalla CARRERAS** (desde L804): L816 recordar, L819 diasHasta, L820 fechaTexto, L821 rangoTexto, L828 estadoFecha, L836 enlaceBoton, L837 chipsSueltos, L849 tablaSimple, L858 listaSimple, L862 seccion, L869 proximaFecha, L885 itemFecha, L895 itemMateria, L905 tarjetaMaterias, L923 sinTildes, L924 itemDocumento, L934 tarjetaDocumentos, L971 vistaCarrera, L1013 vistaComparar, L1037 renderChecks, L1052 marcarPendiente, L1057 agregarTareaCarrera, L1064 renderCarreras
- **13. Dibujar todo y navegar** (desde L1075): L1077 renderTodo, L1083 VISTAS, L1084 mostrarVista
- **14. Dictado por voz** (desde L1092): L1095 unir, L1097 prepararMic, L1110 alternarMic
- **15. Arranque** (desde L1120): L1122 suscribir, L1140 iniciar

## app/carreras.js (530 líneas)

- **(inicio)** (desde L1): L11 REPO, L14 FAMILIAS, L26 CARRERAS, L286 COMPARAR, L337 archivo, L338 carpeta, L339 OFICIAL_LAYGD, L340 ESTUDIANTES, L341 sitio, L343 FUENTES, L347 TIPOS, L352 DOCUMENTOS

## app/cerebro.js (152 líneas)

- **(inicio)** (desde L1): L3 CEREBRO

## app/datos.js (100 líneas)

- **(inicio)** (desde L1): L32 usar, L94 enCola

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

## app/index.html (299 líneas)

- L20 <header>
- L36 <nav> #tabs
- L47 <main>
- L49 <section> #v-hoy
- L105 <section> #v-estudiar
- L143 <section> #v-cierre
- L213 <section> #v-cerebro
- L256 <section> #v-plan
- L283 <section> #v-carreras

## app/plan.js (336 líneas)

- **(inicio)** (desde L1): L9 PLAN_SEMANAS, L31 PLAN_ETAPAS, L40 APUNTES, L58 PLAN_DIAS, L324 semanaDe, L330 promptEstudio

## app/portada.js (65 líneas)

