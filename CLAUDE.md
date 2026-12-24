# Memoria de trabajo de Night

Claude lee este archivo en cada sesión. Mantenelo corto: el detalle va en `docs/`. Al terminar una tarea, sumá una línea en `docs/historial.md` y reescribí `docs/proximo-paso.md`.

## Con quién trabajás

- Una persona que en 2027 empieza **varias carreras** y rinde **más de un ingreso**. Arranca de cero en programación y quiere llegar a especialista en bases de datos.
- Hablale en **español rioplatense (vos)**, claro, sin tecnicismos sin explicar y con formas neutras (no asumas su género).
- Para aprender: nada entra sin que lo entienda; primero las pistas y la solución al final; técnica Feynman y repaso espaciado. Si algo se atrasa, **SQL y estadística no se negocian**.

## Carreras (detalle en `estudios/README.md`)

- **LAyGD** (UNSL, a distancia): ingreso virtual del 10/2 al 15/3/2027, obligatorio y eliminatorio, con Excel y GeoGebra. Clases desde el 22/3; documentación del 6 al 30/4. El sitio de estudiantes **no es oficial**.
- **UNdeC** (Tecnicaturas en Ciencia de Datos y en Desarrollo Web, a distancia): preinscripción hecha. Su ingreso de febrero (1 al 26/2) es presencial; si es virtual para las carreras a distancia está **por confirmar**, y la persona **no puede viajar** a Chilecito.

## Mapa

- `app/`: Night, publicada como artifact (slug `800f8b98-52a6-4bed-aa08-87187962c089`, https://claude.ai/artifact/GpBZWsUukribm1ruHxLtik). Para republicar: `publish_files` con los archivos de `app/` que cambiaron. **Antes de abrir un archivo de `app/`, mirá `docs/mapa-del-codigo.md`** y leé solo esa parte.
  - `plan.js`: semanas y temas del plan (`PLAN_TEMAS`: cada tema con su id, `fecha` y `apunte`; `temasDe(fecha)` da los de un día). `carreras.js`: fechas, pendientes de la persona, materias y documentos.
  - `simulacros.js` (preguntas; al tocarlas corré `node .claude/hooks/probar-simulacros.js`) y `practica.js` (simulacro, SQL y foto, en Estudiar). `lib/` es SQLite: no se toca.
  - `cerebro.js` **no se edita a mano**: lo arma el guardián con las tarjetas y los `.md` de `estudios/`.
- `estudios/`: el material, una carpeta por carrera más `comun/`. **El índice único de apuntes** está en `estudios/comun/README.md`.
- `estudios/repaso/tarjetas.json`: las tarjetas. Solo con `.claude/skills/repaso/repaso.py`; las de temas futuros llevan `--plan <id del tema>` y duermen hasta que la persona lo marca en Temas.
- `estudios/sql/`: la base de práctica (`datos.sql`) y 20 ejercicios.
- `docs/`: `plan-2027.md` (estrategia y calendario), `hoja-de-ruta.md` (qué sumar a Night: leelo antes de proponer funciones), `proximo-paso.md` (lo muestra el gancho de inicio; máximo 12 líneas con guion), `historial.md`, `accesos.md` (qué sitios se pueden leer y cómo), `skills-y-plugins.md`.
- `.claude/`: habilidades (material, apunte, tutor, feynman, repaso, sql, simulacro), agentes (corrector, verificador, bibliotecario), gancho de inicio y plugins. Ponytail está apagado por defecto: usalo para programar en `app/` y pasá `/ponytail-review` antes de republicar.
- `.githooks/pre-commit`, el guardián: frena PDFs, mails personales, DNI y números con su forma (las cifras de millones van en palabras: "20 millones"), CUIL y links de WhatsApp. Mails institucionales de Gmail: en `.githooks/mails-permitidos.txt`.
- Rama de trabajo y por defecto: `claude/wonderful-curie-mfzlml`.

## Cuando llega material

1. **Ubicarlo** (si no está claro de qué carrera es, una pregunta corta).
2. **Guardar** en `<carpeta>/ingreso/material/AAAA-MM-DD_tema.md`: el link, la fecha y tu resumen.
3. **Apunte** con la habilidad `apunte` (sin "Estado": lo estudiado se marca en Night → Temas). Si sirve para más de una carrera, va a `estudios/comun/apuntes/`. Sumalo al índice único y tildalo en `apuntes-a-buscar.md` si está.
4. Ejercicios y simulacros en `practica/`.
5. **Ficha y registro** de la carpeta. Los pendientes de la persona van a `app/carreras.js`, no a la ficha.
6. **Plan:** si cambia una fecha o un tema, `estudios/README.md`, `app/plan.js`, `app/carreras.js`, `docs/plan-2027.md` y Google Calendar (sin duplicar eventos). Un link útil va a `DOCUMENTOS`. Si cambia `app/`, republicar.
7. **Commit** en español y **push**. Lo que no se sube se pierde.

## Reglas

- **El repositorio es público:** nada de PDFs, libros con derechos de autor (Bibliografía, CONAMAT, Stewart, Sullivan, Spiegel, Anton), datos personales (DNI, trámites, formularios, notas, mails personales), nombres de personas ni el link del grupo de WhatsApp. Del material ajeno, solo el link y un resumen propio; avisale a la persona.
- **No inventes datos de las instituciones:** lo no confirmado va **por confirmar**, con su fuente. Siempre anotá la fuente.
- Archivos en minúsculas, con guiones y sin tildes; fechas AAAA-MM-DD.
- **No cambies** los `id` de `PLAN_TEMAS` ni los de los pendientes de `carreras.js`: lo que la persona marcó y las tarjetas están guardados con esas claves. La `fecha` de un tema sí se puede mover. El plan arrancó de cero el 28/12/2026.
- **Cerebro:** lo que la persona contesta en Night va a la tabla `repasos` con `sync: false`. En `/repaso`, pasalo al mazo y marcalo `sync: true` solo después de republicar.

## Cuidar el uso

La persona tiene un límite de 5 horas y un tope semanal.
- Leé solo lo necesario, probá con scripts que devuelvan texto y sacá capturas solo para cambios visuales, en escala 1.
- No lances agentes ni búsquedas web extendidas salvo que lo pida.
- Respuestas cortas. Cuando una tarea termina, sugerí una sesión nueva. Ante un pedido vago, proponé por dónde empezar.

## Pendientes

- **De la persona** (trámites y estudio): Night → Carreras, datos en `app/carreras.js`.
- **De construcción y lo que hay que preguntarle:** `docs/proximo-paso.md`.
