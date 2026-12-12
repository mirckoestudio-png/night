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
  - para republicarla, usá publish_files con los 8 archivos de `app/` (desde el 2026-12-12 está `cerebro.js`, que se arma solo)
- `docs/plan-2027.md`: la estrategia y el calendario de diciembre a febrero.
- `docs/hoja-de-ruta.md`: lo que se puede sumar a Night en tres fases, más las habilidades, los agentes, el plugin propio y los conectores. Leelo antes de proponer funciones nuevas.
- `docs/diario/`: un diario por semana que explica lo que se construyó.
- `docs/historial.md`: lo que pasó en el proyecto, día por día.
- `docs/proximo-paso.md`: la nota que cada sesión de construcción le deja a la siguiente. El gancho de inicio la muestra. **Al terminar una sesión de construcción, reescribila** (máximo 12 líneas con guion).
- `docs/mapa-del-codigo.md`: qué función o sección está en qué línea de cada archivo de `app/`. Se rehace solo en cada commit que toca `app/`. **Leelo antes de abrir un archivo de `app/`.**
- `estudios/`: todo el material de estudio, con una carpeta por institución o carrera, más `comun/`.
- `estudios/repaso/tarjetas.json`: las tarjetas de repaso espaciado. Se manejan solo con `.claude/skills/repaso/repaso.py`, y después de cada repaso hay que hacer commit y push. Las tarjetas con `dia` duermen hasta que la persona marca ese tema en Temas (en `/repaso`, pasá `--hechos`).
- `estudios/comun/apuntes/`: los apuntes de base de las semanas 1 a 3 (lógica, conjuntos, Excel, modelado y SQL I). Cada día de `PLAN_DIAS` apunta al suyo con `apunte`.
- `app/cerebro.js`: las tarjetas y los `.md` de `estudios/` para la pestaña Cerebro. **No se edita a mano**: lo arma `.claude/hooks/cerebro.js` y el guardián lo rehace en cada commit que toca `estudios/`.
- `estudios/sql/`: la base de práctica de SQL (`datos.sql`, con datos reales de las carreras y sesiones inventadas) y 20 ejercicios.
- `.claude/`: las habilidades (`skills/`: material, apunte, tutor, feynman, repaso, sql y simulacro), los agentes (`agents/`: corrector, verificador y bibliotecario), el gancho de inicio (`hooks/`) y `settings.json`, con 3 plugins oficiales y Ponytail. Cómo se usan: `docs/skills-y-plugins.md`.
- Ponytail (versión fija 5.3.3) está **apagado por defecto** para que no cambie el tono de las sesiones de estudio. Usá su habilidad cuando programes en `app/`, y antes de republicar Night pasá `/ponytail-review`.
- `.githooks/pre-commit`: el guardián de privacidad. Frena PDFs, mails personales, DNI, CUIL y links de WhatsApp. Lo activa el gancho de inicio. Si un mail institucional nuevo es de Gmail, sumalo a `.githooks/mails-permitidos.txt`.
- Rama de trabajo: `claude/wonderful-curie-mfzlml`, que también es la rama por defecto en GitHub.

## Protocolo: cuando llega material

1. **Ubicarlo.** ¿De qué carrera o ingreso es? Si no está claro, hacé una pregunta corta.
2. **Guardar el original** en `<carpeta>/ingreso/material/`, o en la materia que corresponda. Usá el nombre `AAAA-MM-DD_tema-corto.ext`. El texto pegado va como `.md`; de un link, anotá la URL y la fecha en la ficha.
   - **El repositorio es PÚBLICO.** Mientras lo sea, no subas PDFs ni material con derechos de autor, ni datos personales (DNI, notas, mails, legajos). Guardá solo el link y tu propio resumen, y avisale a la persona.
   - **Apuntes de otras universidades** (la persona los busca con la lista `estudios/comun/apuntes-a-buscar.md`): son solo de referencia. Escribí un apunte propio con el formato de Night, anotá el link como fuente, no subas el original y tildá el tema en la lista.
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
- El entorno "night" también permite `sites.google.com`, para el sitio de la LAyGD (desde el 2026-12-11), `thesqlbooklet.com`, una referencia de SQL en español (desde el 2026-12-12), `eltiotech.com`, con la base de ventas de ejemplo para Excel, y `rdu.unc.edu.ar`, el Repositorio Digital de la UNC (los dos desde el 2026-12-12). El repositorio de la UNC es una página que se arma con JavaScript: leelo con su API, `https://rdu.unc.edu.ar/server/api/discover/browses/subject/items?filterValue=<tema>`. También permite `sedici.unlp.edu.ar` (UNLP): su buscador pide comprobar que no sos un robot, así que se lee por OAI (`/oai/request`; los Libros de Cátedra son el set `col_10915_27874`). La página de planes de la UNSL (planesestudio.unsl.edu.ar) no se puede leer: solo anda por http, sin conexión segura. El campus de la UNSL (evirtual.unsl.edu.ar) y sus foros piden usuario y contraseña: no se pueden leer.
- Los Google Drive públicos de la UNdeC y de la UNSL se leen con el conector de Google Drive. La carpeta de cuadernillos de la Escuela de Ingeniería es `1DeSAHFztEsDa1X71yIunGYm3patA5pIH`.
- Los campus virtuales con usuario y contraseña no se pueden leer desde acá. La persona tiene que descargar el material o copiar el texto.

## Estado actual (resumen)

El detalle, día por día, está en `docs/historial.md`. Al terminar una tarea, sumá una entrada ahí. Acá cambiá solo lo que cambie el resumen.

- **Night** está publicada y rediseñada (2026-12-12, en 4 pasos: base, Hoy, Plan y Carreras; detalle en `docs/historial.md`). Pestañas: Hoy, Estudiar, Cierre, **Cerebro** (tarjetas, lo que cuesta, documentos y progreso; reemplaza a Semana), **Temas** (antes Plan: lo pendiente por día y la línea de tiempo) y Carreras. Tiene el plan de 15 semanas (del 2026-12-11 al 2027-03-21: semanas 5 a 8, cuadernillo de la LAyGD; 9, simulacro; 10 a 14, curso de ingreso; 15, transición) y la pestaña **Carreras**, con fechas, pendientes y **Documentos** (buscador con 135 documentos de la LAyGD y 18 de la UNdeC).
- **LAyGD (UNSL):**
  - a distancia, con actividades sincrónicas obligatorias;
  - ingreso virtual del 10/2 al 15/3/2027 (eliminatorio), documentación del 6 al 30/4 y clases desde el 22/3;
  - 30 materias, 13 de estadística. Hay SQL en Laboratorio de Datos (2.º año);
  - la Unidad 1 de Introducción al Álgebra es lógica proposicional, igual que la semana 1 de Night;
  - el sitio de estudiantes **no es oficial**, y parte está hecho con IA.
- **UNdeC:**
  - ingreso presencial del 1 al 26/2/2027. Que las carreras a distancia vayan a un ingreso virtual es **por confirmar**, y **la persona no puede viajar a Chilecito en febrero**;
  - el módulo "Lógica" de su ingreso es resolución de problemas, no lógica proposicional.
- **Herramientas de Claude:**
  - habilidades, agentes, ganchos y plugins: ver el Mapa y `docs/skills-y-plugins.md`;
  - OmniRoute se evaluó y se descartó;
  - la hoja de ruta está en `docs/hoja-de-ruta.md`. La persona quiere un proyecto enorme, pero construir nunca reemplaza horas de estudio.

## Reglas que salieron de lo hecho

- **No guardar en el repo:**
  - DNI, número de trámite, formularios ni notas: de la preinscripción, solo "hecha" y la fecha;
  - el link del grupo de WhatsApp ni nombres de personas;
  - libros con derechos de autor: las carpetas Bibliografía y CONAMAT, Stewart, Sullivan, Spiegel y Anton.
- **Pestaña Temas:** lo que la persona marca se guarda en la tabla `temas` de la base de Night, con la fecha del día del plan como id. **No cambies las fechas de `PLAN_DIAS` que ya pasaron**: se perdería lo marcado. Para sumar días, agregá fechas nuevas.
- **Google Calendar:** el calendario de la persona tiene las fechas clave (con avisos), los días del plan hasta el 31/12 y las semanas 4 a 15 (cargados el 2026-12-12). Si cambia una fecha o se cargan días nuevos, actualizalo también ahí, sin duplicar eventos.
- **Pestaña Cerebro:** lo que la persona contesta en Night va a la tabla `repasos` con `sync: false`. Antes de cada `/repaso`, pasalo al mazo (paso 0 de la habilidad) y marcalo `sync: true` **solo después de republicar**.
- **Pestaña Carreras:** los datos están en `app/carreras.js`. Si cambia una fecha, se actualiza ahí y se republica. **No cambies los `id` de los pendientes**: lo marcado se guarda en la tabla `carreras` de la base de Night y se perdería.
- **Videos:** desde acá no se pueden ver, solo se conoce su título.

## Cuidar el uso de Claude

La persona tiene un límite de uso de 5 horas, más un tope semanal, y quiere aprovecharlo para construir mucho.
- **Leé solo lo necesario.** `app/app.js` y `app/carreras.js` son largos. Mirá primero `docs/mapa-del-codigo.md` y leé solo esa parte, con offset y limit.
- **Probá con texto.** Usá scripts que devuelvan resultados en texto. Sacá capturas de pantalla solo para cambios visuales, en escala 1.
- **Sin extras que no se pidieron:** no lances agentes ni búsquedas web extendidas, salvo que la persona los pida.
- **Respuestas cortas.** Cuando una tarea termina, sugerí empezar una sesión nueva para la siguiente: la memoria está en este archivo.
- **Pedidos vagos** ("mejorá todo"): antes de explorar todo el código, proponé por dónde empezar.

## Pendientes

- [ ] LAyGD: preinscripción hecha, formulario guardado en PDF y secundario terminado en 2024. Falta conseguir la copia legalizada del analítico para abril.
- [ ] Tarjetas de los 10 apuntes del cuadernillo de la LAyGD (hechos el 2026-12-12: 1.1 a 1.5 e inecuaciones en `estudios/LAyGD/ingreso/apuntes/`; del enunciado a la ecuación, ecuaciones, proporcionalidad y sistemas en `comun/apuntes/`): se crean con `--dia` cuando se carguen las semanas 5 a 8 en `app/plan.js`.
- [ ] **UNdeC, urgente:** preguntarle si mandó la documentación (paso 2) a docdigital@undec.edu.ar, como dijo que haría el 2026-12-12, y si mandó el mail que pregunta a la UNdeC si el ingreso de febrero (1 al 26/2) es virtual para las carreras a distancia. El borrador del mail se le pasó en el chat el 2026-12-11.
- [ ] Cuando la UNdeC confirme la modalidad del ingreso de febrero: ajustar `app/plan.js` y `docs/plan-2027.md`, porque se superpone con el ingreso de la LAyGD (10/2 al 15/3).
- [ ] UNdeC: preguntar (a infoingreso o al coordinador, tecsistemas@undec.edu.ar) si el módulo disciplinar de estas carreras es Matemática, Lógica o los dos. La explicación completa para la persona está en `estudios/UNdeC/ingreso/guia-del-ingreso.md`.
- [ ] Si el ingreso de febrero es el presencial de la UNdeC: hacer los apuntes de Matemática y Lógica en `comun/apuntes/` y cargarlos en las semanas 5 a 8 de `app/plan.js`.
- [ ] Decidir si el repositorio pasa a privado, para poder guardar material de las facultades.
- [ ] Cuando la UNdeC confirme la situación, actualizar en `app/ia.js` el texto `QUIEN_SOS` y el calendario, y republicar la app.
