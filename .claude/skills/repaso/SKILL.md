---
name: repaso
description: Sesión de repaso espaciado con las tarjetas de Night (sistema de cajas de Leitner), guardadas en el repositorio. Usala cuando la persona diga "repaso", "/repaso", "tarjetas", "qué tengo que repasar", "preguntame lo de ayer", o cuando termine de estudiar un tema y haya que crear tarjetas nuevas.
---

# Repaso espaciado

Las tarjetas están en `estudios/repaso/tarjetas.json`. El script `.claude/skills/repaso/repaso.py` las maneja: no edites el JSON a mano. Todos los comandos se corren desde la raíz del repositorio.

## Paso 0: traer lo que contestaste en Night

Night también muestra las tarjetas (pestaña Cerebro). Lo que la persona contesta ahí se guarda en la base de Night, en la tabla `repasos`, con `sync: false`. Night suma esas respuestas encima del mazo del repositorio. Antes de cada sesión de repaso, pasalas al mazo:

1. `db_whoami` con el slug de Night (`800f8b98-52a6-4bed-aa08-87187962c089`) te da el id de la persona (`u_…`).
2. `db_query` en la colección `data/users/<id>/night/repasos`, con `where: { sync: false }` y `orderBy: "creado"`. Si no hay ninguna, seguí con la sesión.
3. Por cada una, **en ese orden**: `python3 .claude/skills/repaso/repaso.py --fecha <fecha> responder <tarjeta> <resultado>`. Si una tarjeta ya no existe, saltala y avisá.
4. Commit y push de `estudios/repaso/tarjetas.json`. El guardián (`.githooks/pre-commit`) rehace `app/cerebro.js` y lo suma al commit.
5. Republicá Night con los 8 archivos de `app/` (solo cambian datos, no el diseño).
6. **Recién después de republicar**, marcá cada respuesta con `db_write`: `op: "merge"`, `data: { sync: true }` y el `ifVersion` que te dio `db_query`. Si lo marcás antes, Night deja de contarla hasta que se publique la versión nueva.
7. **Los temas hechos.** Muchas tarjetas tienen un campo `plan` (el id de su tema en `app/plan.js`) y "duermen" hasta que la persona marca ese tema en la pestaña Temas. Para saber cuáles están despiertas: `db_query` en `data/users/<id>/night/temas` con `where: { hecho: true }`. Los `id` de esas filas son los de los temas (los que tienen forma de fecha son del plan viejo: ignoralos); pasalos a la sesión con `--hechos id1,id2,…`. Si no podés leer la base, preguntale a la persona qué temas ya estudió.

## Sesión de repaso

1. Corré `python3 .claude/skills/repaso/repaso.py hoy --hechos <ids del paso 0.7>`. Si no hay tarjetas para hoy, decilo y ofrecé otra cosa (por ejemplo, el tema del día).
2. Hacé **una pregunta por vez**. Mostrá solo la pregunta, nunca la respuesta.
3. Cuando la persona conteste, mirá la respuesta guardada con `python3 .claude/skills/repaso/repaso.py ver <id>` y comparala con lo que dijo:
   - si lo dijo con sus palabras y está bien, es **bien**. No hace falta que repita la tarjeta palabra por palabra;
   - si dudó, le faltó una parte o necesitó una pista, es **duda**;
   - si no se acordaba o se equivocó, es **mal**. Explicale lo que faltó en palabras simples y con un ejemplo.
   Proponé el resultado, pero si la persona no está de acuerdo, decide la persona.
4. Guardalo: `python3 .claude/skills/repaso/repaso.py responder <id> bien|duda|mal`.
5. No pases de 15 tarjetas por sesión. Si quedan más, quedan para mañana.
6. Al final mostrá `python3 .claude/skills/repaso/repaso.py resumen`, decí qué salió flojo y **hacé commit y push** de `estudios/repaso/tarjetas.json`. Si no se sube, el progreso se pierde cuando termina la sesión.

## Crear tarjetas

Cuando la persona termina de estudiar un tema **y lo entendió** (nada entra sin que lo entienda):

```bash
python3 .claude/skills/repaso/repaso.py agregar --tema "Lógica II" --pregunta "..." --respuesta "..." --fuente "..."
```

- Una idea por tarjeta. Las preguntas tienen que ser cortas y con una sola respuesta correcta.
- Mejor "¿por qué?" y "¿qué pasa si…?" que definiciones de memoria.
- La respuesta, en palabras simples y con un ejemplo si hace falta.
- Anotá siempre la fuente: el apunte, el link, o "lo explicó Claude en la sesión del AAAA-MM-DD".
- Entre 5 y 10 tarjetas por tema. Las preguntas de práctica de los apuntes son buenas candidatas.
- **Corregir una tarjeta** (sin perder su caja ni su historial): `python3 .claude/skills/repaso/repaso.py editar <id> --respuesta "..."` (o `--pregunta`).
- **Tarjetas por adelantado:** si preparás tarjetas de un tema que la persona todavía no estudió, agregá `--plan <id>` con el id de ese tema en `app/plan.js` (por ejemplo `sql-3`). Así duermen hasta que lo marque como hecho en Temas, y aparecen por primera vez al día siguiente. Las de las semanas 1 a 3 se cargaron así el 2026-12-12.

## Cómo funcionan las cajas

Cada tarjeta está en una caja del 0 al 6. Esperas: 1, 3, 7, 14, 30, 60 y 120 días. "bien" la sube una caja. "duda" la deja en su caja y la trae en la mitad del tiempo. "mal" la vuelve a la caja 0. Si la persona pregunta por qué funciona, explicale la curva del olvido: cada repaso justo antes de olvidarse hace que el recuerdo dure más.
