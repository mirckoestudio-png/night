# Límites y continuidad

- **Carreras:** Cálculo I (LAyGD, unidad 2) y Cálculo (Ciencia de Datos, UNdeC).
- **Fuente:** elaboración propia para Night. Base: [Cálculo, OpenStax (en español, CC BY-NC-SA 4.0)](https://github.com/openstax/osbooks-calculo-bundle), volumen 1, "El límite de una función", "Las leyes de los límites" y "Continuidad".
- **Fecha:** 2026-12-24
- **Días del plan:** 17 y 18/2

## En palabras simples

El límite responde: **¿a qué valor se va acercando** la función cuando x se acerca a un punto? No importa qué pasa justo *en* el punto: importa la tendencia.

Pensá en una foto con un agujerito. Mirando alrededor, sabés qué color va ahí.

Una función es **continua** si la dibujás sin levantar el lápiz.

## Conceptos clave

- **Notación:** lím(x→a) f(x) = L. "Cuando x se acerca a a, f(x) se acerca a L."
- **Límites laterales:** acercándote por la izquierda (x→a⁻) o por la derecha (x→a⁺). **El límite existe solo si los dos dan lo mismo.**
- **Límite infinito:** la función crece sin parar cerca del punto. Ahí hay una **asíntota vertical**, como en 1/x² cerca de 0.
- **Límite en el infinito:** qué pasa cuando x crece muchísimo. 1/x tiende a 0.

### Cómo se calculan

1. **Reemplazá.** En polinomios y en casi todo, si da un número, es ese.
2. **Si da 0/0, no terminó:** es una **indeterminación**. Factorizá y simplificá, o multiplicá por el conjugado si hay raíces.
3. **Si da un número distinto de 0 sobre 0:** la función se va a infinito; mirá los laterales.
4. **Cociente de polinomios con x→∞:** mirá los términos de mayor grado de arriba y de abajo.

Los límites se reparten en sumas, restas, productos y cocientes (si el de abajo no da 0).

## Continuidad

f es continua en a si se cumplen **las tres**:

1. f(a) existe;
2. el límite en a existe;
3. los dos valen lo mismo.

| Tipo de discontinuidad | Qué se ve | Ejemplo |
|---|---|---|
| Evitable (removible) | un agujerito | (x² − 1)/(x − 1) en x = 1 |
| De salto | un escalón | la tarifa de un estacionamiento |
| Infinita | se dispara | 1/x en x = 0 |

**Teorema del valor intermedio:** si es continua en un intervalo, pasa por todos los valores del medio. Si a las 8 hacía 10° y a las 12, 20°, en algún momento hizo 15°.

## Un ejemplo

**lím(x→2) de (x² − 4)/(x − 2).** Reemplazo: 0/0. Miro valores cerca:

| x | 1,9 | 1,99 | 1,999 | 2,001 | 2,01 | 2,1 |
|---|---|---|---|---|---|---|
| f(x) | 3,9 | 3,99 | 3,999 | 4,001 | 4,01 | 4,1 |

Se acerca a **4**. Con álgebra: (x − 2)(x + 2)/(x − 2) = x + 2, que en 2 da 4. La función **no existe** en 2, pero su límite sí.

**Estacionamiento:** $1.000 hasta 1 hora y $1.800 de ahí a 2 horas. En t = 1, por izquierda da 1.000 y por derecha 1.800. El límite no existe: hay un salto.

## Para qué te sirve

- La **derivada** y la **integral** son límites. Sin esta idea no hay cálculo.
- En datos, sirve para pensar "¿a qué se acerca esto si tengo muchísimos casos?".

## Preguntas de práctica

1. lím(x→3) de (2x² − 5).
2. lím(x→5) de (x² − 25)/(x − 5).
3. lím(x→∞) de (6x² + 1)/(2x² − 3x).
4. f(x) = x + 1 si x < 2, y f(x) = 5 − x si x ≥ 2. ¿Es continua en 2?
5. Explicá con tus palabras por qué el límite puede existir aunque la función no esté definida en ese punto.

---

## Respuestas

1. 2 · 9 − 5 = **13**.
2. Es 0/0. (x − 5)(x + 5)/(x − 5) = x + 5, que da **10**.
3. **3.** Manda x²: 6x²/2x². Lo demás se vuelve insignificante.
4. Sí: por izquierda 3, por derecha 3 y f(2) = 3.
5. Porque el límite mira la tendencia alrededor, no el punto. Es como saber hacia dónde va un camino aunque falte una baldosa justo ahí.
