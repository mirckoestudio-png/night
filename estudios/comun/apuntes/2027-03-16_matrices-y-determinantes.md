# Matrices y determinantes

- **Carreras:** Álgebra (Ciencia de Datos) y Matemática I (Desarrollo Web), UNdeC, 1.er cuatrimestre. En la LAyGD es Álgebra Matricial, en el 2.º.
- **Fuente:** elaboración propia para Night. Base: [Precálculo, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-precalculo), "Matrices y operaciones con matrices", "Resolver sistemas con inversas" y "Resolver sistemas con la regla de Cramer".
- **Fecha:** 2026-12-24
- **Días del plan:** 16 y 17/3

## En palabras simples

Una matriz es una **tabla de números** con la que se pueden hacer cuentas. Una planilla de ventas ya es una matriz. Una foto también: cada número es el brillo de un punto.

## Conceptos clave

- **Tamaño:** filas × columnas, en ese orden. Una de 2 × 3 tiene 2 filas y 3 columnas.
- **Suma y resta:** posición por posición. Tienen que ser **del mismo tamaño**.
- **Por un número:** se multiplica cada entrada.
- **Transpuesta (Aᵀ):** las filas pasan a ser columnas.
- **Identidad (I):** unos en la diagonal y ceros en el resto. Es el "1" de las matrices: A · I = A.

### Multiplicar matrices: fila por columna

- **Se puede solo si** las columnas de la primera son tantas como las filas de la segunda: (2 × **3**) · (**3** × 4) da una de 2 × 4.
- Cada entrada es el **producto escalar** de una fila de la primera por una columna de la segunda.
- **No es conmutativa:** A · B casi nunca es igual a B · A.

**Ventas.** Dos sucursales venden pan y facturas. Precios: pan $2.000, facturas $500.

| | pan | facturas |
|---|---|---|
| Centro | 10 | 20 |
| Norte | 5 | 40 |

Multiplicada por la columna de precios (2.000; 500): Centro, 10 · 2.000 + 20 · 500 = **30.000**; Norte, 5 · 2.000 + 40 · 500 = **30.000**. Un producto de matrices es muchos SUMAPRODUCTO a la vez.

## Determinante

Es **un número** que sale de una matriz cuadrada.

- **De 2 × 2:** para la matriz con filas (a, b) y (c, d), det = a·d − b·c.
- **De 3 × 3 (regla de Sarrus):** copiás las dos primeras columnas a la derecha, sumás los productos de las tres diagonales que bajan y restás los de las tres que suben.
- **Qué te dice:**
  - **distinto de 0:** la matriz tiene inversa, y el sistema, una única solución;
  - **igual a 0:** no tiene inversa. Una fila depende de las otras.

### La inversa

A⁻¹ es la que cumple A · A⁻¹ = I. Para 2 × 2: se cambian de lugar a y d, se cambia el signo de b y c, y se divide todo por el determinante.

**Para resolver un sistema:** si A · X = B, entonces X = A⁻¹ · B.

**Regla de Cramer:** x = Dx ÷ D, donde Dx es el determinante con la columna de x cambiada por la de los resultados. Lo mismo para y.

## Un ejemplo

**2x + y = 7 ; 5x + 3y = 18.**

1. D = 2 · 3 − 1 · 5 = **1**. No es 0: hay una única solución.
2. Inversa: filas (3, −1) y (−5, 2), divididas por 1.
3. x = 3 · 7 − 1 · 18 = **3** ; y = −5 · 7 + 2 · 18 = **1**.
4. Verifico: 6 + 1 = 7 y 15 + 3 = 18.

## Para qué te sirve

- **Datos:** una tabla de n filas y k columnas numéricas es una matriz de n × k.
- **Imágenes y redes neuronales** son multiplicaciones de matrices, una atrás de otra.
- **En Excel:** `MMULT`, `MDETERM` y `MINVERSA`.

## Preguntas de práctica

1. ¿Se pueden multiplicar una de 3 × 2 y una de 2 × 5? ¿De qué tamaño queda? ¿Y al revés?
2. Multiplicá la de filas (1, 2) y (3, 4) por la de filas (0, 1) y (1, 0).
3. ¿Qué pasa si hacés el producto anterior al revés?
4. Calculá el determinante de (4, 6) y (2, 3). ¿Tiene inversa?
5. Explicá con tus palabras por qué, si una fila es el doble de la otra, el determinante da 0 y el sistema no tiene solución única.

---

## Respuestas

1. Sí: queda de 3 × 5. Al revés, no: 5 no es igual a 3.
2. Filas (2, 1) y (4, 3): se intercambiaron las **columnas**.
3. Filas (3, 4) y (1, 2): se intercambiaron las **filas**. No es lo mismo: el producto no es conmutativo.
4. 4 · 3 − 6 · 2 = 0. No tiene inversa.
5. Las dos ecuaciones dicen lo mismo (o se contradicen). En el dibujo, son la misma recta o dos paralelas: nunca un único punto de corte.
