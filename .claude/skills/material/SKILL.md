---
name: material
description: Procesa material nuevo de una carrera o un ingreso (un link, un texto pegado, una foto, un PDF, un mail de la facultad) siguiendo el protocolo de Night: ubicarlo, guardarlo sin romper la privacidad, preparar el apunte, actualizar fichas, registro y plan, y subirlo. Usala cuando la persona diga "/material", "te paso material", "me llegó esto de la facu", "mirá este link", o pegue contenido de una universidad.
---

# Llegó material

El protocolo completo está en `CLAUDE.md` ("Protocolo: cuando llega material"). Si este archivo y `CLAUDE.md` dicen cosas distintas, vale `CLAUDE.md`. Esta es la lista para ir tildando:

1. **Ubicarlo.** ¿LAyGD (UNSL), Ciencia de Datos o Desarrollo Web (UNdeC), o algo común? Si no está claro, una pregunta corta.
2. **Privacidad primero.** El repositorio es **público**:
   - no se suben PDFs, Word, PowerPoint ni libros con derechos de autor: se guarda el link y un resumen propio;
   - no se guardan DNI, números de trámite, notas, legajos, mails personales, nombres de estudiantes ni links de grupos de WhatsApp;
   - nunca pidas ni aceptes contraseñas del campus.
   Si el material trae algo de esto, avisale a la persona qué dejaste afuera. El guardián `.githooks/pre-commit` frena lo más obvio, pero no reemplaza tu revisión.
3. **Guardar la ficha** en `estudios/<carpeta>/ingreso/material/` (o en la materia), con el nombre `AAAA-MM-DD_tema-corto.md`: fuente (link y fecha, o "lo mandó la persona el AAAA-MM-DD"), qué es y qué trae.
4. **Leerlo de verdad.** Si es un Drive público, usá el conector de Google Drive. Si es un sitio de la UNdeC o de sites.google.com, se puede abrir desde el entorno "night". Si no lo podés abrir, decilo claro: no resumas lo que no leíste.
5. **Preparar el estudio** con la habilidad `apunte`. Si el tema está en más de una carrera, va a `estudios/comun/apuntes/` y cada carrera lo enlaza.
6. **Ejercicios** en `practica/`.
7. **Actualizar** la ficha `README.md` de la carpeta y su `registro.md`. Si hiciste un apunte, va al índice único de `estudios/comun/README.md`; los pendientes de la persona van a `app/carreras.js` (Night → Carreras), no a la ficha.
8. **Plan y app:** si cambia una fecha o un tema, actualizá `estudios/README.md`, `app/plan.js`, `app/carreras.js` (fechas, pendientes, materias y `DOCUMENTOS`) y `docs/plan-2027.md`. Si tocaste `app/`, republicá Night (ver `CLAUDE.md`).
9. **No inventar.** Lo que la fuente no confirma se marca **por confirmar**, con su fuente.
10. **Commit** en español y **push** a la rama de trabajo. Lo que no se sube se pierde.

Al final, contale a la persona en 3 o 4 líneas qué llegó, qué cambia para su plan y qué tiene que hacer.
