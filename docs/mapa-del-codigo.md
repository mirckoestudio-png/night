# Mapa del código de Night

> Se genera solo con `node .claude/hooks/mapa.js` (lo corre el guardián antes de cada commit que toca `app/`). No lo edites a mano.

Para qué sirve: antes de cambiar algo, mirá acá en qué archivo y en qué líneas está, y abrí solo esa parte.
Los números son líneas. "L82 agregarFila" quiere decir que la función `agregarFila` empieza en la línea 82.

## app/app.js (1217 líneas)

- **1. Herramientas chicas** (desde L10): L12 $, L16 el, L23 dos, L25 fechaISO, L26 aFecha, L27 sumarDias, L28 fechaLarga, L29 diaCorto, L30 hoy, L33 suma, L34 promedio, L35 minutosTexto, L43 avisar, L51 mostrarAviso, L52 ocultarAviso
- **2. El estado: lo que Night sabe ahora** (desde L54): L56 E, L57 TEMAS, L60 filasDe, L61 porCreado, L62 porOrden
- **3. Grupos de botones (elegir una opción)** (desde L64): L66 grupo, L77 elegir, L78 elegido
- **4. Guardar, cambiar y borrar (con mensajes claros)** (desde L80): L82 agregarFila, L89 cambiar, L92 quitar
- **5. Piezas de lista** (desde L100): L102 botonBorrar, L107 casillero, L114 itemTarea, L117 itemCaptura, L122 numero, L123 vacio
- **6. La luna: tu progreso del día** (desde L125): L128 progresoDelDia, L137 dibujarLuna
- **7. Pantalla HOY** (desde L148): L150 renderHoy, L174 temaHecho, L176 temasPendientes, L177 marcarTema, L184 renderFoco
- **8. Pantalla ESTUDIAR** (desde L220): L224 renderEstudiar, L237 renderCrono, L254 temaElegido, L259 alternarCrono, L280 guardarSesion
- **9. Pantalla CIERRE** (desde L300): L305 renderCierre, L323 renderCharla, L327 renderModoIA, L336 errorIA, L342 contextoDelDia, L376 enviarCharla, L406 textoCharla, L413 proponer, L429 guardarCierre, L465 rehacerCierre
- **10. Pantalla CEREBRO: tu progreso (antes era la pestaña Semana)** (desde L478): L480 barra, L489 racha, L497 renderSemana
- **10b. Pantalla CEREBRO: repaso, lo que te cuesta y documentos** (desde L534): L540 INTERVALOS, L541 MAZO, L545 estadoTarjetas, L565 despertar, L576 responderTarjeta, L581 renderCerebro, L627 rutaDocumento, L636 irAlApunte, L641 abrirDocumento, L649 mdANodos, L721 armarDocumentos
- **11. Pantalla PLAN** (desde L749): L754 renderPlan, L778 diasDeSemana, L785 renderTemas
- **12. Pantalla CARRERAS** (desde L810): L822 recordar, L825 diasHasta, L826 fechaTexto, L827 rangoTexto, L834 estadoFecha, L842 enlaceBoton, L843 chipsSueltos, L856 tablaSimple, L865 listaSimple, L869 seccion, L876 proximaFecha, L892 itemFecha, L902 itemMateria, L912 tarjetaMaterias, L930 sinTildes, L931 itemDocumento, L941 tarjetaDocumentos, L978 vistaCarrera, L1020 vistaComparar, L1044 renderChecks, L1059 marcarPendiente, L1064 agregarTareaCarrera, L1071 renderCarreras
- **13. Dibujar todo y navegar** (desde L1082): L1084 renderTodo, L1090 VISTAS, L1091 mostrarVista
- **14. Dictado por voz** (desde L1099): L1102 unir, L1104 prepararMic, L1117 alternarMic
- **15. Arranque** (desde L1127): L1129 suscribir, L1149 iniciar

## app/carreras.js (530 líneas)

- **(inicio)** (desde L1): L11 REPO, L14 FAMILIAS, L26 CARRERAS, L286 COMPARAR, L337 archivo, L338 carpeta, L339 OFICIAL_LAYGD, L340 ESTUDIANTES, L341 sitio, L343 FUENTES, L347 TIPOS, L352 DOCUMENTOS

## app/cerebro.js (368 líneas)

- **(inicio)** (desde L1): L3 CEREBRO

## app/datos.js (104 líneas)

- **(inicio)** (desde L1): L36 usar, L98 enCola

## app/estilo.css (398 líneas)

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
- L196 Práctica: simulacro, SQL y foto
- L244 Cerebro
- L262 Barras (progreso)
- L271 Plan
- L275 Línea de tiempo: un punto por semana sobre una línea vertical
- L293 Carreras
- L319 Próxima fecha, con los días que faltan
- L339 Mensaje flotante
- L350 Dos columnas en la computadora
- L369 Celular

## app/ia.js (148 líneas)

- **(inicio)** (desde L1): L11 IA, L16 QUIEN_SOS, L25 REGLAS_COACH, L38 responderCoach, L46 proponerPrioridades, L73 FORMATO, L76 corregirDesarrollo, L102 ayudaSQL, L117 REGLAS_FOTO, L127 tutorFoto, L135 ERRORES_PERMANENTES, L139 mensajeErrorIA

## app/index.html (352 líneas)

- L20 <header>
- L36 <nav> #tabs
- L47 <main>
- L49 <section> #v-hoy
- L105 <section> #v-estudiar
- L194 <section> #v-cierre
- L264 <section> #v-cerebro
- L307 <section> #v-plan
- L334 <section> #v-carreras

## app/plan.js (925 líneas)

- **(inicio)** (desde L1): L10 PLAN_SEMANAS, L27 PLAN_ETAPAS, L36 APUNTES, L98 PLAN_TEMAS, L908 temasDe, L913 semanaDe, L919 promptEstudio

## app/portada.js (68 líneas)


## app/practica.js (448 líneas)

- **1. Elegir qué practicar** (desde L9): L11 MODOS, L12 mostrarModo, L22 modoDelTema, L24 boton, L26 botonSeguro, L34 anotarRepaso
- **2. Simulacro** (desde L36): L44 simPorId, L46 contestada, L48 aNumero, L52 acerto, L59 enTexto, L66 correcta, L69 dibujarFuncion, L83 tablaDatos, L86 cuerpoPregunta, L88 renderSimulacro, L100 vistaLista, L118 vistaExamen, L176 CAUSAS, L177 vistaResultado
- **3. SQL** (desde L232): L236 cargarSQLite, L243 baseNueva, L250 TOPE, L251 correr, L265 limpiarSQL, L267 ERRORES_SQL, L282 errorSQL, L290 COLUMNAS_MINIMAS, L291 coincide, L301 ejercicioSQL, L302 sqlHechos, L304 abrirSQL, L311 verTablas, L315 listarEjercicios, L324 elegirEjercicio, L332 correrSQL, L359 tablaResultado, L363 dudaSQL
- **4. Foto de un ejercicio** (desde L374): L378 achicar, L388 elegirFoto, L400 renderFoto, L409 pedirFoto
- **5. Conectar los botones** (desde L432): L434 prepararPractica

## app/simulacros.js (172 líneas)

- **(inicio)** (desde L1): L19 SIM_TEMAS, L32 RECTAS, L35 SIM_CRITERIOS, L44 SIMULACROS
