# Historial de Night

Lo que pasó en el proyecto, día por día. Antes estaba en `CLAUDE.md`. Se movió acá el 2026-12-11 porque `CLAUDE.md` se lee en cada mensaje y, cuanto más largo es, más uso de Claude gasta. `CLAUDE.md` guarda solo el resumen y las reglas.

Las entradas nuevas van al final, con la fecha en negrita.

- **2026-12-11:** se creó la estructura de `estudios/`. Night v0 está publicada y el plan de la semana 1 (lógica, conjuntos y Excel) empezó hoy.
- **2026-12-11:** se confirmaron en la web oficial los datos de la UNdeC:
  - el ingreso: virtual del 28/9 al 30/10/2026 (ya pasó) y presencial del 1 al 26/2/2027. La página no dice qué modalidad le toca a cada carrera: que las carreras a distancia vayan a la virtual es una suposición, por confirmar;
  - los dos planes de estudio;
  - el aviso de cupos completos;
  - los cuadernillos: se leyeron Matemática y Lógica, y el temario está en `estudios/UNdeC/ingreso/material/`.
- **2026-12-11: la persona no puede viajar a Chilecito en febrero** para cursar un ingreso presencial. Solo le sirven ingresos virtuales o cercanos. Falta que la UNdeC confirme qué ingreso corresponde a sus carreras a distancia.
- **2026-12-11:** se confirmó la LAyGD en el sitio de la carrera:
  - es de la UNSL y a distancia, con actividades sincrónicas obligatorias;
  - preinscripción en el SIU Guaraní desde el 2/11/2026, con cierre por confirmar;
  - ingreso virtual del 10/2 al 15/3/2027;
  - documentación del 6 al 30/4/2027, en persona o por correo postal;
  - clases desde el 22/3/2027;
  - el plan (30 materias, muy estadístico) quedó en `estudios/LAyGD/carrera/`;
  - el temario del cuadernillo de Matemática (funciones, ecuaciones, proporcionalidad y sistemas) quedó en `estudios/LAyGD/ingreso/material/`.
- **2026-12-11:** el plan pasó a tener 15 semanas, hasta el 21/3/2027. Las semanas 5 a 8 son del cuadernillo de la LAyGD, la 9 es un simulacro, de la 10 a la 14 va el curso de ingreso y la 15 es de transición. `QUIEN_SOS` ya nombra la UNSL y la UNdeC. Night se republicó.
- **Ojo:** el módulo de "Lógica" del ingreso UNdeC es resolución de problemas, no lógica proposicional. La lógica proposicional de la semana 1 sigue igual, porque es la base de SQL.
- **2026-12-11:** se revisó el sitio de estudiantes de la LAyGD. **No es oficial** y parte del texto está hecho con IA. Lo que aportó:
  - el estilo del examen del ingreso: cuestionarios del aula virtual y un "problema a desarrollar" con datos y pronóstico. En la Unidad 2 pesan mucho las ecuaciones equivalentes y pasar enunciados a ecuación;
  - los programas 2025 de las 6 materias de 1.er año. **La Unidad 1 de Introducción al Álgebra es lógica proposicional**: confirma la semana 1 de Night. Elementos de Programación es Python desde cero, en el 2.º cuatrimestre. Introducción al AyGD es estadística descriptiva;
  - exámenes virtuales con cámara, micrófono y pantalla compartida, y mucho trabajo en grupo;
  - la ficha está en `estudios/LAyGD/ingreso/material/2026-12-11_sitio-estudiantes-laygd-2026.md` y una práctica de 13 preguntas en `estudios/LAyGD/ingreso/practica/`.
  - No se guardan en el repo: el link del grupo de WhatsApp, nombres, ni los libros completos con derechos de autor que hay en su Drive.
- **2026-12-11:** se leyeron los programas 2025 de 1.º a 3.er año de la LAyGD. Ahora `estudios/LAyGD/carrera/plan-de-estudios.md` dice de qué trata cada materia:
  - 13 de las 30 materias son de estadística;
  - **sí hay SQL**: Laboratorio de Datos, en 2.º año. Antes decíamos que no había;
  - 4.º y 5.º año están sin programa (solo por el nombre).
  - La comparación de las tres carreras, por familia y con lo que se repite, está en `estudios/comun/mapa-de-materias.md`.

- **2026-12-11:** Night tiene una pestaña nueva, **Carreras**, para ver todo desde el celular, el trabajo o la laptop. La persona había pedido un localhost; se le explicó que solo andaría en una computadora, y que Night ya es privada y abre en cualquier dispositivo.
  - Tiene tres vistas: LAyGD, UNdeC (con Ciencia de Datos y Desarrollo Web) y Comparar. Muestra fechas con días que faltan, "Qué tenés que hacer", el ingreso, las materias y los contactos.
  - Los datos están en `app/carreras.js`. **Si cambia una fecha o un dato de una carrera, hay que actualizarlo ahí también** y republicar.
  - Lo que se marca se guarda en la tabla `carreras` de la base de Night. No cambies los `id` de los pendientes: perderías lo marcado.

- **2026-12-11:** la persona contó que hizo la preinscripción en la UNSL y en la UNdeC. Se le explicó qué falta saber. **No guardar en el repo** el DNI, el número de trámite ni el formulario: solo "hecha" y la fecha.

- **2026-12-11:** respuestas de la persona sobre la preinscripción:
  - **LAyGD:** formulario guardado en PDF, revisa el mail que puso y terminó el secundario en 2024.
  - **UNdeC:** se preinscribió el 4/9/2026 (aprox.) en **Ciencia de Datos y Desarrollo Web**. Ya tiene acceso al campus. No hizo el ingreso virtual: **le toca el de febrero**. No había hecho el paso 2: lo hace el 2026-12-12.
  - La carpeta `tec-analisis-bases-de-datos/` pasó a llamarse `tec-ciencia-de-datos/`.

- **2026-12-11:** la persona preguntó si se habían abierto todos los archivos del sitio de estudiantes y pidió un acceso fácil a todo.
  - Se recorrió todo de nuevo: páginas, los 5 sub-sitios y cada carpeta de Drive. Aparecieron los **exámenes del ingreso 2024 y 2025** (modelos, exámenes y TPE resueltos por estudiantes) y el material 2026 de Introducción al Álgebra, Cálculo I y CTS.
  - **La Unidad 1 de Introducción al Álgebra (Lógica y razonamiento deductivo) tiene teoría y guía de práctica de la cátedra**: sirve para la semana 1.
  - Night tiene una tarjeta **Documentos** en Carreras, con buscador sin tildes y por varias palabras: 135 documentos de la LAyGD en 13 grupos y 18 de la UNdeC. Los datos están en `DOCUMENTOS`, en `app/carreras.js`.
  - Cada grupo dice si es oficial o del sitio de estudiantes.
  - **No se listan** los libros con derechos de autor (carpetas Bibliografía y CONAMAT, Stewart, Sullivan, Spiegel, Anton), el grupo de WhatsApp, ni un prompt con el nombre de una persona.
  - Los videos no se pueden ver desde acá: solo se sabe su título.

- **2026-12-11:** la persona quiere un "proyecto gigantesco" con plugins, agentes y conectores. Se armó `docs/hoja-de-ruta.md`, en 3 fases y con la regla de que construir nunca reemplaza horas de estudio. Se verificó que Night puede declarar `mcp` (usar conectores), `tts`, `assets`, `downloads`, `desktop` y `room`. Se le mostraron tres plugins de la comunidad: Study Desk, Ágora Learning y learning-framework. Falta que elija por dónde empezar.

- **2026-12-11:** la persona pidió buscar en internet habilidades y plugins. Se revisaron el catálogo oficial de Anthropic y proyectos de la comunidad (claude-tutor, tutor-skills, claude-learn, socratic y otros): ninguno de la comunidad se instaló, porque guardan el progreso fuera del repositorio, bloquean la escritura de archivos o están en inglés. Se tomaron sus ideas y se armaron:
  - 7 habilidades propias en español, 3 agentes, el gancho de inicio con la agenda del día y el guardián de privacidad;
  - el mazo de repaso, con 10 tarjetas de Lógica I que aparecen desde el 2026-12-12;
  - la consola de SQL, con 20 ejercicios para las semanas 3 a 5;
  - 3 plugins oficiales en `.claude/settings.json`: claude-md-management, playground y skill-creator. Se confirmó que se instalan solos en las sesiones en la nube.
  Todo está explicado en `docs/skills-y-plugins.md`.

- **2026-12-11:** la persona preguntó por OmniRoute y Ponytail.
  - **Ponytail** se sumó, fijado en la versión 5.3.3 y apagado por defecto (`PONYTAIL_DEFAULT_MODE=off`). Prendido, mete en cada sesión una instrucción de "programador perezoso" que choca con el tono del tutor. Falta confirmar que el apagado por defecto funcione en la nube.
  - **OmniRoute no se sumó.** Es un servidor que manda los pedidos a otros modelos de IA. No anda en las sesiones en la nube, Night no lo necesita, y sacaría los datos de estudio hacia otras empresas. Además, algunas de sus funciones pueden ir contra los términos de los proveedores.

- **2026-12-11:** la persona pidió gastar menos uso de Claude, para que su único límite sea la ventana de 5 horas. Se le explicó que también hay un tope semanal, y que el chat, Claude Code y Night usan el mismo uso.
  - `CLAUDE.md` bajó de unos 16 000 a unos 11 000 caracteres: el historial pasó a este archivo.
  - Se sumó a `CLAUDE.md` la sección "Cuidar el uso de Claude", con reglas para que Claude gaste menos.

- **2026-12-11:** la persona pidió una memoria para que Claude no tenga que releer todo (mencionó Graphify, Obsidian o un "cerebro" propio).
  - Se evaluaron Graphify y claude-mem: no conviene instalarlos ahora (ver `docs/skills-y-plugins.md`).
  - Se armó una memoria por capas sin instalar nada:
    - `docs/mapa-del-codigo.md`, que se rehace solo en cada commit que toca `app/`;
    - `docs/proximo-paso.md`, que el gancho de inicio muestra al empezar cada sesión.
  - El "cerebro" en una app quedó en la hoja de ruta como la pestaña "Cerebro" de Night.
  - Se sumó `.gitignore` con `.obsidian/`, por si la persona abre el repositorio con Obsidian.

- **2026-12-11:** empezó el rediseño visual de Night. La persona eligió "la misma noche, mejor" y que ande igual en el celular y en la computadora (no dijo qué pantalla le molesta más). Se le propusieron 4 pasos: la base, Hoy, Plan y Carreras. Quedó hecha **la base**:
  - encabezado, pestañas, avisos y tarjetas comparten el ancho (`--ancho`) y quedan alineados;
  - desde 1000 px, dos columnas de hasta 1120 px (clases `dos` y `ancho`); Comparar sigue en una columna;
  - la luna es más grande, se ve aunque esté vacía y muestra el porcentaje del día;
  - las pestañas tienen ícono (en el celular, arriba del nombre; entran en 360 px);
  - en Carreras, Contacto pasó arriba de Documentos y Materias.
  Se probó en 390, 700 y 1280 px: sin errores y sin desplazamiento hacia los costados. `/ponytail-review` no estaba cargado en la sesión. Se republicó Night el mismo día (versión 1797027067-0441).

- **2026-12-11:** rediseño, paso 2 de 4: **Hoy**. La tarjeta del tema del día pasó arriba de todo, con más presencia (título más grande y un brillo de luna) y un botón "Ir a estudiar". En la computadora, Prioridades y Captura van de a dos. Además, las pestañas se achican entre 601 y 800 px, para que entren las 6 con Night al lado del chat. Se probó en 9 anchos, de 360 a 1280 px. Se republicó Night el mismo día (versión 1797034404-e894).

- **2026-12-12:** rediseño, paso 3 de 4: **Plan**. La tabla de 15 semanas pasó a ser una línea de tiempo agrupada en 5 etapas (`PLAN_ETAPAS`, nuevo en `app/plan.js`). La semana actual viene abierta; las demás muestran su tema en una línea y se abren al tocarlas. "Semana 1, día por día" usa el mismo formato, con el día de hoy abierto. En la computadora, la línea de tiempo va a la izquierda y los días y las reglas a la derecha. El Plan se redibuja una vez por día, así no se cierra lo que abriste. Alto en el celular: de unos 5000 a unos 2700 px. Se republicó Night el mismo día (versión 1797054748-87cb).

- **2026-12-12:** rediseño, paso 4 de 4: **Carreras**. Arriba de cada carrera, la próxima fecha con los días que faltan (`proximaFecha`, en `app/app.js`). Ingreso, Documentos, Materias y Contacto quedan cerrados hasta abrirlos (`seccion`), y lo abierto sigue abierto aunque cambies de carrera o de tecnicatura. El botón "Documentos" abre la sección. Contacto volvió al final. Alto en el celular: de unos 7900 a unos 3300 px. Con esto terminó el rediseño en 4 pasos. Se republicó Night el mismo día (versión 1797055066-55f5).

- **2026-12-12:** la persona pidió "el paso 5". Como el rediseño tenía 4, se tomó el detalle pendiente: en Cierre, en la computadora, los pasos 1 y 2 van apilados a la izquierda y los pasos 3 y 4 a la derecha (clase `col`), sin espacios vacíos. En el celular no cambia nada. La pestaña "Cerebro" queda para cuando la persona diga que arranque. Se republicó Night el mismo día (versión 1797055202-cb62).

- **2026-12-12:** la persona pidió que lo que no hace un día no se pierda ("hoy me toca Lógica II, pero ayer no hice Lógica I"). Eligió:
  - la pestaña Plan pasa a llamarse **Temas**: arriba, "Tus temas", con un casillero por día del plan ("Te quedó pendiente", "Hoy", "Lo que viene" y "Hechos"); abajo, la línea de tiempo;
  - en Hoy, **lo más viejo primero**: la tarjeta principal muestra el tema pendiente más viejo, avisa cuántos hay atrasados y qué tocaba hoy, y tiene el botón "Ya lo hice";
  - lo marcado se guarda en la tabla nueva `temas` de la base de Night (una fila por día, con id = la fecha);
  - el coach del cierre recibe los temas atrasados y propone el más viejo como prioridad.
  Falta: los temas día por día existen solo para la semana 1 (`PLAN_DIAS`). También eligió que Semana pase a estar dentro de Cerebro, y Cerebro con tarjetas, apuntes, lo que le cuesta y su progreso.

- **2026-12-12:** pestaña **Cerebro** (reemplaza a Semana; `#semana` lleva a Cerebro). Tiene:
  - **Tus tarjetas de hoy**: una por vez, primero la pregunta, después "Ver respuesta" y Bien, Dudé o Mal. Las respuestas van a la tabla nueva `repasos` con `sync: false`; Night las suma al mazo con las mismas reglas que `repaso.py`. Claude las pasa al repositorio en el paso 0 de `/repaso` y las marca `sync: true` después de republicar;
  - **Lo que te cuesta** (las 6 tarjetas con más Mal o Dudé) y **Tus tarjetas, por caja**;
  - **Tus documentos**: los 14 `.md` de `estudios/` (sin los `registro.md`), con buscador sin tildes; cada uno se abre ahí y los links entre documentos funcionan;
  - **Tu progreso**: lo que era Semana, más "temas del plan hechos".
  Los datos salen de `app/cerebro.js`, que arma `.claude/hooks/cerebro.js`; el guardián lo rehace en cada commit que toca `estudios/`. Ahora `app/` tiene 8 archivos. Se arregló de paso que las tablas en el celular no mostraban el nombre de cada columna. Se probó en 9 anchos, de 360 a 1280 px, sin errores. Temas y Cerebro se republicaron juntos el mismo día (versión 1797056608-dd41, con 8 archivos).

- **2026-12-12:** la persona pidió "cargá los datos de la semana 2". Se sumaron a `PLAN_DIAS` los 7 días del 18 al 24/12 (sin tocar la semana 1): Modelado I (entidades y qué representa una fila), Modelado II (claves primarias y foráneas), repaso Feynman liviano el domingo 20, Excel III (`BUSCARX`, presentada como la clave foránea de Excel), Modelado III (relaciones 1 a 1, 1 a muchos y muchos a muchos, con diagrama entidad-relación), Excel IV (`SUMAR.SI.CONJUNTO` y `CONTAR.SI.CONJUNTO`, con el puente a `GROUP BY`) y, en Nochebuena, un día liviano para pasar en limpio el diseño y compararlo con la base de práctica de SQL que se usa en la semana 3. Se comprobó con Node que los 14 días cargan y caen en su semana. Se republicó solo `plan.js` (los otros 7 archivos eran idénticos; versión 1797057068-35c7).

- **2026-12-12:** la persona pidió cargar la semana 3, "así ya termina el año subido". Se sumaron a `PLAN_DIAS` los 7 días del 25 al 31/12, con los niveles 1 y 2 de `estudios/sql/ejercicios.md`: Navidad liviana (qué es SQL y qué representa una fila en cada tabla de la base de práctica), `SELECT`, `FROM` y `ORDER BY` (ejercicios 1 a 3), repaso Feynman el domingo 27, `WHERE`, `AND` y `OR` (ejercicios 4 a 6, conectados con las tablas de verdad de la semana 1), `NOT`, `LIMIT` y `LIKE` (ejercicios 7 a 9), 5 preguntas propias traducidas a SQL y, el 31, el cierre del año (tarjetas, progreso y 10 preguntas mezcladas). Se comprobó con Node que hay un día para cada fecha del 11 al 31/12, y con la base de práctica que el ejercicio 6 da 5 materias con paréntesis y 11 sin ellos. Se republicó solo `plan.js` (versión 1797057533-ff4f).

- **2026-12-12:** la persona pidió los apuntes y las tarjetas de las semanas 1 a 3, y que todo vaya a su Google Calendar. Se hizo:
  - **6 apuntes** en `estudios/comun/apuntes/` (lógica, conjuntos, Excel básico, modelado de datos, BUSCARX y SUMAR.SI.CONJUNTO, y SQL I). Son de elaboración propia, con el formato de Night y links a material público para leer más (Lógica para Computación de la UNSL, UNQ, UNRC, Universidad de la República, UOC y la ayuda de Microsoft). Las consultas de SQL se probaron en la base de práctica. El de lógica trae al final la tabla del ejercicio del 12/12, para comprobarla después de hacerla;
  - **50 tarjetas** nuevas (60 en total), cada una con el campo `dia`: duermen hasta que la persona marca ese tema en Temas y aparecen al día siguiente. `repaso.py` ganó `agregar --dia` y `hoy --hechos`; Night (Cerebro) hace lo mismo con la tabla `temas` y avisa cuántas esperan;
  - **"Leer el apunte"** en Hoy: cada día de `PLAN_DIAS` tiene `apunte` (constante `APUNTES` en `app/plan.js`) y el botón lo abre en Cerebro;
  - **Google Calendar:** 40 eventos (fechas clave de la UNdeC y la LAyGD con avisos una semana y un día antes, el trámite de la UNdeC hoy a las 10, los 20 días del plan del 12 al 31/12 sin avisos y las semanas 4 a 15 como franjas);
  - se corrigió la nota de "Herramientas del entorno virtual 2027" en Carreras: trata del campus virtual, no de Excel.
  Se probó en 360 y 1280 px, sin errores. Se republicó Night (versión 1797058982-bb82).

- **2026-12-12:** el agente corrector revisó los 6 apuntes: cuentas, consultas y formato bien, y 8 errores, todos corregidos (detalle en `estudios/comun/registro.md`). `repaso.py` ganó el comando `editar` (corrige una tarjeta sin perder su caja) y se arreglaron 2 tarjetas. Se armó `estudios/comun/apuntes-a-buscar.md`, la lista de temas para que la persona busque apuntes de universidades, que Claude usa de referencia para escribir los suyos. Se permitió `thesqlbooklet.com` en el entorno "night": es una referencia de SQL en español (en SQL Server) que sirve para todo el SQL del plan. Se republicó Night (versión 1797059718-9e86).

- **2026-12-12:** apunte de SQL II (`estudios/comun/apuntes/2027-01-01_sql-group-by-having.md`): COUNT, SUM, AVG, MIN, MAX, GROUP BY y HAVING, con las fichas 07 y 08 de The SQL Booklet como base y una tabla de diferencias entre SQL Server y SQLite. Las consultas se probaron en la base de práctica. Sus tarjetas se cargan con los días de la semana 4. Se republicó Night (versión 1797059987-8926).

- **2026-12-12:** se revisó la biblioteca de El Tío Tech (se permitió `eltiotech.com` en el entorno "night"). Sirve su base de datos de ejemplo 04 (239 ventas) para las tablas dinámicas y el `GROUP BY` de la semana 4; no se sube al repositorio. Sus libros en PDF no se usan como fuente.

- **2026-12-12:** la persona pasó un curso en video (7 cursos de una plataforma paga, por lo que parece revendidos). Se comparó la lista de módulos con el plan: no agrega temas para el ingreso ni para el 1.er cuatrimestre. No se usa como fuente ni se guarda el link.

- **2026-12-12:** se revisó una biblioteca de programación en Drive (92 carpetas). Lo único abierto y útil para el plan son los módulos de bases de datos de la UOC, que se anotaron con su repositorio oficial en `apuntes-a-buscar.md`. El resto son libros comerciales o temas fuera del plan; el link no se guarda.

- **2026-12-12:** se revisaron un curso de Data Science de Coderhouse, un curso de front-end revendido y un .zip sobre inyección SQL. Lo útil: cuatro sitios gratis para practicar SQL en el navegador (anotados en `apuntes-a-buscar.md`) y el programa del curso de Data Science como hoja de ruta para la Tecnicatura en Ciencia de Datos.

- **2026-12-12:** se revisaron las carpetas Python y PostgreSQL de la biblioteca de programación. Se anotaron para más adelante "Python para todos" (es.py4e.com), el tutorial oficial de Python en español y un libro abierto de PostgreSQL. Nada entra antes del ingreso.

- **2026-12-12:** la semana 7 suma "SQL: crear tablas y modificar datos" (`CREATE TABLE`, `INSERT`, `UPDATE` y `DELETE`), el hueco que apareció al comparar el plan con los cursos de SQL. Se cambió en `app/plan.js`, `docs/plan-2027.md`, `apuntes-a-buscar.md` y el evento de la semana 7 del calendario.

- **2026-12-12:** se revisó el Repositorio Digital de la UNC (se permitió `rdu.unc.edu.ar` en el entorno "night"). Se anotó en `apuntes-a-buscar.md` la Guía de Probabilidad y Estadística 2026 de la FCEFyN para las semanas 5 a 7 (sus unidades 1 y 2), 4 informes de prácticas docentes sobre funciones y ecuaciones como apoyo, y un libro abierto de álgebra lineal para más adelante. La DLMF del NIST se descartó: es de nivel de posgrado.

- **2026-12-12:** se revisaron los Libros de Cátedra de SEDICI (UNLP), con `sedici.unlp.edu.ar` permitido en el entorno "night" y leídos por OAI. Se anotaron en `apuntes-a-buscar.md` tres libros de matemática con el nivel del ingreso (funciones, inecuaciones, ecuaciones y sistemas), uno de probabilidad con resoluciones y, para el 1.er cuatrimestre, libros de lógica, álgebra y análisis.

- **2026-12-12:** la persona pasó 5 links de la LAyGD. Ya estaban todos en Night desde el 11/12, salvo la página oficial del plan (planesestudio.unsl.edu.ar), que no se puede leer desde acá porque solo anda por http.

- **2026-12-12:** empezaron los apuntes del cuadernillo 2027 de la LAyGD: "Funciones y modelos" (1.1) y "Modelos lineales" (1.2), en `estudios/LAyGD/ingreso/apuntes/`, para la semana 5. Tienen ejemplos propios, los pasos en Excel y GeoGebra, y los videos que recomienda el libro. Las tarjetas se crean cuando se cargue la semana 5.

- **2026-12-12:** apunte "Modelos exponenciales" (sección 1.3 del cuadernillo), para la semana 6. El corrector revisó los apuntes 1.1 y 1.2.

- **2026-12-12:** quedaron terminados los apuntes del cuadernillo 2027 de la LAyGD: cuadráticos (1.4), oferta, demanda y utilidad (1.5) e inecuaciones, en `estudios/LAyGD/ingreso/apuntes/`; y del enunciado a la ecuación, ecuaciones, proporcionalidad y sistemas, en `estudios/comun/apuntes/`, porque también sirven para el ingreso de la UNdeC. Son 10 apuntes propios, con ejemplos inventados y los pasos en Excel y GeoGebra; los números se comprobaron con un programa. Las tarjetas se crean cuando se carguen las semanas 5 a 8.

- **2026-12-12:** el corrector revisó los 8 apuntes nuevos del cuadernillo: 4 errores (la parábola por 3 puntos, el equilibrio igual a la utilidad máxima, un dato del examen sin fuente y una pregunta ya resuelta) y varias mejoras, todo arreglado. Se hizo una revisión completa de Night: está en `docs/revision-2026-12-12.md`, para decidir con la persona qué se arregla.

- **2026-12-12:** se cargó la semana 4 (días del 1 al 7/1, apuntes de tablas dinámicas con la base de ventas de El Tío Tech y de GeoGebra, 21 tarjetas y 7 eventos en el calendario). Se arreglaron los puntos 1 a 6, 9, 11, 15 y 19 de la revisión: fichas al día, README nuevo, la línea de tiempo muestra los días de cada semana, Carreras → Documentos lleva a Cerebro, un solo índice de apuntes, los pendientes de la persona solo en Night, los apuntes sin "Estado", y `CLAUDE.md` pasó de 14.500 a 5.500 letras (lo de los sitios que se pueden leer fue a `docs/accesos.md`).

- **2026-12-12:** se instaló Ponytail 5.3.3 para este proyecto (se carga en la sesión siguiente, apagado por defecto). En `docs/skills-y-plugins.md` quedó qué mide cada comando (`/ponytail-gain`, `/ponytail-audit`, `/ponytail-debt`) y dónde guarda el registro de costos. Se republicó Night.

- **2026-12-12:** primera copia de los datos de Night en el Drive de la persona (`night-copia-2026-12-12.json`); cómo repetirla, en `docs/accesos.md`. La documentación de la UNdeC quedó para el lunes 14/12, con aviso en el calendario.

- **2026-12-24:** se sumó `app/portada.js`: Night puede abrirse dentro de la app 2027 y le avisa qué toca hoy (tema, atrasados, prioridades, tarjetas y progreso). Además, Night pasa sola al día nuevo aunque quede abierta a medianoche. Night republicada: versión 1798095524-781b.

- **2026-12-24:** se cargó la semana 5 (días del 8 al 14/1, apuntes de SQL III con JOIN y NULL y de Estadística I, 27 tarjetas y 7 eventos en el calendario). Las consultas y las cuentas se comprobaron con la base de práctica. Night republicada: versión 1798095966-4dec.
- **2026-12-24:** `app/portada.js` avisa también si ya se estudió, si está hecho el cierre y cuántas prioridades faltan, para la agenda del día de la app 2027. Night republicada: versión 1798096506-73a9.
- **2026-12-24:** se cargó la semana 6 (días del 15 al 21/1, apuntes de Normalización y de Estadística descriptiva II, 28 tarjetas y 7 eventos en el calendario). Las cuentas y las consultas se comprobaron con un programa. Night republicada: versión 1798096789-8652.
- **2026-12-24:** el plan se rehízo entero y arranca de cero el lunes 28/12/2026: 12 semanas y 124 temas, dos por día (unas 3 horas). Se escribieron 32 apuntes nuevos con sus fuentes (números, resolución de problemas, SQL IV a VI, probabilidad y las materias del 1.er cuatrimestre de las tres carreras) y 153 tarjetas. Los temas pasaron a guardarse por id y no por fecha, y las tablas de los apuntes ahora muestran links y negritas. Las cuentas, las consultas y los programas de los apuntes se comprobaron. Night republicada: versión 1798098334-b4b4.
- **2026-12-24:** Estudiar suma tres herramientas: tres simulacros del ingreso con reloj, corrección y análisis de errores; los 20 ejercicios de SQL y práctica libre sobre SQLite, corregidos comparando resultados; y foto de un ejercicio con pistas de a una. Las tablas nuevas son `simulacros` y `sql`. Las cuentas de los simulacros se comprueban con `.claude/hooks/probar-simulacros.js`. Night republicada: versión 1798099284-85e7.
- **2026-12-24:** al entregar un simulacro, sus minutos se suman solos al estudio del día (tema Ingreso, hasta 30 minutos más que el examen), salvo que el cronómetro esté andando. Night republicada: versión 1798099405-7238.
