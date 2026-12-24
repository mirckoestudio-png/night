# Números complejos y polinomios

- **Carreras:** Matemática I (Desarrollo Web, UNdeC). Los polinomios sirven para Cálculo en las tres.
- **Fuente:** elaboración propia para Night. Base: [Precálculo, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-precalculo), "Números complejos", "Dividir polinomios" y "Ceros de funciones polinómicas".
- **Fecha:** 2026-12-24
- **Días del plan:** 19/3

## En palabras simples

x² = −1 no tiene solución en los reales, porque ningún cuadrado da negativo. Igual que se inventaron los negativos para poder restar siempre, se inventó un número nuevo, **i**, que cumple **i² = −1**. Con él, todas las ecuaciones de segundo grado tienen solución.

Un **polinomio** es una suma de potencias de x con números adelante, como 2x³ − 5x + 1. Buscar sus **raíces** es buscar dónde vale 0, o sea, dónde su gráfico toca el eje x.

## Conceptos clave

- **Forma binómica:** z = a + bi. **a** es la parte real y **b** la imaginaria.
- **En el dibujo** (plano complejo): el punto (a; b). El eje horizontal es el real y el vertical el imaginario.
- **Suma y resta:** real con real, imaginaria con imaginaria.
- **Producto:** se distribuye y se reemplaza i² por −1.
- **Conjugado:** cambiar el signo de la parte imaginaria: el de 3 + 2i es 3 − 2i. Multiplicados dan un número real: 9 + 4 = 13.
- **División:** se multiplica arriba y abajo por el conjugado del de abajo. Es el mismo truco de racionalizar.
- **Potencias de i:** i, −1, −i, 1, y vuelve a empezar.
- **Módulo:** |z| = √(a² + b²), la distancia al cero.

## Polinomios

- **Grado:** la potencia más alta. **Coeficiente principal:** el número que la acompaña.
- **Raíz:** un valor de x que hace que el polinomio dé 0.
- **División:** P(x) = D(x) · C(x) + R(x), igual que con números: dividendo = divisor · cociente + resto.
- **Regla de Ruffini** (división sintética): el atajo para dividir por (x − k).
- **Teorema del resto:** el resto de dividir por (x − k) es **P(k)**. No hace falta dividir.
- **Teorema del factor:** k es raíz si y solo si (x − k) divide justo.
- **Candidatas a raíces:** si los coeficientes son enteros, probá con los divisores del término independiente (divididos por los del coeficiente principal).
- **Teorema fundamental del álgebra:** un polinomio de grado n tiene n raíces complejas, contando las repetidas.

## Un ejemplo

**Factorizar x³ − 6x² + 11x − 6.**

1. Candidatas: divisores de 6: ±1, ±2, ±3, ±6.
2. Pruebo x = 1: 1 − 6 + 11 − 6 = 0. **Es raíz.**
3. Divido por (x − 1) con Ruffini:

| | 1 | −6 | 11 | −6 |
|---|---|---|---|---|
| **1** | | 1 | −5 | 6 |
| | 1 | −5 | 6 | **0** |

4. Queda x² − 5x + 6, con raíces 2 y 3.
5. **x³ − 6x² + 11x − 6 = (x − 1)(x − 2)(x − 3).**

**Una con complejos:** x² − 4x + 13 = 0. La resolvente da (4 ± √−36) ÷ 2 = (4 ± 6i) ÷ 2 = **2 ± 3i**. La parábola no toca el eje x.

## Para qué te sirve

- Las raíces son los puntos de equilibrio en problemas de ganancia.
- En programación web, una rotación en pantalla se puede calcular multiplicando complejos.

## Preguntas de práctica

1. Calculá (3 + 2i) + (1 − 5i) y (3 + 2i) · (1 − 5i).
2. Calculá i²⁷ y (4 + 2i) ÷ (1 − i).
3. ¿Cuál es el resto de dividir x³ − 2x + 5 por (x − 2)?
4. Factorizá x³ − 4x² + x + 6.
5. Explicá con tus palabras qué tiene que ver que una parábola no toque el eje x con que sus raíces sean complejas.

---

## Respuestas

1. 4 − 3i. Y 3 − 15i + 2i − 10i² = 3 − 13i + 10 = **13 − 13i**.
2. 27 = 4 · 6 + 3, así que i²⁷ = i³ = **−i**. (4 + 2i)(1 + i) ÷ 2 = (4 + 4i + 2i − 2) ÷ 2 = **1 + 3i**.
3. P(2) = 8 − 4 + 5 = **9**.
4. x = −1 es raíz (−1 − 4 − 1 + 6 = 0). Queda x² − 5x + 6. **(x + 1)(x − 2)(x − 3)**.
5. Las raíces reales son los puntos donde el gráfico corta el eje. Si no lo corta, no hay ningún x real que dé 0, y en la resolvente aparece la raíz de un negativo: ahí entra i.
