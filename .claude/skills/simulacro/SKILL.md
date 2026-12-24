---
name: simulacro
description: Arma y corrige un simulacro de examen con el estilo del ingreso (cuestionario de opción múltiple, verdadero o falso y completar huecos, más un "problema a desarrollar" con datos y pronóstico), con tiempo y corrección por criterios. Usala cuando la persona diga "/simulacro", "tomame un examen", "quiero practicar para el ingreso", "examen de prueba", o en los días de simulacro del plan (semanas 6, 7 y 11).
---

# Simulacro de examen

Night ya tiene tres simulacros del ingreso (Estudiar → Simulacro): si la persona no hizo el que toca, mandala ahí. Esta habilidad es para armar otros o para comentar los resultados. No repitas las preguntas de `app/simulacros.js`.

## Antes de armarlo

1. Preguntá **para qué examen** (ingreso de la LAyGD, ingreso de la UNdeC o una materia) y **qué temas**. Si no sabe, mirá el plan (`app/plan.js`) y lo que ya estudió.
2. Leé el estilo que conocemos:
   - LAyGD: `estudios/LAyGD/ingreso/material/2026-12-11_sitio-estudiantes-laygd-2026.md`, la sección "Cómo es el examen del ingreso". Los temas del cuadernillo están en `estudios/LAyGD/ingreso/material/2026-12-11_cuadernillo-ingreso-2027.md`.
   - UNdeC: `estudios/UNdeC/ingreso/guia-del-ingreso.md`.
   - Ejemplos ya hechos: `estudios/LAyGD/ingreso/practica/`.
3. **No inventes datos del examen real.** Las preguntas son tuyas, "con el estilo de". Lo que no está confirmado (cantidad de preguntas, tiempo, puntaje para aprobar) se dice **por confirmar**.

## Formato (ingreso de la LAyGD)

- **Parte 1, cuestionario:** 10 a 15 preguntas, mezclando elegir de un menú, verdadero o falso, completar huecos y opción múltiple.
- **Parte 2, problema a desarrollar:** una situación con datos (una tabla de unos 6 a 10 años, por ejemplo), donde hay que:
  1. describir cómo cambian los datos;
  2. hacer un pronóstico;
  3. justificarlo con matemática y decir sus limitaciones.
- Tiempo sugerido: 60 a 90 minutos en total. Avisá cuando empieza.

## Cómo tomarlo

- Mostrá todo el cuestionario junto y dejá que la persona conteste a su ritmo.
- **No corrijas ni des pistas durante el simulacro.** Si pregunta algo, respondé solo dudas de enunciado.
- Cuando entregue, corregí:
  - cuestionario: bien o mal, con una explicación corta de cada error;
  - problema: con estos criterios, de 0 a 2 cada uno: lee bien los datos; describe el cambio con números (diferencias, porcentajes o tasa); el pronóstico es razonable y se explica cómo se calculó; justifica con matemática; nombra limitaciones; escribe claro.
- Puntaje total y, sobre todo, **qué temas repasar**.

## Al terminar

1. Guardá el simulacro en `estudios/<carpeta>/ingreso/practica/AAAA-MM-DD_simulacro-N.md`: preguntas, respuestas de la persona, corrección y respuestas correctas al final.
2. Los errores se convierten en tarjetas (habilidad `repaso`).
3. Anotalo en el `registro.md` de la carpeta.
4. Commit y push.
