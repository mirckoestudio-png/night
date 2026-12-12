# Lógica proposicional: proposiciones, conectores y tablas de verdad

- **Carreras:** las tres. LAyGD: es la Unidad 1 de Introducción al Álgebra (1.er cuatrimestre), según el programa 2026 del sitio de estudiantes, que no es oficial. Para las tecnicaturas de la UNdeC es la base de SQL y de programación.
- **Fuente:** elaboración propia para Night, a partir del plan (semana 1). Para leer más, material público de universidades (consultado el 2026-12-12): [Lógica para Computación, UNSL: semántica proposicional](https://logica.dirinfo.unsl.edu.ar/teorias/logica-prop-2-26.pdf) y [práctica de tablas de verdad, UNQ](https://elementosdeprogramacionylogica.web.unq.edu.ar/wp-content/uploads/2026/03/1.2_Tablas-de-verdad-y-razonamientos_PRACTICA.pdf).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** 11 (Lógica I), 12 (Lógica II) y 13 de diciembre (repaso)

## En palabras simples

Una **proposición** es una frase que puede ser verdadera o falsa, pero no las dos cosas a la vez: "Hoy estudié una hora" es una proposición. Una pregunta o una orden no lo son.

Las proposiciones se combinan con **conectores**: NO, Y, O, "si… entonces" y "si y solo si". El valor de la frase combinada depende solo de los valores de sus partes.

Una **tabla de verdad** muestra todas las combinaciones posibles de valores y qué resulta en cada una. Con 2 proposiciones hay 4 combinaciones; con 3, hay 8. En general, con n proposiciones hay 2ⁿ filas, porque cada una puede ser V o F.

## Conceptos clave

- **Proposición:** frase que es verdadera (V) o falsa (F). Se nombran con letras: p, q, r.
- **Negación (NO, ¬p):** da vuelta el valor. Si p es V, ¬p es F.
- **Conjunción (Y, p ∧ q):** es V solo si las dos partes son V.
- **Disyunción (O, p ∨ q):** es V si al menos una parte es V. Es un O "inclusivo": si las dos son V, también da V.
- **Condicional (si p entonces q, p → q):** es F en un solo caso: cuando p es V y q es F.
- **Bicondicional (p si y solo si q, p ↔ q):** es V cuando p y q valen lo mismo.
- **Tautología:** fórmula que da V en todas las filas, como p ∨ ¬p. **Contradicción:** da F en todas, como p ∧ ¬p. **Contingencia:** a veces V y a veces F.
- **Leyes de De Morgan:** ¬(p ∧ q) es lo mismo que ¬p ∨ ¬q, y ¬(p ∨ q) es lo mismo que ¬p ∧ ¬q. Al negar, el Y se vuelve O y el O se vuelve Y.
- **Orden:** primero lo que está entre paréntesis; el NO afecta solo a lo que tiene pegado.

## Las tablas de los conectores

| p | q | p ∧ q | p ∨ q | p → q | p ↔ q |
|---|---|---|---|---|---|
| V | V | V | V | V | V |
| V | F | F | V | F | F |
| F | V | F | V | V | F |
| F | F | F | F | V | V |

**El condicional, con una promesa.** "Si aprobás, te regalo un libro." La promesa se rompe en un solo caso: aprobás y no te regalo el libro (fila V, F). Si no aprobás, la promesa no dice nada, así que no se rompió, pase lo que pase: por eso las dos filas con p falso dan V.

## Un ejemplo

Armemos la tabla de **¬p ∨ q** (columna por columna, de adentro hacia afuera):

| p | q | ¬p | ¬p ∨ q |
|---|---|---|---|
| V | V | F | V |
| V | F | F | F |
| F | V | V | V |
| F | F | V | V |

La última columna es igual a la de p → q. Cuando dos fórmulas tienen la misma columna final, son **equivalentes**: "si llueve, llevo paraguas" dice lo mismo que "no llueve o llevo paraguas".

## Para qué te sirve

- **SQL:** el `WHERE` usa exactamente estos conectores: `AND`, `OR` y `NOT`. "Materias de 2.º año que sean de Estadística o de Matemática" es una fórmula del tipo p ∧ (q ∨ r), y los paréntesis cambian el resultado.
- **Excel:** `Y`, `O` y `NO` son los mismos conectores. `SI` es otra cosa: usa el resultado de una condición (V o F) para elegir qué mostrar; no es el condicional.
- **De Morgan** te salva cuando hay que negar un filtro: "no (activo y con deuda)" es "inactivo o sin deuda".
- **LAyGD:** es la Unidad 1 de Introducción al Álgebra. Lo que estudiás ahora lo volvés a ver en marzo.

## Preguntas de práctica

1. ¿Cuáles son proposiciones? a) "Mendoza es una provincia". b) "¿Estudiaste hoy?". c) "x + 2 = 5". d) "2 + 2 = 5".
2. Si p es V y q es F, ¿cuánto valen p ∨ q, p ∧ q y ¬p ∨ q?
3. ¿Cuántas filas tiene la tabla de verdad de una fórmula con 4 proposiciones? ¿Por qué?
4. Explicá con tus palabras por qué "si p entonces q" es verdadero cuando p es falso.
5. Negá "hoy estudio SQL o Excel" sin usar "no es cierto que". ¿Qué ley usaste?

**Ejercicio del 12/12:** armá a mano la tabla de p ∧ (q ∨ ¬r). La solución está al final, para comprobarla después.

---

## Respuestas

1. Son proposiciones a) (verdadera) y d) (falsa). b) es una pregunta. c) no se puede decidir hasta saber cuánto vale x: es una "función proposicional".
2. p ∨ q es V (alcanza con una). p ∧ q es F (falta q). ¬p ∨ q es F, porque ¬p es F y q es F.
3. 16 filas, porque cada proposición puede ser V o F: 2 × 2 × 2 × 2 = 2⁴ = 16.
4. Porque el condicional es como una promesa que solo habla de qué pasa cuando p se cumple. Si p no se cumple, la promesa no se rompió, así que no puede ser falsa. Lo único que la hace falsa es "p pasó y q no".
5. "Hoy no estudio SQL y no estudio Excel." Es una ley de De Morgan: ¬(p ∨ q) es lo mismo que ¬p ∧ ¬q.

### Para comprobar el ejercicio del 12/12 (miralo después de hacerlo)

La tabla de **p ∧ (q ∨ ¬r)**:

| p | q | r | ¬r | q ∨ ¬r | p ∧ (q ∨ ¬r) |
|---|---|---|---|---|---|
| V | V | V | F | V | V |
| V | V | F | V | V | V |
| V | F | V | F | F | F |
| V | F | F | V | V | V |
| F | V | V | F | V | F |
| F | V | F | V | V | F |
| F | F | V | F | F | F |
| F | F | F | V | V | F |

Es una contingencia: da V en 3 filas y F en 5. Todas las filas con p falso dan F, porque el Y necesita que p sea V.
