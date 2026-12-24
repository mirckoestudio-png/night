# Integrales: acumular y calcular áreas

- **Carreras:** Cálculo I (LAyGD, unidad 4) y Cálculo (Ciencia de Datos, UNdeC).
- **Fuente:** elaboración propia para Night. Base: [Cálculo, OpenStax (en español, CC BY-NC-SA 4.0)](https://github.com/openstax/osbooks-calculo-bundle), volumen 1, "Antiderivadas", "La integral definida" y "El teorema fundamental del cálculo".
- **Fecha:** 2026-12-24
- **Días del plan:** 16 y 17/3. Antes: [derivadas](2027-02-24_derivadas.md).

## En palabras simples

La derivada te decía la velocidad sabiendo la distancia. La **integral** hace el camino inverso: sabiendo la velocidad en cada momento, **cuánto recorriste en total**.

Es **acumular de a poquito**. En el dibujo, es el **área bajo la curva**. Se calcula cortándola en rectángulos finitos: cuantos más, mejor la aproximación.

## Conceptos clave

- **Suma de Riemann:** la suma de las áreas de los rectángulos (base × altura).
- **Integral definida:** el límite de esa suma con infinitos rectángulos. Se escribe ∫ₐᵇ f(x) dx y **es un número**.
- **Área con signo:** lo que está **debajo** del eje x cuenta como negativo. Por eso una integral puede dar 0 sin que la función sea 0.
- **Antiderivada (primitiva):** una función F cuya derivada es f. Para 2x, una es x².
- **Integral indefinida:** todas las antiderivadas: ∫2x dx = x² + **C**. La C va siempre, porque al derivar las constantes desaparecen.

| f(x) | Antiderivada |
|---|---|
| k | kx + C |
| xⁿ (n distinto de −1) | xⁿ⁺¹ ÷ (n + 1) + C |
| 1/x | ln\|x\| + C |
| eˣ | eˣ + C |

Se reparten en sumas y restas, y las constantes salen afuera. **En productos no se reparten.**

## La regla de Barrow

El **teorema fundamental del cálculo** dice que derivar e integrar son operaciones inversas. De ahí sale:

**∫ₐᵇ f(x) dx = F(b) − F(a)**, con F cualquier antiderivada de f.

En vez de sumar infinitos rectángulos, hacés una resta.

- ∫ₐᵃ = 0, y si das vuelta los límites, cambia el signo.
- **Valor promedio** de una función: la integral dividida por el largo del intervalo.

## Un ejemplo

**El área bajo f(x) = x² entre 0 y 2.**

1. Con 4 rectángulos de base 0,5 y la altura del extremo derecho: 0,5 · (0,25 + 1 + 2,25 + 4) = **3,75**. Se pasa.
2. Con 8, de base 0,25: **3,1875**. Más cerca.
3. Con Barrow: F(x) = x³/3. F(2) − F(0) = **8/3 ≈ 2,667**. Es el valor exacto.

**La canilla.** Una canilla larga 6 − t litros por minuto (se va cerrando) durante 6 minutos. ¿Cuánta agua salió? ∫₀⁶ (6 − t) dt = [6t − t²/2] entre 0 y 6 = 36 − 18 = **18 litros**. Es el área de un triángulo de 6 por 6.

## Para qué te sirve

- **Probabilidad:** con la distribución normal, la probabilidad es un área bajo la curva. Toda el área vale 1.
- **Acumular:** de ventas por día a ventas totales, de velocidad a distancia.

## Preguntas de práctica

1. ¿Qué significa el área bajo un gráfico de "personas que entran por minuto"?
2. Calculá sin fórmulas: ∫₀⁴ 3 dx.
3. Encontrá ∫(3x² − 4x + 5) dx.
4. Calculá ∫₁³ 2x dx y comprobalo con el área del dibujo.
5. Explicá con tus palabras por qué la integral de x entre −1 y 1 da 0.

---

## Respuestas

1. El total de personas que entraron en ese tiempo.
2. **12**: es un rectángulo de 4 por 3.
3. x³ − 2x² + 5x + C. Se comprueba derivando.
4. x² entre 1 y 3: 9 − 1 = **8**. En el dibujo es un trapecio de bases 2 y 6 y altura 2: (2 + 6) · 2 ÷ 2 = 8.
5. De −1 a 0 la recta va por debajo del eje: esa área resta 1/2. De 0 a 1 va por arriba y suma 1/2. Se cancelan.
