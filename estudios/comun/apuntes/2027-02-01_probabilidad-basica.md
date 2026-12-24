# Probabilidad básica: contar casos, unión, complemento y condicional

- **Carreras:** Probabilidad y Estadística (Ciencia de Datos, UNdeC, 1.er cuatrimestre) y Probabilidad Aplicada (LAyGD, 2.º año).
- **Fuente:** elaboración propia para Night. Base: [Introducción a la estadística, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-introduccion-estadistica), capítulo 3 (secciones "Terminología", "Eventos mutuamente excluyentes e independientes", "Dos reglas básicas de la probabilidad" y "Tablas de contingencia"). Para practicar, la [guía de Probabilidad y Estadística de la UNC](http://hdl.handle.net/11086/560226), unidad 2.
- **Fecha:** 2026-12-24
- **Días del plan:** 1 y 2/2

## En palabras simples

La probabilidad mide **qué tan esperable** es algo, con un número entre 0 (imposible) y 1 (seguro). Si todos los resultados son igual de posibles, es una fracción: **los casos que me sirven sobre todos los casos**.

Que algo tenga probabilidad 1/6 no quiere decir que salga justo una de cada seis veces. Quiere decir que, **repitiendo muchísimo**, la proporción se acerca a eso.

## Conceptos clave

- **Experimento aleatorio:** algo cuyo resultado no podés anticipar, como tirar un dado.
- **Espacio muestral (S):** todos los resultados posibles: {1, 2, 3, 4, 5, 6}.
- **Evento:** un subconjunto de S. "Que salga par" es {2, 4, 6}. Son los conjuntos que ya conocés.
- **Regla de Laplace:** P(A) = casos favorables ÷ casos posibles. **Solo vale si todos los casos son igual de probables.**
- **Complemento:** P(no A) = 1 − P(A). Es el atajo para los "**al menos uno**": 1 − P(ninguno).
- **Unión (A o B):** P(A o B) = P(A) + P(B) − P(A y B). Se resta la intersección porque la contaste dos veces.
- **Mutuamente excluyentes:** no pueden pasar juntos. P(A y B) = 0.

## Probabilidad condicional

**P(A | B)** se lee "la probabilidad de A **sabiendo que** pasó B":

P(A | B) = P(A y B) ÷ P(B)

Saber que pasó B **achica el mundo**: ya no mirás a todos, solo a los de B.

- **Regla del producto:** P(A y B) = P(A | B) · P(B).
- **Independientes:** saber uno no cambia el otro. Entonces P(A y B) = P(A) · P(B). Dos tiros de moneda son independientes; sacar dos cartas sin devolver la primera, no.
- **P(A | B) no es P(B | A).** La probabilidad de tener fiebre si tenés gripe es alta. La de tener gripe si tenés fiebre, no tanto.

**Excluyentes e independientes no es lo mismo.** Si dos cosas no pueden pasar juntas, saber que pasó una te dice que la otra no pasó: son bien dependientes.

## Un ejemplo

200 estudiantes, según si trabajan y si aprobaron:

| | Aprobó | No aprobó | Total |
|---|---|---|---|
| Trabaja | 48 | 32 | 80 |
| No trabaja | 90 | 30 | 120 |
| **Total** | 138 | 62 | 200 |

1. P(aprobó) = 138/200 = **0,69**.
2. P(trabaja y aprobó) = 48/200 = **0,24**.
3. P(trabaja o aprobó) = 80/200 + 138/200 − 48/200 = 170/200 = **0,85**.
4. P(aprobó | trabaja) = 48/80 = **0,60**. El total ahora es 80, no 200.
5. ¿Son independientes? No: entre quienes trabajan aprueba el 60 %, y en general, el 69 %.

**Ojo con la conclusión:** esto no prueba que trabajar *cause* desaprobar. Puede haber otra razón, como el tiempo disponible.

## Para qué te sirve

- Es la base de toda la inferencia: estimar, comparar, decidir con datos.
- `P(A | B)` en SQL es un `WHERE` antes de contar: primero filtrás por B, después contás A.

## Preguntas de práctica

1. Tirás un dado. ¿Probabilidad de que salga par o mayor que 4?
2. Tirás dos dados. ¿Probabilidad de que sumen 7?
3. Tirás una moneda 3 veces. ¿Probabilidad de que salga al menos una cara?
4. Con la tabla: ¿cuál es la probabilidad de que alguien trabaje, sabiendo que aprobó?
5. Salieron 5 caras seguidas. Explicá con tus palabras si ahora es más probable que salga ceca.

---

## Respuestas

1. **4/6 = 2/3.** Par: {2, 4, 6}. Mayor que 4: {5, 6}. El 6 está en los dos: 3/6 + 2/6 − 1/6.
2. **6/36 = 1/6.** De 36 combinaciones, sirven 6: (1,6), (2,5), (3,4), (4,3), (5,2) y (6,1).
3. **7/8.** 1 − P(ninguna cara) = 1 − (1/2)³.
4. 48/138 = **0,35** aproximadamente. Compará con el 0,60 de antes: no es lo mismo.
5. No. Cada tiro es independiente: la moneda no tiene memoria. Sigue siendo 1/2. Creer lo contrario se llama la falacia del jugador.
