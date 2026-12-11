# Memoria de trabajo de Night

Claude lee este archivo al empezar cada sesión en este repositorio. Es la memoria del proyecto: mantenela al día al terminar cada tarea.

## Con quién trabajás

- Una persona que se prepara para estudiar en 2027 **varias carreras** y rendir **más de un ingreso**. Empieza desde cero en programación. Su meta: que 2027 sea su año más productivo y llegar a especialista en bases de datos.
- Hablale en **español rioplatense (vos)**, claro y sin tecnicismos sin explicar. No asumas su género: usá formas neutras.
- Reglas de aprendizaje:
  - Nada entra sin que lo entienda.
  - Primero las pistas, la solución al final.
  - Usar la técnica Feynman y el repaso espaciado.
  - Si algo se atrasa, no se negocian SQL ni estadística.

## Carreras e ingresos

El tablero completo está en `estudios/README.md`.

| Carpeta | Qué es | Estado |
|---|---|---|
| `estudios/LAyGD/` | Licenciatura en Análisis y Gestión de Datos, **Universidad Nacional de San Luis (UNSL)**, a distancia. Sitio oficial: https://sites.google.com/view/laygd/. Sitio de estudiantes (no oficial): https://sites.google.com/view/laygd-unsl-2026/inicio | Confirmado el 2026-12-11. **Ingreso virtual del 10/2 al 15/3/2027**, obligatorio y eliminatorio, con Excel y GeoGebra. Es el "ingreso de febrero" |
| `estudios/UNdeC/` | Universidad Nacional de Chilecito: Tecnicaturas Universitarias en Desarrollo Web (Plan 013/24) y en Ciencia de Datos (Plan 014/24), las dos a distancia | Preinscripción hecha el 4/9/2026 (aprox.) en las dos, con acceso al campus. **Le toca el ingreso de febrero (1 al 26/2/2027)**; falta saber si es virtual para las carreras a distancia. **No mandó la documentación (paso 2): la manda el 2026-12-12** |
| `estudios/comun/` | Temas que sirven para más de una carrera o ingreso | Lista de temas compartidos, sin apuntes todavía |

## Mapa del repositorio

- `app/`: Night, la app de productividad y estudio. Está publicada como artifact de Claude:
  - slug `800f8b98-52a6-4bed-aa08-87187962c089`
  - https://claude.ai/artifact/GpBZWsUukribm1ruHxLtik
  - capacidades declaradas: db, user, sample, dictation y ui
  - para republicarla, usá publish_files con los 7 archivos de `app/` (desde el 2026-12-11 está `carreras.js`)
- `docs/plan-2027.md`: la estrategia y el calendario de diciembre a febrero.
- `docs/hoja-de-ruta.md`: lo que se puede sumar a Night en tres fases, más las habilidades, los agentes, el plugin propio y los conectores. Leelo antes de proponer funciones nuevas.
- `docs/diario/`: un diario por semana que explica lo que se construyó.
- `estudios/`: todo el material de estudio, con una carpeta por institución o carrera, más `comun/`.
- `estudios/repaso/tarjetas.json`: las tarjetas de repaso espaciado. Se manejan solo con `.claude/skills/repaso/repaso.py`, y después de cada repaso hay que hacer commit y push.
- `estudios/sql/`: la base de práctica de SQL (`datos.sql`, con datos reales de las carreras y sesiones inventadas) y 20 ejercicios.
- `.claude/`: las habilidades (`skills/`: material, apunte, tutor, feynman, repaso, sql y simulacro), los agentes (`agents/`: corrector, verificador y bibliotecario), el gancho de inicio (`hooks/`) y `settings.json`, con 3 plugins oficiales y Ponytail. Cómo se usan: `docs/skills-y-plugins.md`.
- Ponytail (versión fija 5.3.3) está **apagado por defecto** para que no cambie el tono de las sesiones de estudio. Usá su habilidad cuando programes en `app/`, y antes de republicar Night pasá `/ponytail-review`.
- `.githooks/pre-commit`: el guardián de privacidad. Frena PDFs, mails personales, DNI, CUIL y links de WhatsApp. Lo activa el gancho de inicio. Si un mail institucional nuevo es de Gmail, sumalo a `.githooks/mails-permitidos.txt`.
- Rama de trabajo: `claude/wonderful-curie-mfzlml`, que también es la rama por defecto en GitHub.

## Protocolo: cuando llega material

1. **Ubicarlo.** ¿De qué carrera o ingreso es? Si no está claro, hacé una pregunta corta.
2. **Guardar el original** en `<carpeta>/ingreso/material/`, o en la materia que corresponda. Usá el nombre `AAAA-MM-DD_tema-corto.ext`. El texto pegado va como `.md`; de un link, anotá la URL y la fecha en la ficha.
   - **El repositorio es PÚBLICO.** Mientras lo sea, no subas PDFs ni material con derechos de autor, ni datos personales (DNI, notas, mails, legajos). Guardá solo el link y tu propio resumen, y avisale a la persona.
3. **Preparar el estudio** en `apuntes/`. Cada tema va en un `.md` con:
   - encabezado: carrera o carreras, fuente, fecha y estado (pendiente, estudiado o repasado);
   - un resumen en palabras simples y los conceptos clave;
   - un ejemplo;
   - 5 preguntas de práctica, con las respuestas al final del archivo.
4. **Ejercicios y simulacros** en `practica/`.
5. **Temas que se repiten.** Si un tema aparece en más de una carrera (matemática, lógica, comprensión de textos, vida universitaria), el apunte va a `estudios/comun/apuntes/` y cada carrera lo enlaza. Lo que se repite se estudia una sola vez.
6. **Actualizar la ficha** (`README.md`) de la carpeta: índice del material, fechas clave, temas y pendientes.
7. **Anotar en `registro.md`** de la carpeta qué llegó, cuándo y qué se hizo.
8. **Actualizar el plan** si cambia una fecha o un tema: `estudios/README.md` y, si corresponde, `app/plan.js`, `app/carreras.js` (fechas, pendientes, materias y documentos de la pestaña Carreras) y `docs/plan-2027.md`. Si llega un link nuevo útil (un PDF, una carpeta, una página), sumalo también a `DOCUMENTOS` en `app/carreras.js`. Si cambia `app/`, hay que republicar el artifact.
9. **Commit** con mensaje en español y **push** a la rama de trabajo. Lo que no se sube se pierde.

## Convenciones

- Nombres de archivo en minúsculas, con guiones, sin tildes ni espacios. Ejemplo: `2026-12-11_cuadernillo-matematica.md`.
- Fechas siempre en formato AAAA-MM-DD.
- Siempre anotá la fuente: un link, o "lo mandó la persona el AAAA-MM-DD".
- No inventes datos de las instituciones. Lo que no está confirmado se marca **por confirmar**, con su fuente.

## Limitaciones conocidas

- La web de la UNdeC se puede leer desde el entorno "night", que permite `www.undec.edu.ar` y `undec.edu.ar` (se creó el 2026-12-11). Si una sesión nueva no puede entrar, revisá que esté en ese entorno.
- El entorno "night" también permite `sites.google.com`, para el sitio de la LAyGD (desde el 2026-12-11). El campus de la UNSL (evirtual.unsl.edu.ar) y sus foros piden usuario y contraseña: no se pueden leer.
- Los Google Drive públicos de la UNdeC y de la UNSL se leen con el conector de Google Drive. La carpeta de cuadernillos de la Escuela de Ingeniería es `1DeSAHFztEsDa1X71yIunGYm3patA5pIH`.
- Los campus virtuales con usuario y contraseña no se pueden leer desde acá. La persona tiene que descargar el material o copiar el texto.

## Estado actual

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

## Pendientes

- [ ] LAyGD: preinscripción hecha, formulario guardado en PDF y secundario terminado en 2024. Falta conseguir la copia legalizada del analítico para abril.
- [ ] Hacer los apuntes del cuadernillo de la LAyGD. Ecuaciones y sistemas van a `comun/apuntes/`, porque también están en el ingreso de la UNdeC.
- [ ] **UNdeC, urgente:** preguntarle si mandó la documentación (paso 2) a docdigital@undec.edu.ar, como dijo que haría el 2026-12-12, y si mandó el mail que pregunta a la UNdeC si el ingreso de febrero (1 al 26/2) es virtual para las carreras a distancia. El borrador del mail se le pasó en el chat el 2026-12-11.
- [ ] Cuando la UNdeC confirme la modalidad del ingreso de febrero: ajustar `app/plan.js` y `docs/plan-2027.md`, porque se superpone con el ingreso de la LAyGD (10/2 al 15/3).
- [ ] UNdeC: preguntar (a infoingreso o al coordinador, tecsistemas@undec.edu.ar) si el módulo disciplinar de estas carreras es Matemática, Lógica o los dos. La explicación completa para la persona está en `estudios/UNdeC/ingreso/guia-del-ingreso.md`.
- [ ] Si el ingreso de febrero es el presencial de la UNdeC: hacer los apuntes de Matemática y Lógica en `comun/apuntes/` y cargarlos en las semanas 5 a 8 de `app/plan.js`.
- [ ] Decidir si el repositorio pasa a privado, para poder guardar material de las facultades.
- [ ] Cuando la UNdeC confirme la situación, actualizar en `app/ia.js` el texto `QUIEN_SOS` y el calendario, y republicar la app.
