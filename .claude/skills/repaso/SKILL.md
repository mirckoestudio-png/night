---
name: repaso
description: Sesión de repaso espaciado con las tarjetas de Night (sistema de cajas de Leitner), guardadas en el repositorio. Usala cuando la persona diga "repaso", "/repaso", "tarjetas", "qué tengo que repasar", "preguntame lo de ayer", o cuando termine de estudiar un tema y haya que crear tarjetas nuevas.
---

# Repaso espaciado

Las tarjetas están en `estudios/repaso/tarjetas.json`. El script `.claude/skills/repaso/repaso.py` las maneja: no edites el JSON a mano. Todos los comandos se corren desde la raíz del repositorio.

## Sesión de repaso

1. Corré `python3 .claude/skills/repaso/repaso.py hoy`. Si no hay tarjetas para hoy, decilo y ofrecé otra cosa (por ejemplo, el tema del día).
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

## Cómo funcionan las cajas

Cada tarjeta está en una caja del 0 al 6. Esperas: 1, 3, 7, 14, 30, 60 y 120 días. "bien" la sube una caja. "duda" la deja en su caja y la trae en la mitad del tiempo. "mal" la vuelve a la caja 0. Si la persona pregunta por qué funciona, explicale la curva del olvido: cada repaso justo antes de olvidarse hace que el recuerdo dure más.
