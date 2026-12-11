# Mapa del código de Night

> Se genera solo con `node .claude/hooks/mapa.js` (lo corre el guardián antes de cada commit que toca `app/`). No lo edites a mano.

Para qué sirve: antes de cambiar algo, mirá acá en qué archivo y en qué líneas está, y abrí solo esa parte.
Los números son líneas. "L82 agregarFila" quiere decir que la función `agregarFila` empieza en la línea 82.

## app/app.js (887 líneas)

- **1. Herramientas chicas** (desde L10): L12 $, L16 el, L23 dos, L25 fechaISO, L26 aFecha, L27 sumarDias, L28 fechaLarga, L29 diaCorto, L30 hoy, L33 suma, L34 promedio, L35 minutosTexto, L43 avisar, L51 mostrarAviso, L52 ocultarAviso
- **2. El estado: lo que Night sabe ahora** (desde L54): L56 E, L57 TEMAS, L60 filasDe, L61 porCreado, L62 porOrden
- **3. Grupos de botones (elegir una opción)** (desde L64): L66 grupo, L77 elegir, L78 elegido
- **4. Guardar, cambiar y borrar (con mensajes claros)** (desde L80): L82 agregarFila, L89 cambiar, L92 quitar
- **5. Piezas de lista** (desde L100): L102 botonBorrar, L107 itemTarea, L114 itemCaptura, L119 numero, L120 vacio
- **6. La luna: tu progreso del día** (desde L122): L125 progresoDelDia, L134 dibujarLuna
- **7. Pantalla HOY** (desde L145): L147 renderHoy, L170 renderFoco
- **8. Pantalla ESTUDIAR** (desde L194): L198 renderEstudiar, L211 renderCrono, L228 temaElegido, L233 alternarCrono, L254 guardarSesion
- **9. Pantalla CIERRE** (desde L274): L279 renderCierre, L297 renderCharla, L301 renderModoIA, L310 errorIA, L316 contextoDelDia, L348 enviarCharla, L378 textoCharla, L385 proponer, L401 guardarCierre, L437 rehacerCierre
- **10. Pantalla SEMANA** (desde L450): L452 barra, L461 racha, L469 renderSemana
- **11. Pantalla PLAN** (desde L505): L507 renderPlan
- **12. Pantalla CARRERAS** (desde L522): L534 recordar, L537 diasHasta, L538 fechaTexto, L539 rangoTexto, L546 estadoFecha, L554 enlaceBoton, L555 chipsSueltos, L567 tablaSimple, L572 listaSimple, L574 itemFecha, L584 itemMateria, L594 tarjetaMaterias, L613 sinTildes, L614 itemDocumento, L624 tarjetaDocumentos, L660 vistaCarrera, L700 vistaComparar, L724 renderChecks, L739 marcarPendiente, L744 agregarTareaCarrera, L751 renderCarreras
- **13. Dibujar todo y navegar** (desde L762): L764 renderTodo, L770 VISTAS, L771 mostrarVista
- **14. Dictado por voz** (desde L779): L782 unir, L784 prepararMic, L797 alternarMic
- **15. Arranque** (desde L807): L809 suscribir, L825 iniciar

## app/carreras.js (543 líneas)

- **(inicio)** (desde L1): L11 REPO, L14 FAMILIAS, L26 CARRERAS, L285 COMPARAR, L335 archivo, L336 carpeta, L337 OFICIAL_LAYGD, L338 ESTUDIANTES, L339 sitio, L341 FUENTES, L346 TIPOS, L351 DOCUMENTOS

## app/datos.js (97 líneas)

- **(inicio)** (desde L1): L29 usar, L91 enCola

## app/estilo.css (282 líneas)

- L9 Colores y medidas que se repiten (variables)
- L33 Encabezado con la luna
- L57 Pestañas
- L71 Estructura general
- L86 Llamado a hacer el cierre (aparece de noche)
- L95 Números grandes
- L103 Botones y campos
- L126 Botones de elegir una opción (chips y escala 1-5)
- L139 Micrófono dentro de un campo de texto
- L150 Listas
- L166 Foco del día y pregunta para Claude
- L171 Cronómetro
- L177 Charla del cierre
- L188 Barras de la semana
- L197 Plan
- L208 Carreras
- L234 Mensaje flotante
- L245 Dos columnas en la computadora
- L255 Celular

## app/ia.js (85 líneas)

- **(inicio)** (desde L1): L11 IA, L16 QUIEN_SOS, L25 REGLAS_COACH, L38 responderCoach, L46 proponerPrioridades, L73 ERRORES_PERMANENTES, L76 mensajeErrorIA

## app/index.html (262 líneas)

- L20 <header>
- L36 <nav> #tabs
- L47 <main>
- L49 <section> #v-hoy
- L102 <section> #v-estudiar
- L140 <section> #v-cierre
- L203 <section> #v-semana
- L220 <section> #v-plan
- L248 <section> #v-carreras

## app/plan.js (88 líneas)

- **(inicio)** (desde L1): L9 PLAN_SEMANAS, L30 PLAN_DIAS, L76 semanaDe, L82 promptEstudio
