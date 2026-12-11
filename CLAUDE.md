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
| `estudios/LAyGD/` | Licenciatura en Análisis y Gestión de Datos (institución por confirmar) | Esperando material |
| `estudios/UNdeC/` | Universidad Nacional de Chilecito: Tecnicatura en Desarrollo Web y tecnicatura de análisis y bases de datos (nombre oficial por confirmar) | Esperando material, con datos del ingreso por confirmar |
| `estudios/comun/` | Temas que sirven para más de una carrera o ingreso | Vacía |

## Mapa del repositorio

- `app/`: Night, la app de productividad y estudio. Está publicada como artifact de Claude:
  - slug `800f8b98-52a6-4bed-aa08-87187962c089`
  - https://claude.ai/artifact/GpBZWsUukribm1ruHxLtik
  - capacidades declaradas: db, user, sample, dictation y ui
  - para republicarla, usá publish_files con los 6 archivos de `app/`
- `docs/plan-2027.md`: la estrategia y el calendario de diciembre a febrero.
- `docs/diario/`: un diario por semana que explica lo que se construyó.
- `estudios/`: todo el material de estudio, con una carpeta por institución o carrera, más `comun/`.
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
8. **Actualizar el plan** si cambia una fecha o un tema: `estudios/README.md` y, si corresponde, `app/plan.js` y `docs/plan-2027.md`. Si cambia `app/`, hay que republicar el artifact.
9. **Commit** con mensaje en español y **push** a la rama de trabajo. Lo que no se sube se pierde.

## Convenciones

- Nombres de archivo en minúsculas, con guiones, sin tildes ni espacios. Ejemplo: `2026-12-11_cuadernillo-matematica.md`.
- Fechas siempre en formato AAAA-MM-DD.
- Siempre anotá la fuente: un link, o "lo mandó la persona el AAAA-MM-DD".
- No inventes datos de las instituciones. Lo que no está confirmado se marca **por confirmar**, con su fuente.

## Limitaciones conocidas

- La red del entorno de Claude no deja abrir `www.undec.edu.ar`. Para leer esa web hay que permitir el sitio en la configuración del entorno, o que la persona descargue el material y lo mande.
- Los campus virtuales con usuario y contraseña no se pueden leer desde acá. La persona tiene que descargar el material o copiar el texto.

## Estado actual

- **11/12/2026:** se creó la estructura de `estudios/`. Night v0 está publicada y el plan de la semana 1 (lógica, conjuntos y Excel) empezó hoy.

## Pendientes

- [ ] Confirmar la institución de LAyGD y su ingreso (fechas y temas).
- [ ] UNdeC: confirmar el nombre oficial de la tecnicatura de datos, las fechas del curso de ingreso 2027 y el estado de la preinscripción y de los cupos. Hay una alerta en `estudios/UNdeC/README.md`.
- [ ] Conseguir los cuadernillos del curso de ingreso de la UNdeC (Escuela de Ingeniería).
- [ ] Decidir si el repositorio pasa a privado, para poder guardar material de las facultades.
- [ ] Cuando las carreras estén confirmadas, actualizar en `app/ia.js` el texto `QUIEN_SOS` (hoy dice "dos carreras") y republicar la app.
- [ ] Ajustar en `app/plan.js` las semanas 5 a 11 según los temas de cada ingreso.
