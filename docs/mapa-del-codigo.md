# Mapa del código de Night

> Se genera solo con `node .claude/hooks/mapa.js` (lo corre el guardián antes de cada commit que toca `app/`). No lo edites a mano.

Para qué sirve: antes de cambiar algo, mirá acá en qué archivo y en qué líneas está, y abrí solo esa parte.
Los números son líneas. "L82 agregarFila" quiere decir que la función `agregarFila` empieza en la línea 82.

## app/app.js (1212 líneas)

- **1. Herramientas chicas** (desde L10): L12 $, L16 el, L23 dos, L25 fechaISO, L26 aFecha, L27 sumarDias, L28 fechaLarga, L29 diaCorto, L30 hoy, L33 suma, L34 promedio, L35 minutosTexto, L43 avisar, L51 mostrarAviso, L52 ocultarAviso
- **2. El estado: lo que Night sabe ahora** (desde L54): L56 E, L57 TEMAS, L60 filasDe, L61 porCreado, L62 porOrden
- **3. Grupos de botones (elegir una opción)** (desde L64): L66 grupo, L77 elegir, L78 elegido
- **4. Guardar, cambiar y borrar (con mensajes claros)** (desde L80): L82 agregarFila, L89 cambiar, L92 quitar
- **5. Piezas de lista** (desde L100): L102 botonBorrar, L107 casillero, L114 itemTarea, L117 itemCaptura, L122 numero, L123 vacio
- **6. La luna: tu progreso del día** (desde L125): L128 progresoDelDia, L137 dibujarLuna
- **7. Pantalla HOY** (desde L148): L150 renderHoy, L174 temaHecho, L176 temasPendientes, L177 marcarTema, L184 renderFoco
- **8. Pantalla ESTUDIAR** (desde L219): L223 renderEstudiar, L236 renderCrono, L253 temaElegido, L258 alternarCrono, L279 guardarSesion
- **9. Pantalla CIERRE** (desde L299): L304 renderCierre, L322 renderCharla, L326 renderModoIA, L335 errorIA, L341 contextoDelDia, L375 enviarCharla, L405 textoCharla, L412 proponer, L428 guardarCierre, L464 rehacerCierre
- **10. Pantalla CEREBRO: tu progreso (antes era la pestaña Semana)** (desde L477): L479 barra, L488 racha, L496 renderSemana
- **10b. Pantalla CEREBRO: repaso, lo que te cuesta y documentos** (desde L533): L539 INTERVALOS, L540 MAZO, L544 estadoTarjetas, L564 despertar, L575 responderTarjeta, L580 renderCerebro, L626 rutaDocumento, L635 abrirDocumento, L643 mdANodos, L715 armarDocumentos
- **11. Pantalla PLAN** (desde L743): L748 renderPlan, L772 diasDeSemana, L779 renderTemas
- **12. Pantalla CARRERAS** (desde L804): L816 recordar, L819 diasHasta, L820 fechaTexto, L821 rangoTexto, L828 estadoFecha, L836 enlaceBoton, L837 chipsSueltos, L850 tablaSimple, L859 listaSimple, L863 seccion, L870 proximaFecha, L886 itemFecha, L896 itemMateria, L906 tarjetaMaterias, L924 sinTildes, L925 itemDocumento, L935 tarjetaDocumentos, L972 vistaCarrera, L1014 vistaComparar, L1038 renderChecks, L1053 marcarPendiente, L1058 agregarTareaCarrera, L1065 renderCarreras
- **13. Dibujar todo y navegar** (desde L1076): L1078 renderTodo, L1084 VISTAS, L1085 mostrarVista
- **14. Dictado por voz** (desde L1093): L1096 unir, L1098 prepararMic, L1111 alternarMic
- **15. Arranque** (desde L1121): L1123 suscribir, L1141 iniciar

## app/carreras.js (530 líneas)

- **(inicio)** (desde L1): L11 REPO, L14 FAMILIAS, L26 CARRERAS, L286 COMPARAR, L337 archivo, L338 carpeta, L339 OFICIAL_LAYGD, L340 ESTUDIANTES, L341 sitio, L343 FUENTES, L347 TIPOS, L352 DOCUMENTOS

## app/cerebro.js (367 líneas)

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

## app/plan.js (925 líneas)

- **(inicio)** (desde L1): L10 PLAN_SEMANAS, L27 PLAN_ETAPAS, L36 APUNTES, L98 PLAN_TEMAS, L908 temasDe, L913 semanaDe, L919 promptEstudio

## app/portada.js (68 líneas)

